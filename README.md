# Focus Neon

A desktop Pomodoro timer and productivity tracker. It has a neon interface, a SQLite history and interactive charts.

![Focus timer](docs/screenshots/focus.png)

- **Focus timer**: 25/5/15 defaults with the standard 4-session cycle. You can start, pause, resume, reset and skip. The dial is a ring of 60 light tubes that switch off as time runs down. Dots under the clock show your place in the cycle.
- **Alarms**: a sound plays at the end of every focus session and every break. There are four sounds, with a volume setting and an on/off switch. You also get a system notification.
- **Tasks**: create, edit, delete and complete tasks. You can estimate a task in Pomodoros and see "2 of 4" progress, time spent and session history. Finishing a Pomodoro never completes a task by itself.
- **Agenda**: your paper planner, digitally. One calendar week per page like a printed agenda, starting on the day set in Settings → "Weeks start on" (Monday → Monday–Sunday, Sunday → Sunday–Saturday; changing it reorganises the Agenda straight away): it opens on the current week with today marked by the neon accent (the arrows move a whole week back or forward; picking a past year opens on the week holding 31 December). Each day has its tasks (the same tasks as in Tasks, placed on their date), a personal note in emerald (the same colour as the planner notes on the right), and a tally box on the far right: **TTP** (Total Pomodoro, completed that day) and the hours of each tag selected in Settings → Agenda → **Tags in the Agenda** that has time that day, each shown by the tag's own name (English, German, Programming…). The heading shows the selected planner ("Cambridge 2026"). The side column holds the yearly planners, newest first (only years with data, plus the current year), each with the note you wrote on 1 January of that year, the **This week** box (TTP + one line per selected tag for the calendar week on screen) and the **"2026 so far"** box (TTP + one line per selected tag for the selected planner's year, 1 January – 31 December; a past planner shows "2025 in total"), both including legacy data and marked with a small dashed "Legacy" label when it contributes, and a month calendar. Select any number of tags (or none, to show only TTP); new tags appear in Settings automatically, and the Agenda updates as soon as the selection changes.
- **Legacy data** (Settings → Agenda → Manage legacy data): weekly totals copied from paper planners kept before Focus Neon. Pick a year and week (numbered by Settings → "Weeks start on"), then enter the week's **TTP** (Pomodoros) or the **hours on a tag** (6.5 or 6:30); several tags per week are fine. A second record for the same week and metric/tag is refused, with a button to edit the existing one. Records can be edited or deleted. They are added to the Agenda's week and year boxes, Activity Statistics and tag-hour goals, always marked "Legacy", and never change sessions, tasks or notes. Day rows, History and the Dashboard overview keep showing tracked sessions only.
- **Tags**: reusable categories such as English, Programming or Research. Create them under **Tasks → Manage tags** and assign them with the tag button on a task. A task's tags cover all of its work: add a tag after you have already done Pomodoros on the task and those earlier Pomodoros count for it too; change or remove a tag and they move with it. This applies everywhere tags are counted (Activity Statistics, the Agenda's tag hours, the Dashboard tag filter, tag goals). Only the tag links change: no Pomodoro is duplicated and the sessions' times, status and the task's count stay as they were. The tag picker shows how many past Pomodoros will follow. Tags are never inferred from task titles.
- **Goals**: yearly goals laid out like the "Metas e objetivos" page: Start, Completion, Action plan, Milestones (◆ done, ◇ pending, struck through when dropped) and a neon-green progress bar. Progress comes from milestones, linked tasks, activity time on a tag (e.g. 200 hours of English in 2026) or a manual value.
- **Dashboard** (Overview): day, week, month and year reports. The arrows reach back to the first record (session or legacy week) and the year list jumps to any year with sessions or legacy data, keeping the same day/week/month. Legacy data is weekly, so it is included in week, month and year reports (cards, averages, comparisons, and per-month in the year charts; marked "Legacy"), and never in a single day or split across days. The **tag filter** next to the year list (default **All tags**, the general statistics) narrows every card, chart and comparison to Pomodoros recorded with one or more tags; with several tags they are combined and a Pomodoro carrying two of them counts once. It keeps working while you change the period or year. Legacy hours on the chosen tags are included; weekly legacy TTP has no tag, so it appears only under All tags (the Dashboard says so).
- **Activity Statistics** (Dashboard → Activity Statistics): sessions and time per tag for today, this week, this month, this year, any year, a custom range or all time, with a per-task and per-month breakdown. Legacy hours are added to their tag and legacy TTP to "All focus", each with a "Legacy" marker.
- **Steps**: break a task into steps, Microsoft To Do style. Click **+ Add steps** under a task, type, and press Enter to add the next one (Esc closes the field). Tick a step to complete it, click its name to rename it, and use × to delete it. "5 of 6 steps" with a small bar shows progress and collapses or expands the list. Steps are saved with their task and deleted with it.
- **Dashboard**: day, week, month and year views, with arrows to move through past periods. It shows key figures, three interactive line charts (focus time, completed Pomodoros, and a comparison with the previous period) and clear empty states.
- **History**: every completed, interrupted and skipped session with exact start and end times. You can filter by date, type and status.
- **Reminders** (sidebar, above History; Ctrl+6): two separate kinds. **One-time events** (meetings, appointments, interviews, deadlines): title, date, optional time, link and notes; listed as Upcoming (by date and time), Past (not marked done) and Completed; a link (Google Meet, Teams, Zoom…) opens in your browser; they never repeat. **Annual reminders** (birthdays, anniversaries): title, day and month, optional notes; stored without a year, so they come back every year, with a "Coming up" strip of the next three. A 29 February occasion shows on 28 February in non-leap years. Both kinds appear automatically in the **Agenda** as the last lines of their day: one-time reminders on the exact date they were scheduled for, in the accent colour, with their time and a link button (past ones faded, completed ones struck through, and they stay on their date when you browse back); annual reminders in gold, in any year you browse. The month calendar beside the Agenda marks days with reminders (accent dot = one-time, gold = annual). Edit and delete from the list; editing never creates a copy, and deleting removes it from every year.
- **Startup sound** (Settings → Startup sound): a playlist of your own audio files (MP3, WAV, OGG, M4A, AAC, FLAC, WebM; up to 50 MB each) played automatically when the app starts. Tick the tracks to play (unticked ones stay in the list, dimmed), preview any track, reorder with ↑/↓, remove with ✕. **Once a day** plays at the first launch of each day, until the first Pomodoro of the day is done (remembered across restarts, reset at midnight); **Every launch** plays at every start. Ticked tracks play one after another, never together, at most once per launch; a missing or unplayable file is skipped. Alarms come first: the startup sound (and any preview) stops when an alarm plays. Master switch and volume included.
- **Focus wallpaper** (Settings → Focus wallpaper): your own image (JPG, PNG or WebP, up to 25 MB) behind the Focus page only. Choose an image to preview it, then **Use this wallpaper**; choose another to replace it, **Remove** to go back to normal, or switch it off and on. It covers the area without stretching, stays centred, and the **Darken** slider (0–90 %) keeps the timer readable. Every other page keeps its normal background.
- **Settings**: durations, cycle length, auto-start, alarm, daily goal, week start, accent colour, glow, reduced motion and a menu-bar countdown. Data tools let you export to CSV, back up the database, **import a backup**, show the database file and delete everything.
- **Menu bar / tray**: shows the live countdown (on macOS) and has quick controls. Closing the window keeps the timer running.

