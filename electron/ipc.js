'use strict';

const fs = require('fs');
const path = require('path');
const { ipcMain, dialog, shell, app, BrowserWindow } = require('electron');
const { PERIODS } = require('../core/stats');
const { cleanId } = require('../core/database/repositories/tasks-repository');

/** Wraps a handler so errors reach the renderer as readable messages. */
function handle(channel, fn) {
  ipcMain.handle(channel, async (event, ...args) => {
    try {
      return { ok: true, data: await fn(event, ...args) };
    } catch (err) {
      console.error(`[ipc] ${channel} failed:`, err);
      return { ok: false, error: friendly(err), code: err.name };
    }
  });
}

function friendly(err) {
  const msg = String((err && err.message) || err);
  if (/SQLITE_CONSTRAINT|constraint failed/i.test(msg)) return 'That change conflicts with saved data and was not applied.';
  if (/ENOSPC/.test(msg)) return 'The disk is full, so your data could not be saved.';
  if (/EACCES|EPERM/.test(msg)) return 'The app does not have permission to write its data file.';
  return msg;
}

function broadcast(channel, payload) {
  for (const w of BrowserWindow.getAllWindows()) {
    if (!w.isDestroyed()) w.webContents.send(channel, payload);
  }
}

/** {from, to} in ms; either may be missing (open-ended). */
function cleanRange(r) {
  const out = {};
  if (r.from !== undefined && r.from !== null) {
    out.from = Number(r.from);
    if (!Number.isFinite(out.from)) throw new Error('Invalid start of range.');
  }
  if (r.to !== undefined && r.to !== null) {
    out.to = Number(r.to);
    if (!Number.isFinite(out.to)) throw new Error('Invalid end of range.');
  }
  if (out.from !== undefined && out.to !== undefined && out.from > out.to) throw new Error('The start date is after the end date.');
  return out;
}

