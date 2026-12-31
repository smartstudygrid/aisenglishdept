# AIS English Dashboard

A hand-editable, multi-file HTML / CSS / JavaScript rebuild of the Articulate Storyline
dashboard that used to live at [aisenglish.com](https://aisenglish.com). No build step, no
frameworks, no npm — just static files that can be opened in any modern browser and are
published straight from the root of this repository.

- **Live URL:** `https://aisenglish.com/` (GitHub Pages, `main` branch, repository root)
- **Keep `CNAME`:** the `CNAME` file at the repository root (`aisenglish.com`) connects
  GitHub Pages to the custom domain. If it is deleted or renamed, the site stops loading at
  aisenglish.com.
- **Everything is local** except the external content the dashboard links to or plays:
  MEGA videos/tutorials, Google Drive folders, Google Forms, the EduPage timetable, the
  live Task Tracker app and the Plus Jakarta Sans webfont. These need an internet
  connection.

---

## 1. Previewing locally

| How | Good for | Notes |
| --- | --- | --- |
| Double-click `index.html` | Quick edits to text, links, colours, layout | Works straight from disk (`file://`). MEGA videos on the Videos page may refuse to load from a local file; external links (Google Drive, EduPage, the Task Tracker) open in a new tab as usual. |
| Any static server, e.g. `npx serve .` or VS Code "Live Server" | Checking the Videos page, audio and the Task Tracker exactly as they behave online | Open `http://localhost:<port>/`. |

The site is a single page with hash routes, so every page is reachable directly, e.g.
`index.html#/resources`, `#/more`, `#/weekly-tasks`, `#/admin`. Unknown routes show the
friendly "Page not found" page.

---

## 2. Folder map

```
aisenglishdept/  (repository root = the live website)
├── index.html                  Page shell: header, footer, modal/toast roots, script tags
├── CNAME                       Custom domain for GitHub Pages (aisenglish.com) — do not delete
├── README.md                   This file
├── css/
│   └── styles.css              All styling (tokens → components → responsive → reduced motion)
├── js/
│   ├── data.js                 CONTENT: site info, navigation, Home, More, Resources, G Drive
│   ├── data-pages.js           CONTENT: page headers, Exam links, weekly tasks, grade
│   │                           leaders, co-curriculars, video library (videos + Exam
│   │                           Creator tutorials), posters, pop-ups, timetable,
│   │                           PD attendance, tasks, suggestion form
│   ├── data-admin.js           CONTENT: admin password, lock-screen text, admin link groups
│   └── app.js                  ENGINE: routing, rendering, launch grids, search, modals,
│                               audio player, admin lock, visit counter, layout height
│                               variables (you rarely need to edit this)
└── assets/
    ├── img/                    ais-logo.png, tadrees-logo.png, weekly-tasks-poster.jpg,
    │                           grade-leaders-poster.jpg, attendance-qr.png
    ├── audio/
    │   └── weekly-tasks.mp3    Audio played on the Weekly Tasks page
    └── apps/
        └── task-tracker.html   "AIS Calendar Task Tracker" app, opened from the Tasks page
                                in a new tab (loads its data live from
                                smartstudygrid.github.io/aiscalendar26-27; needs internet)
```

**Rule of thumb:** change words, links, colours and lists in `js/data*.js` (or replace files
in `assets/`). Only touch `js/app.js` and `css/styles.css` for behaviour or design changes.

---

## 3. Common updates

### Add or edit a link tile

Tiles are plain objects in a list. Find the right list, copy an existing entry and edit it:

| Where the tile appears | File → property |
| --- | --- |
| Home page (23 launchpad buttons, ordered by category) | `js/data.js` → `home.tiles` |
| Home hero text and search placeholder | `js/data.js` → `home.hero` |
| Home group order and colour keys (no Home chips shown) | `js/data.js` → `home.categories` |
| Header primary tabs (label, route, icon, tone) | `js/data.js` → `nav.primary` |
| More page (6 shortcut buttons) | `js/data.js` → `more.tiles` |
| Resources page (16 launch buttons) | `js/data.js` → `resources.tiles` |
| G Drive page (13 folder buttons) | `js/data.js` → `gdrive.groups[].folders` |
| Exam page (7 exam tool buttons) | `js/data-pages.js` → `exam.links` |
| Videos page (2 dashboard videos + 6 Exam Creator tutorials) | `js/data-pages.js` → `videos.list`, `tutorials.steps` |
| Weekly Tasks / Grade Leaders / Co-Curriculars buttons | `js/data-pages.js` → `weeklyTasks.tasks`, `gradeLeaders.groups`, `coCurriculars.activities` |
| Admin page (17 buttons in 3 groups, locked area) | `js/data-admin.js` → `admin.groups[].tiles` |

A tile looks like this:

```js
{
  title: "Cover Plan",                 // name shown on the button and used by search
  cat: "planning",                     // home tiles only: must match a home.categories key
  tone: "blue",                        // blue | rose | teal | amber | violet | emerald | indigo | slate
  icon: "layout",                      // icon name from the ICONS map in js/app.js
  desc: "Design a complete weekly cover plan in minutes.",
  href: "https://example.com/",        // opens in a new tab (always include https://)
  keywords: "cover plan cover-plan substitute"   // extra search words (home tiles)
}
```

How a tile uses these fields: `title` is the button label, `cat` sets its position on Home
(Home tiles are grouped in the order of `home.categories`) and its category filter on the
filterable screens, and `desc` is used as the hover tooltip (`title` attribute) and as
searchable text. Every page now uses the compact Home-style launch buttons, so `desc` is
not printed on them — except the two large single-button screens (Time Table and Suggestion
Form), which show it under the label.

Instead of `href`, a tile can do one of these:

- `route: "resources"` — opens another page of the dashboard (any route name from the list
  in section 4).
- `action: "modal", arg: "timing"` — opens an info pop-up defined in
  `js/data-pages.js` → `modals` (e.g. `timing`, `cognia`, `baseline`, `spellingBee`).
- `action: "lightbox", arg: "weekly"` — opens a poster in the full-size lightbox
  (`js/data-pages.js` → `images`).
- `disabled: true` — card is shown greyed out as "Not linked yet" and is not clickable.

The compact list screens also generate buttons with `action: "weekly-task"` (Weekly Tasks),
`"leaders-group"` (Grade Leaders) and `"activity"` (Co-Curriculars); each opens a detail
pop-up built from the matching entry in `js/data-pages.js`.

To remove a link, delete its whole `{ ... }` block (mind the commas between blocks).

### Pop-ups (`modals`)

- `js/data-pages.js` → `modals`: the Lesson Timing options, Cognia evidence links, Baseline
  Test format and Spelling Bee lists. Each has `title`, `kicker`, `lead`, an `icon`/`tone`
  and an `options`/`links` list (or custom fields such as `sections`, `send`, `examples`).
- Detail pop-ups for Co-Curricular activities, Weekly Task steps and Grade Leader groups
  are generated automatically from their lists below (no extra pop-up content needed).

### Videos library

Every video lives on one page, `#/videos`, and plays embedded on that page — there are no
video pop-ups and no separate tutorial page.

- `js/data-pages.js` → `videos.list`: dashboard videos (StudySync + Gemini, Import Marks
  to Schoology Gradebook). Each entry has `title`, `tone`, `icon`, `desc` and `embed`
  (the MEGA embed URL).
- `js/data-pages.js` → `tutorials.steps`: the six Exam Creator tutorial steps (`n`, `title`,
  `icon`, `desc`, `embed`).
- `js/data-pages.js` → `pages.videos`: the page heading for the Videos screen.
- The Videos page sidebar groups the buttons under "Dashboard videos" (2) and "Exam Creator
  tutorials" (6). Selecting a button swaps the embedded player, badge, title and
  description without leaving the page.
- The separate 1-Minute Overview video and the old video tiles/pop-ups on Home and Resources
  were removed.
- `#/exam-creator-tutorials` is kept as an alias route: it opens the Videos page with the
  first Exam Creator tutorial selected, so the Exam page's "Exam Creator Tutorials" button
  keeps working.

### Weekly Tasks, Grade Leaders, Co-Curriculars, Videos

All of these lists live in `js/data-pages.js`:

- `weeklyTasks.tasks` — Weekly Task 1–4 buttons (`title`, `n`, `when`, `points`, `tone`,
  `icon`); selecting one opens a pop-up with its day and checklist. `weeklyTasks.audio` /
  `.poster` point at the audio and poster files.
- `gradeLeaders.groups` — the three leader groups (`label`, `desc`, `tone`, `icon`,
  `leaders`); each group is a button that opens a pop-up listing its leaders, and the
  poster is a separate button.
- `coCurriculars.activities` — the 7 activity buttons (`n`, `title`, `desc`, `tone`,
  `icon`). Each opens a detail pop-up; the Spelling Bee card also has `modal: "spellingBee"`
  (Spelling Bee lists) and an optional `link: { label, href }` to the Spelling Bee 2026
  programme & registration page.
- `exam.links` — the 7 buttons on the Exam page: Pre-Myais-Marks, Semester 1 Final Exam,
  Mid Term Schedule, Exam Creator, Bubble Sheet (Exam), Baseline Test and Exam Creator
  Tutorials. Each entry has `label`, `desc`, `tone`, `icon` and either `href` (opens in a
  new tab) or `route` (Exam Creator Tutorials opens the Videos page with the first tutorial
  selected).
- `tutorials.steps` — the six Exam Creator tutorial steps (`n`, `title`, `icon`, `desc`,
  `embed`) shown in the Videos page sidebar.
- `videos.list` — the two dashboard videos (`title`, `tone`, `icon`, `desc`, `embed`)
  shown in the Videos page sidebar.
- `pages.<route>` — the compact page heading block (`kicker`, `title`, `desc`, `tone`,
  `icon`) shown at the top of each page.

### Replacing images, posters or audio

Keep the same file name and overwrite the file in `assets/`:

| File | Used by |
| --- | --- |
| `assets/img/weekly-tasks-poster.jpg` | Weekly Tasks poster (and its lightbox) |
| `assets/img/grade-leaders-poster.jpg` | Grade Leaders poster (and its lightbox) |
| `assets/img/attendance-qr.png` | PD Attendance QR code |
| `assets/img/ais-logo.png` | Browser favicon + header/footer logo |
| `assets/img/tadrees-logo.png` | Footer chip |
| `assets/audio/weekly-tasks.mp3` | Weekly Tasks audio player |

If you change a file name or use a `.png`/`.webp` instead, update the matching path in
`js/data-pages.js` (`weeklyTasks.poster`, `gradeLeaders.poster`, `images.weekly`,
`images.leaders`, `pdAttendance.qr`) or in `index.html` (logos, favicon).

### Change the admin password

Open `js/data-admin.js` and edit:

```js
password: "2358",
```

The admin area unlocks for the current browser tab only (stored in `sessionStorage`), so
closing the tab or clicking **Lock admin** re-locks it. The password is checked in the
browser, so treat it as a simple staff gate, not high-security protection. The lock screen
is a compact light card beside a dark summary panel that previews the admin groups; its
wording and the "Access Denied" message are also in that file (`admin.gate` and
`admin.denied`).

### Colours, fonts and overall look

Open `css/styles.css`; the first section (`:root` and `.tone-*`) holds every colour and the
font stack:

- `--navy-900` / `--navy-800` — dark footer, admin gate side panel and text headings
- `--blue` / `--gold` — primary accent and highlight
- `--bg`, `--surface`, `--line`, `--ink`, `--muted` — page background, cards, borders, text
- `--font` — the font stack (Plus Jakarta Sans is loaded from Google Fonts in `index.html`;
  the fallback is Segoe UI / system fonts, so the site still looks fine offline)
- `.tone-blue` … `.tone-slate` — the per-card colour themes

The compact Home-style screens live in section **9b. COMPACT BUTTON SCREENS** of
`css/styles.css`, with their responsive overrides (including the short-desktop footer
rules) kept at the end of the responsive section so they win over the older page styles.

### Add an icon

Icons are inline SVGs in `js/app.js` → `ICONS` (around line 29). Each entry is a map of
`name: '<svg path markup>'` on a 24×24 grid, stroke-based (Lucide style). Copy an existing
entry, rename it and then use that name in any `icon:` field.

---

## 4. Pages / routes

All pages are compact, Home-style button screens that fit one desktop screen without
scrolling. Every non-Home page starts with the light `.page-head` strip instead of the old
dark hero, and its buttons use the shared `.tile-grid-launch` grid (with optional category
filter chips and a live "Showing X of Y" count).

| Route | Page | Rendered by (`js/app.js`) |
| --- | --- | --- |
| `#/home` | Home — single-screen launchpad: short hero, search, 23 larger link buttons filling the screen (incl. **Bubble Sheet (Exam)**, **Upload Writing Samples**, **School Wide Co-Curriculars** and **More**); no popular tags or category chips | `renderHome` |
| `#/resources` | Resources — 16 launch buttons with 3 category filter chips + live count | `renderResources` |
| `#/exam` | Exam — all 7 exam tools: Pre-Myais-Marks, Semester 1 Final Exam, Mid Term Schedule, Exam Creator, Bubble Sheet (Exam), Baseline Test, Exam Creator Tutorials (opens the Videos page with the first tutorial selected); dedicated header tab next to Resources | `renderExam` |
| `#/more` | More — 6 shortcut buttons for the header More items (Co-Curriculars, Videos, Time Table, PD Attendance, Suggestion Form, Admin Area) | `renderMore` |
| `#/tasks` | Tasks — update callout + 3 buttons: Open Task Tracker (new tab), Baseline Test Format (new tab), What is the Baseline Test? (pop-up) | `renderTasks` |
| `#/gdrive` | G Drive — 13 folder buttons with 3 grade filter chips + live count | `renderGDrive` |
| `#/weekly-tasks` | Weekly Tasks — audio player, poster button, 4 task buttons (each opens a pop-up) | `renderWeeklyTasks` |
| `#/grade-leaders` | Grade Leaders — 3 group buttons (each opens a pop-up) + poster button | `renderGradeLeaders` |
| `#/co-curriculars` | Co-Curriculars — 7 activity buttons (each opens a pop-up) | `renderCoCurriculars` |
| `#/videos` | Videos — one in-page video library: 8 sidebar buttons (2 dashboard videos + 6 Exam Creator tutorials) switching the embedded MEGA player | `renderVideos` |
| `#/exam-creator-tutorials` | Alias for `#/videos` — opens the Videos page with the first Exam Creator tutorial selected | `renderVideos` via `resolveRoute` |
| `#/timetable` | Time Table — single launch button opening the EduPage timetable in a new tab | `renderTimetable` |
| `#/suggestion` | Suggestion Form — single launch button opening the Google Form in a new tab | `renderSuggestion` |
| `#/pd-attendance` | PD Attendance — compact two-column QR code + instructions | `renderPdAttendance` |
| `#/admin` | Admin Area — compact password gate, then Important Links (17 buttons in 3 groups with filter chips) | `renderAdminGate` / `renderAdminPage` |
| anything else | "Page not found" | `renderNotFound` |

### Adding a new page (for a developer / future agent)

1. Add `pages.<route>` content to `js/data-pages.js` (and any list it needs).
2. Add a `render<Name>()` function in `js/app.js` returning an HTML string; reuse
   `pageHead(…)`, `screenSection(…)` and `launchGrid({ key, tiles, cats, gridClass, noun })`
   so the new screen automatically matches the compact button style.
3. Add the route to `ROUTES`, the `switch (state.route)` render map and `pageTitle()` in
   `js/app.js`, and add a link to `D.nav.primary` or `D.nav.more` in `js/data.js` (and its
   page header in `data-pages.js` → `pages`).
4. Add any new icons to `ICONS`; reuse existing CSS classes where possible.

---

## 5. Behaviour notes

- **Popup dialogs** — close with `×`, `Esc`, or by clicking the dark backdrop; focus is
  trapped inside the dialog and restored when it closes. Activity, Weekly Task and Grade
  Leader details open in these pop-ups, so the screens behind them stay uncluttered.
- **Header navigation** — the desktop primary tabs are icon pills in a soft tray: Home,
  Resources, Exam, Tasks, G Drive, Weekly Tasks and Grade Leaders (Exam sits right after
  Resources). Each tab has its own tone colour; the active tab uses a filled tone gradient
  with a white label so it is easy to spot. The More button matches the same pill style,
  and the mobile menu shows the same primary tabs with icons. Tabs are defined in
  `js/data.js` → `nav.primary` (`label`, `route`, `icon`, `tone`).
- **Compact, Home-style screens (no desktop scrolling)** — every route is a one-screen
  button page. Home has a short hero (one-line description and search — no popular tags or
  category chips) and one grid of 23 larger category-coloured link buttons (6 per row on
  desktop). On desktop its launcher stretches to fill the space between header and footer,
  so the buttons are taller and the page never scrolls; the grid keeps four equal rows when
  search filters the tiles. Every other page starts with the light `.page-head` strip and
  uses the shared launch grid (5 / 4 / 3 columns depending on the page, narrowing on tablets
  and phones). Detail content that used to sit on the page — weekly task steps, grade
  leader groups, co-curricular write-ups, Spelling Bee links — now lives in pop-ups.
- **More screen** — the Home **More** button opens `#/more`, which collects the header
  More-menu items as large shortcut buttons: Co-Curriculars, Videos, Time Table, PD
  Attendance, Suggestion Form and Admin Area. All of these are routed pages. The header
  More button is highlighted on `#/more`, `#/videos` and all other More routes.
- **Exam page** — every exam-related item is collected here: Pre-Myais-Marks, Semester 1
  Final Exam, Mid Term Schedule, Exam Creator, Bubble Sheet (Exam), Baseline Test and
  Exam Creator Tutorials. The first six open in a new tab; the tutorials button opens the
  Videos page with the first Exam Creator tutorial selected. The page also has its own
  **Exam** tab in the header next to Resources. Most exam tiles were removed from the Home
  grid, but **Bubble Sheet (Exam)** has a shortcut on Home under Assessment (alongside
  Attendance) and opens the same ZipGrade link.
- **Resources, G Drive and Admin filters** — category chips above the launch grid filter
  the buttons instantly, show the active chip, and update a live "Showing X of Y" count.
  Resources has three categories (Exams & Vocabulary, Planning & Classroom, Grades &
  Schoology); its old Video Tutorials category was removed because all videos now live on
  the Videos page.
- **Footer** — deliberately compact and it does not repeat the navigation links. At normal
  desktop heights it shows the brand, one-line description, visit counter, partner mark,
  bookmark note and copyright row. On shorter desktop viewports it tightens (≤ 745px tall)
  or collapses to a slim strip with brand, visit counter/partner mark and copyright
  (≤ 700px tall), so the button screens still fit without scrolling. The layout is
  single-column on tablets and phones.
- **Home search** — filters the Home buttons live across title, description, keywords and
  category; shows a friendly empty state with a "Clear search" button. The category chips
  and the old "Showing X of 23 links" counter were removed from Home, and Home search
  remains fully working.
- **Weekly Tasks audio** — custom play/pause button, seek bar, elapsed/total time and speed
  cycling (1× → 1.25× → 1.5× → 0.75×).
- **Posters** — the Weekly Tasks and Grade Leaders posters each have a poster button that
  opens the full-size lightbox.
- **Videos library** — `#/videos` is the single home for every video. The left sidebar
  lists 8 buttons in two labelled groups: 2 dashboard videos (StudySync + Gemini, Import
  Marks to Schoology Gradebook) and 6 Exam Creator tutorials. Selecting a button swaps the
  embedded MEGA player, badge, title and description on the same page; videos never open in
  pop-ups. The old 1-Minute Overview video is gone. On desktop the sidebar descriptions are
  hidden and the list tightens on short screens so all 8 buttons fit; a CSS `--app-h` height
  variable (updated by `updateLayoutVars()` from the real header/footer heights) flexes the
  player so the whole screen fits the viewport without page scrolling. On narrower screens
  the buttons wrap into a two-column grid above the player. `#/exam-creator-tutorials` is
  an alias that opens the same page with the first tutorial selected.
- **Task Tracker** — `assets/apps/task-tracker.html` is the AIS Calendar Task Tracker app
  copied from the Storyline export. It fetches the live checklist from
  `https://smartstudygrid.github.io/aiscalendar26-27/` (with a bundled fallback snapshot)
  and therefore needs internet access. On the Tasks page the **Open Task Tracker** button
  opens it in a new tab (it is no longer embedded in an iframe).
- **Visit counter** — stored in `localStorage` under `ais_dashboard_visits` and counts once
  per browser session. To reset it, remove that key in DevTools
  (Application → Local Storage).
- **Accessibility** — skip link, visible focus rings, `aria-current` on the active nav item,
  labelled dialogs and buttons, and a `prefers-reduced-motion` mode in `styles.css`.

---

## 6. Content that is intentionally not linked yet

These were placeholders or dead ends in the original Storyline export and are kept that way
so nothing points to a broken link:

- **Admin → Data & Resources → "More Links"** — shown disabled ("Not linked yet").
- **Co-Curriculars → Spelling Bee modal** — Lists 7–9, Lists 10–12 and the Guide are
  displayed as disabled rows. Add `href` values to those entries in
  `js/data-pages.js` → `modals.spellingBee.options` when the links are ready.
- **Footer "Tadrees"** — kept as a neutral logo + name mark because the original slide only
  contained the logo image; no invented wording was added.

---

## 7. Publishing

The site is 100% static and this repository is the website. GitHub Pages serves the
`main` branch root at `https://aisenglish.com/`.

- **Do not delete or rename `CNAME`** — it holds `aisenglish.com`, which is what makes the
  custom domain load this repository. Removing it breaks the aisenglish.com address.
- To publish an edit, change the files here, commit and push to `main`; GitHub Pages
  redeploys automatically in about a minute.
- The old Articulate Storyline export (`html5/`, `mobile/`, `story_content/`, the old
  `index.html`, `analytics-frame.html`, `meta.xml`) was removed from the site and remains
  only in earlier git history if it is ever needed.

Before publishing, spot-check in a browser: Home search (and the removed Home chips/popular
tags), the **Exam** header tab, the **More** button, the Exam page (all 7 tools), the
Resources/GDrive/Admin filter chips, a tile from each section, Weekly Tasks audio and a task
pop-up, the Videos sidebar switcher (dashboard and tutorial videos), the Exam Creator
Tutorials alias, and the Admin lock/unlock (`#/admin`, password in `js/data-admin.js`).