| Session complete | Dashboard (month) | History |
| --- | --- | --- |
| ![](docs/screenshots/session-complete.png) | ![](docs/screenshots/dashboard-month.png) | ![](docs/screenshots/history.png) |

---

## Install and run

> **Don't open `src/index.html` directly.** It is only the app's interface. The timer, the SQLite database and the charts run inside the Electron desktop app, so opened in a browser nothing responds (the page now tells you so).

**Easiest:** install [Node.js LTS](https://nodejs.org), then double-click the launcher in this folder:

- macOS: `Start Focus Neon.command` (the first time, right-click → **Open** if macOS warns about an unidentified developer)
- Windows: `Start Focus Neon.bat`
- Linux: `./start.sh`

The first launch runs `npm install` (about a minute). After that, it opens straight away.

**Or from a terminal:**

Requirements: **Node.js 22 LTS** (20 also runs the app; the test runner needs 22) and npm. No compiler or Python is needed, because there are no native modules.

```bash
cd focus-neon
npm install          # downloads Electron and the libraries
npm start            # opens the app
```

Other ways to run it:

```bash
npm run start:fast   # 1 minute = 1 second, separate temporary data folder; good for trying the alarms
npm run demo         # separate DEMO database with ~10 weeks of generated sessions to explore the dashboard
```

Neither of these touches your real data. They use their own folders in your system's temp directory.

### Keyboard shortcuts

| Key | Action |
| --- | --- |
| `Space` | Start / pause / resume |
| `R` | Reset the current session |
| `S` | Skip to the next session |
| `Ctrl`/`⌘` + `1`–`7` | Focus, Agenda, Tasks, Goals, Dashboard, History, Settings |

## Tests

```bash
npm test             # 86 unit tests: timer rules, duplicates, lock/sleep, restart, statistics, DST, SQL injection, steps, import, migrations, tags, TTP and tag hours, goals, legacy data, calendar weeks, startup sound and wallpaper files, Dashboard tag filter, reminders (statuses, annual dates, leap years, Agenda, month calendar)
npm run test:e2e     # drives the real app: sessions, alarms, tasks, history, dashboard, restart, crash recovery
```

On a Linux machine without a display, run the end-to-end test as `xvfb-run -a npm run test:e2e`.

## Build a desktop installer

```bash
npm run dist:mac     # .dmg and .zip   (run on macOS)
npm run dist:win     # installer and portable .exe   (run on Windows)
npm run dist:linux   # AppImage and .deb
```

Installers are written to `dist/`. Build each platform on that platform. macOS builds are unsigned unless you set up an Apple Developer certificate. Without one, macOS asks you to confirm the first launch (right-click the app, then **Open**).

---

## Where your data lives

A single SQLite file named `focus-neon.sqlite` in the app's data folder:

| OS | Folder |
| --- | --- |
| macOS | `~/Library/Application Support/Focus Neon/` |
| Windows | `%APPDATA%\Focus Neon\` |
| Linux | `~/.config/Focus Neon/` |

Startup sounds and the Focus wallpaper are copied into a `media` folder next to it (`media/startup-sounds/`, `media/wallpapers/`), each under a random name; the database keeps only the reference (table `media_files`) and your settings. Removing a track or the wallpaper deletes only its own copy; the file you originally picked is never touched. A copy that has gone missing is shown as missing and skipped, never a crash. A database backup does not include these media files.

**Settings → Data → Show database file** opens the folder. The file is a standard SQLite 3 database, so DB Browser for SQLite, `sqlite3` and Python can all open it. Every write is saved atomically: the app writes a temporary file, flushes it to disk, then renames it. A crash therefore can't leave a half-written database. If the file is ever damaged, the app keeps it as `.corrupt-<timestamp>`, starts a fresh one and tells you.

### Restoring a backup (Import database)

**Settings → Data → Import database** restores a file made with **Back up database**. This works after a reinstall, after resetting the computer, or on another machine. Backups made by older versions (including those saved under the previous name, Neon Pomodoro) are accepted and upgraded automatically.

1. Before anything changes, the file is checked in memory. It must be a SQLite database that passes an integrity check, has Focus Neon's tables and structure, and was not made by a newer version. Anything else is refused with an explanation, and your data is left untouched.
2. You see what the backup contains (tasks, steps, sessions, dates) and confirm that it will replace your current data.
3. A safety copy of your current data is saved to `backups/focus-neon-before-import-<date-time>.sqlite` inside the data folder.
4. The database is swapped in one atomic step. If the write fails, the previous database stays exactly as it was.

Import is not available while a session is running or paused, so finish or reset it first.

### Upgrading from Neon Pomodoro

The app used to be called Neon Pomodoro and kept its data in a `Neon Pomodoro` folder. On first start, Focus Neon copies that database into its own folder automatically. The original file is left where it was.

### Schema

| Table | Purpose |
| --- | --- |
| `tasks` | `id, title, description, estimated_pomodoros, status (active/completed), created_at, updated_at, completed_at` |
| `sessions` | `id, run_id (UNIQUE), task_id → tasks ON DELETE SET NULL, task_title (snapshot), session_type (focus/short_break/long_break), planned_duration_seconds, actual_duration_seconds, started_at, ended_at, status (completed/interrupted/abandoned), completed` |
| `tags` | `id, name (unique, case-insensitive), color` (schema v3) |
| `task_tags` | task ↔ tag links (deleted with the task or tag) |
| `session_tags` | `session_id → sessions, tag_id → tags ON DELETE SET NULL, tag_name` — the tags a session counts towards: copied from its task when it is recorded, and updated for all of the task's sessions whenever the task's tags change |
| `daily_notes` | `note_date (YYYY-MM-DD, primary key), body` |
| `reminders` | one-time events (`event_date`, optional `event_time`, `link` (web links only), `done_at`) and annual occasions (`month`, `day`, no year); `kind` keeps them apart. The Agenda reads one-time reminders by `event_date` and works out each year's annual dates when it shows them (one lookup, `RemindersRepository.between`), so no rows are generated or duplicated |
| `media_files` | startup-sound tracks and the Focus wallpaper: `kind, stored_name (the copy in media/), original_name, mime, bytes, position (playlist order), selected`; one wallpaper at most |
| `legacy_records` | weekly totals from paper planners: `year, week, kind (pomodoros/tag_hours), tag_id, tag_name, value (Pomodoros or seconds)`; one per year/week/metric(/tag) (unique index); `tag_id` becomes NULL if the tag is deleted (the name is kept, the hours stop counting) |
| `goals` | `year, title, action_plan, start_month, target_date, progress_mode (milestones/tasks/activity/manual), manual_progress, tag_id, target_minutes, completed_at` |
| `goal_milestones` | `goal_id → goals ON DELETE CASCADE, title, status (pending/done/dropped), done_on, position` |
| `task_steps` | `id, task_id → tasks ON DELETE CASCADE, title, completed, position, created_at, updated_at, completed_at` (schema version 2) |
| `settings` | `id, setting_key (UNIQUE), setting_value (JSON), updated_at` |
| `active_session` | the one in-flight session (at most one row), so it survives restarts |
| `app_state` | position in the Pomodoro cycle and the selected task |

Timestamps are ISO-8601 UTC. They are converted to local time for display and for day, week, month and year boundaries. Indexes cover the date-based queries. CHECK constraints enforce valid types and statuses, and require that a completed session's duration equals its planned duration. Every query is parameterised.

## How counting works

- **Task dates**: every task has an optional day in the Agenda (`tasks.scheduled_date`, a local date). New tasks default to today. Tasks created before this version were given the day they were created.
- **TTP** for a day = completed focus sessions that ended that day (local time). **Tag hours** = the recorded durations of those sessions that carry the tag (by default the tag named "English"; choose any tags in Settings → Agenda → Tags in the Agenda, each shown as its own line). Shown as hours and minutes. A Pomodoro on a task with two selected tags counts for both tags; TTP counts it once. The week box adds up the whole calendar week on screen (from the configured first day), including days still to come, so it grows as you record sessions during the week.
- **Legacy data in totals.** A legacy week counts in any date range that contains its *anchor* day: its Thursday for Monday-first (ISO) weeks, otherwise its last day. That puts each week in exactly one week box, one year and one month, consistently in the Agenda, Activity Statistics and goals. Weeks are numbered by the current "Weeks start on" setting, so changing that setting re-dates every legacy week the same way the Agenda's weeks move. If a year has 52 weeks under the new setting, a week-53 record is flagged in the manager.
- **Activity time** for a tag = the recorded durations of completed focus sessions classified under that tag, attributed to the day they ended. The Agenda, Activity Statistics and activity goals all use this same calculation, so their numbers always agree. Interrupted and skipped sessions never count.

- **Pomodoro**: a completed focus session. It is counted once, on the day it ended.
- **Breaks** are recorded and play the alarm, but never count as Pomodoros or focus time.
- **Reset** saves the session as *interrupted*. **Skip** saves it as *skipped* (`abandoned` in the database). Neither counts as completed. Sessions stopped within the first second aren't saved.
- **Focus time** includes every second actually spent in focus mode, including sessions you stopped early. A session that crosses midnight or an hour boundary is split between the two.
- **Comparisons** for a period still in progress use the same elapsed part of the previous period. For example, Monday to Wednesday is compared with last Monday to Wednesday, not with all of last week.
- **Deleting a task** keeps its sessions in your history and statistics, labelled with the task's name.
- All statistics are computed from the `sessions` table on demand. Nothing is stored as a separate counter.

## Timer reliability

The timer runs in Electron's main process, not in the page. Switching pages, closing the window or minimising never affects it.

- **Time comes from timestamps.** Remaining time is always `planned − (elapsed before pause + now − resumed_at)`. The periodic tick only *checks* the clock, so a late tick can't make the timer drift.
- **Completion happens exactly once.** Three guards ensure this: an in-memory lock, a single transaction that deletes the active row and inserts the session, and a `UNIQUE(run_id)` constraint.
- **One timer at a time.** The app only runs a single instance, and the database allows at most one active session.
- **Lock, screen off, sleep, background.** The countdown never pauses on its own: it is a wall-clock countdown worked out from the session's stored start time and planned length, not from counting ticks. It keeps going while the screen is locked or off, the computer sleeps, or the window is hidden, minimised or behind other apps. When the app runs again (wake, unlock, or coming back to the window) it recalculates straight away from the system clock, so the remaining time is exact. If a session reached zero in the meantime, it is recorded once as completed at the moment it reached zero, and the alarm and notification fire as soon as the system lets the app run (immediately if only the screen was locked or off; on wake after a real sleep). With auto-start on, the next session starts then, with its full time. Focus Neon never keeps the computer or the display awake. Only a manual pause stops the countdown.
- **Restart or crash.** A running session is restored as *paused* at its last heartbeat (saved every 5 seconds). It completes on its own only if the heartbeat proves the full time had already run out while the app was open.

## Project structure

```
electron/        main.js (window, app:// protocol, tray, sleep), preload.js (safe API), ipc.js, tray.js, legacy-data.js
core/            timer-engine.js, stats.js, services.js, settings-schema.js, media-store.js (startup sounds and wallpaper files)
core/database/   database.js (migrations, import validation), schema.sql, migrations/, repositories/ (settings, tasks, steps, sessions, state, tags, notes, goals, legacy)
src/             index.html, styles/*.css, js/*.js (app, navigation, timer, dashboard, charts, tasks, history, settings, audio, store, ui, format)
assets/icons/    app and tray icons
scripts/         start-fast.js, demo.js
test/            unit/ (node:test), e2e/ (Playwright + Electron)
```

**Security.** The page runs sandboxed with context isolation and no Node access, under a strict Content-Security-Policy. It can only call a fixed list of named operations through `preload.js`, such as `tasks.create` or `stats.report`. The main process validates every argument before it reaches SQLite. The page cannot run SQL or touch files.

## Design notes and limitations

- **Liquid glass.** Every surface that holds information or takes input (panels, cards, the rail, buttons, inputs and menus, statistics boxes, tables, dialogs, toasts) uses one shared glass recipe from `src/styles/glass.css`: a translucent fill, a light backdrop blur, a fine edge, a soft top highlight and a quiet shadow. Change the `--glass-*` tokens at the top of that file to tune the whole app, and use `.glass`, `.glass--strong` or `.glass--subtle` for new elements. Accent and danger buttons keep their solid neon fills. With "Reduce transparency" turned on in the operating system, the glass becomes solid. On the Focus page over a wallpaper, everything turns into clear liquid glass: the picture shows through every panel and button (tuned with the `--lg-*` tokens in `glass.css`). The glass blurs and gently darkens only what is behind it, adds a diagonal reflection, bright top edges and a soft shadow. A clear glass lens sits over the clock, and text gets a faint shadow, so everything stays readable on any picture. The clock is the deepest glass, the Today panel next, and chips and buttons the lightest.

- **SQLite engine.** The app uses **sql.js**, the official SQLite engine compiled to WebAssembly, rather than `better-sqlite3`. This gives a real SQLite file with transactions, constraints and indexes. It also means `npm install` works on any machine without Xcode, Visual Studio Build Tools or Python, and without rebuilding native modules for each Electron version. The trade-off is that each save rewrites the file, which takes a few milliseconds at this app's scale (thousands of sessions). For a dataset many times larger, switch `core/database/database.js` to `better-sqlite3`. The rest of the code would stay the same.
- **Alarm sounds** are generated with the Web Audio API, so there are no audio files that could fail to load. The window allows autoplay and keeps running in the background, so alarms play while the app sits in the tray.
- **Notifications** use the system's notification centre. On macOS, allow notifications for Focus Neon the first time you're asked.
- **The menu-bar countdown** is shown on macOS. Windows and Linux show the time in the tray tooltip and menu instead, because the system tray there can't show text.
- **Dates and times** are shown in British English format (for example, 12 Oct, 14:30), in your computer's time zone.