function stamp() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function registerIpc(svc, { getWindow, dbPath, onSettingsChanged, startupInfo }) {
  const { engine, tasksRepo, sessionsRepo, settingsRepo, stepsRepo, tagsRepo, notesRepo, goalsRepo } = svc;
  let pendingImport = null; // validated backup waiting for the user's confirmation
  const dataChanged = () => broadcast('data:changed', { at: Date.now() });

  // ---- timer
  handle('timer:getState', () => { engine.tick(); return engine.getState(); });
  handle('timer:start', () => engine.start());
  handle('timer:pause', () => engine.pause());
  handle('timer:resume', () => engine.resume());
  handle('timer:reset', () => { const s = engine.reset(); dataChanged(); return s; });
  handle('timer:skip', () => { const s = engine.skip(); dataChanged(); return s; });
  handle('timer:setMode', (_e, mode) => engine.setMode(String(mode)));
  handle('timer:setTask', (_e, id) => engine.setTask(id === null || id === undefined ? null : cleanId(id)));

  // ---- tasks
  handle('tasks:list', (_e, status = 'all') => {
    if (!['all', 'active', 'completed'].includes(status)) throw new Error('Invalid task filter.');
    return svc.listTasks(status);
  });
  handle('tasks:create', (_e, t = {}) => {
    const task = tasksRepo.create({
      title: t.title, description: t.description, estimatedPomodoros: t.estimatedPomodoros,
      scheduledDate: t.scheduledDate, goalId: t.goalId,
    });
    if (Array.isArray(t.tagIds) && t.tagIds.length) tagsRepo.setTaskTags(task.id, t.tagIds);
    dataChanged();
    return task;
  });
  handle('tasks:update', (_e, id, t = {}) => {
    const task = tasksRepo.update(id, {
      title: t.title, description: t.description, estimatedPomodoros: t.estimatedPomodoros,
      scheduledDate: t.scheduledDate, goalId: t.goalId,
    });
    engine.emitState();
    dataChanged();
    return task;
  });
  handle('tasks:setStatus', (_e, id, status) => {
    const task = tasksRepo.setStatus(id, status);
    if (status === 'completed' && engine.selectedTaskId() === task.id && !engine.active) engine.setTask(null);
    engine.emitState();
    dataChanged();
    return task;
  });
  handle('tasks:delete', (_e, id) => {
    const taskId = cleanId(id);
    const removed = tasksRepo.delete(taskId);
    engine.onTaskRemoved(taskId);
    dataChanged();
    return removed;
  });
  handle('tasks:sessions', (_e, id) => tasksRepo.sessionsFor(id));

  // ---- tags
  handle('tags:list', () => tagsRepo.list());
  handle('tags:create', (_e, t = {}) => { const tag = tagsRepo.create({ name: t.name, color: t.color }); dataChanged(); return tag; });
  handle('tags:update', (_e, id, t = {}) => {
    const tag = tagsRepo.update(id, { name: t.name, color: t.color });
    dataChanged();
    return tag;
  });
  handle('tags:delete', (_e, id) => { const ok = tagsRepo.delete(id); dataChanged(); return ok; });
  handle('tasks:setTags', (_e, taskId, tagIds, opts = {}) => {
    const r = tagsRepo.setTaskTags(taskId, tagIds, { applyToPast: opts.applyToPast !== false }); // past Pomodoros follow the task's tags
    dataChanged();
    return r;
  });
  handle('tasks:pastSessions', (_e, taskId) => tagsRepo.pastSessionCount(taskId));

  // ---- agenda & notes
  handle('agenda:days', (_e, startDate, count) => svc.agendaDays(startDate, count));
  handle('agenda:years', () => svc.agendaYears());
  handle('agenda:yearNotes', () => svc.yearOpeningNotes());
  handle('agenda:reminderDates', (_e, from, to) => svc.reminderDates(from, to));
  handle('notes:save', (_e, date, body) => { const n = notesRepo.save(date, body); dataChanged(); return n; });
  handle('notes:delete', (_e, date) => { const ok = notesRepo.delete(date); dataChanged(); return ok; });

  // ---- reminders (one-time events, annual occasions)
  const { cleanLink } = require('../core/database/repositories/reminders-repository');
  handle('reminders:overview', () => svc.reminderOverview());
  handle('reminders:save', (_e, r = {}) => {
    const saved = svc.remindersRepo.save({
      id: r.id, kind: r.kind, title: r.title, notes: r.notes, date: r.date, time: r.time, link: r.link, month: r.month, day: r.day,
    });
    dataChanged(); // the Agenda shows reminders on their dates
    return saved;
  });
  handle('reminders:done', (_e, id, done) => { const r = svc.remindersRepo.setDone(id, done === true); dataChanged(); return r; });
  handle('reminders:delete', (_e, id) => { const ok = svc.remindersRepo.delete(id); dataChanged(); return ok; });
  // Opens a reminder's meeting link in the default browser (web links only).
  handle('reminders:openLink', async (_e, id) => {
    const r = svc.remindersRepo.get(id);
    if (!r || !r.link) throw new Error('This reminder has no link.');
    await shell.openExternal(cleanLink(r.link));
    return true;
  });

  // ---- startup sound (playlist) & Focus wallpaper
  // Files are picked with the system dialog here, copied into the media folder
  // by core/media-store.js, and referenced from SQLite (media_files).
  const { MEDIA_KINDS } = require('../core/media-store');
  const exts = (kind) => Object.keys(MEDIA_KINDS[kind].types);
  let startupClaimed = false; // the startup playlist is handed out once per launch
  let wallpaperPreview = null; // { token, name } of the image being previewed

  handle('startup:list', () => svc.startupTracks());
  handle('startup:add', async () => {
    const { canceled, filePaths } = await dialog.showOpenDialog(getWindow(), {
      title: 'Add startup sounds',
      properties: ['openFile', 'multiSelections'],
      filters: [{ name: 'Audio', extensions: exts('startup_sound') }],
    });
    if (canceled || !filePaths || !filePaths.length) return { added: [], rejected: [], tracks: svc.startupTracks() };
    return svc.addStartupTracks(filePaths);
  });
  handle('startup:remove', (_e, id) => svc.removeStartupTrack(id));
  handle('startup:select', (_e, id, selected) => { svc.mediaRepo.setSelected(id, selected === true); return svc.startupTracks(); });
  handle('startup:move', (_e, id, dir) => { svc.mediaRepo.move(id, Number(dir) < 0 ? -1 : 1); return svc.startupTracks(); });
  // Called by the window at start-up. Only the first call of this launch can
  // play; a reloaded window gets { play: false, reason: 'already-claimed' }.
  handle('startup:claim', () => {
    if (startupClaimed) return { play: false, reason: 'already-claimed', tracks: [] };
    startupClaimed = true;
    return svc.startupPlan();
  });
  handle('startup:played', () => svc.markStartupPlayed());

  handle('wallpaper:get', () => svc.wallpaperInfo());
  handle('wallpaper:pick', async () => {
    const { canceled, filePaths } = await dialog.showOpenDialog(getWindow(), {
      title: 'Choose a Focus wallpaper',
      properties: ['openFile'],
      filters: [{ name: 'Images', extensions: exts('wallpaper') }],
    });
    if (canceled || !filePaths || !filePaths[0]) return null;
    if (wallpaperPreview) svc.discardWallpaperPreview(wallpaperPreview.token);
    const staged = svc.stageWallpaper(filePaths[0]);
    wallpaperPreview = { token: staged.token, name: staged.name };
    return staged;
  });
  handle('wallpaper:apply', () => {
    if (!wallpaperPreview) throw new Error('Choose an image first.');
    const { token, name } = wallpaperPreview;
    wallpaperPreview = null;
    const info = svc.applyWallpaper(token, name); // also switches the wallpaper on
    const st = settingsRepo.getAll();
    onSettingsChanged(st);
    broadcast('settings:changed', st);
    return info;
  });
  handle('wallpaper:discard', () => {
    if (wallpaperPreview) svc.discardWallpaperPreview(wallpaperPreview.token);
    wallpaperPreview = null;
    return true;
  });
  handle('wallpaper:remove', () => svc.removeWallpaper());

  // ---- legacy data (weekly totals from paper planners)
  handle('legacy:list', (_e, year) => svc.legacyList(year === undefined || year === null ? undefined : year));
  handle('legacy:weeks', (_e, year) => svc.legacyWeeks(year));
  handle('legacy:find', (_e, q = {}) => svc.legacyRepo.find({
    year: Number(q.year), week: Number(q.week), kind: q.kind, tagId: q.tagId === null || q.tagId === undefined ? null : Number(q.tagId),
  }) || null);
  handle('legacy:save', (_e, r = {}) => {
    const rec = svc.saveLegacy({ id: r.id, year: r.year, week: r.week, kind: r.kind, tagId: r.tagId, value: r.value });
    dataChanged();
    return rec;
  });
  handle('legacy:delete', (_e, id) => { const ok = svc.legacyRepo.delete(id); dataChanged(); return ok; });

  // ---- activity statistics
  handle('activity:stats', (_e, range = {}) => svc.activityStats(cleanRange(range)));
  handle('activity:detail', (_e, tagId, range = {}) => svc.activityDetail(tagId, cleanRange(range)));

  // ---- goals
  handle('goals:list', (_e, year) => svc.listGoals(year));
  handle('goals:years', () => svc.goalYears());
  handle('goals:options', () => goalsRepo.all());
  handle('goals:create', (_e, g = {}) => { const r = goalsRepo.create(g); dataChanged(); return r; });
  handle('goals:update', (_e, id, g = {}) => { const r = goalsRepo.update(id, g); dataChanged(); return r; });
  handle('goals:setCompleted', (_e, id, done) => { const r = goalsRepo.setCompleted(id, done === true); dataChanged(); return r; });
  handle('goals:delete', (_e, id) => { const r = goalsRepo.delete(id); dataChanged(); return r; });
  handle('milestones:create', (_e, goalId, title) => { goalsRepo.addMilestone(goalId, title); dataChanged(); return true; });
  handle('milestones:update', (_e, id, m = {}) => {
    goalsRepo.updateMilestone(id, { title: m.title, status: m.status, doneOn: m.doneOn });
    dataChanged();
    return true;
  });
  handle('milestones:delete', (_e, id) => { goalsRepo.deleteMilestone(id); dataChanged(); return true; });

  // ---- task steps (each call returns the task's full, ordered step list)
  handle('steps:create', (_e, taskId, title) => stepsRepo.create(taskId, title));
  handle('steps:rename', (_e, stepId, title) => stepsRepo.rename(stepId, title));
  handle('steps:setCompleted', (_e, stepId, completed) => stepsRepo.setCompleted(stepId, completed === true));
  handle('steps:delete', (_e, stepId) => stepsRepo.delete(stepId));

  // ---- stats & history
  handle('stats:report', (_e, period, anchor, tagIds) => {
    if (!PERIODS.includes(period)) throw new Error('Unknown period.');
    return svc.report({ period, anchor, tagIds: Array.isArray(tagIds) ? tagIds.slice(0, 50) : null });
  });
  handle('stats:today', () => svc.today());
  handle('history:list', (_e, f = {}) => {
    const fromIso = f.from ? new Date(Number(f.from)).toISOString() : undefined;
    const toIso = f.to ? new Date(Number(f.to)).toISOString() : undefined;
    return sessionsRepo.history({
      fromIso, toIso, type: f.type || 'all', status: f.status || 'all', limit: f.limit, offset: f.offset,
    });
  });

  // ---- settings
  handle('settings:get', () => settingsRepo.getAll());
  handle('settings:update', (_e, partial) => {
    const s = settingsRepo.update(partial);
    engine.refreshSettings();
    onSettingsChanged(s);
    broadcast('settings:changed', s);
    return s;
  });
  handle('settings:reset', () => {
    const s = settingsRepo.resetToDefaults();
    engine.refreshSettings();
    onSettingsChanged(s);
    broadcast('settings:changed', s);
    return s;
  });

  // ---- data management
  handle('data:exportCsv', async () => {
    const { canceled, filePath } = await dialog.showSaveDialog(getWindow(), {
      title: 'Export session history',
      defaultPath: `focus-neon-sessions-${stamp()}.csv`,
      filters: [{ name: 'CSV', extensions: ['csv'] }],
    });
    if (canceled || !filePath) return { saved: false };
    fs.writeFileSync(filePath, svc.exportCsv(), 'utf8');
    return { saved: true, filePath };
  });
  handle('data:backup', async () => {
    const { canceled, filePath } = await dialog.showSaveDialog(getWindow(), {
      title: 'Back up database',
      defaultPath: `focus-neon-backup-${stamp()}.sqlite`,
      filters: [{ name: 'SQLite database', extensions: ['sqlite', 'db'] }],
    });
    if (canceled || !filePath) return { saved: false };
    svc.db.backupTo(filePath);
    return { saved: true, filePath };
  });
  // Import, step 1: pick a file and validate it in memory. Nothing changes yet.
  handle('data:importPick', async () => {
    pendingImport = null;
    const { canceled, filePaths } = await dialog.showOpenDialog(getWindow(), {
      title: 'Import a Focus Neon backup',
      properties: ['openFile'],
      filters: [
        { name: 'Focus Neon backup', extensions: ['sqlite', 'db', 'sqlite3'] },
        { name: 'All files', extensions: ['*'] },
      ],
    });
    if (canceled || !filePaths || !filePaths[0]) return { selected: false };
    const filePath = filePaths[0];
    if (path.resolve(filePath) === path.resolve(dbPath)) {
      throw new Error('That is the database the app is using right now. Choose a backup file instead.');
    }
    let bytes;
    try {
      bytes = fs.readFileSync(filePath);
    } catch (err) {
      throw new Error(`The file could not be read (${err.code || err.message}).`);
    }
    const prepared = await svc.prepareImport(bytes);
    pendingImport = { prepared, fileName: path.basename(filePath) };
    return { selected: true, fileName: pendingImport.fileName, summary: prepared.summary };
  });

  // Import, step 2: after the user confirms, back up the current data and swap.
  handle('data:importApply', () => {
    if (!pendingImport) throw new Error('Choose a backup file first.');
    const { prepared, fileName } = pendingImport;
    pendingImport = null;
    const result = svc.applyImport(prepared, { safetyDir: path.join(path.dirname(dbPath), 'backups') });
    const settings = settingsRepo.getAll();
    onSettingsChanged(settings);
    broadcast('settings:changed', settings);
    dataChanged();
    return { ...result, fileName };
  });
  handle('data:importCancel', () => { pendingImport = null; return true; });

  handle('data:clearAll', () => {
    svc.clearAllData();
    dataChanged();
    return true;
  });
  handle('data:reveal', () => { shell.showItemInFolder(dbPath); return true; });

  handle('app:info', () => ({
    version: app.getVersion(),
    dbPath,
    platform: process.platform,
    recoveredFrom: startupInfo.recoveredFrom || null,
    carriedOverFrom: startupInfo.carriedOverFrom || null,
    secondsPerMinute: startupInfo.secondsPerMinute,
  }));

  return { broadcast, dataChanged };
}

module.exports = { registerIpc, broadcast };
