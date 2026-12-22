# AIS English Dashboard

A hand-editable, multi-file HTML / CSS / JavaScript rebuild of the Articulate Storyline
dashboard that used to live at [aisenglish.com](https://aisenglish.com). No build step, no
frameworks, no npm — just static files that can be opened in any modern browser and are
published straight from the root of this repository.

- **Live URL:** `https://aisenglish.com/` (GitHub Pages, `main` branch, repository root)
- **Keep `CNAME`:** the `CNAME` file at the repository root (`aisenglish.com`) connects
  GitHub Pages to the custom domain. If it is deleted or renamed, the site stops loading at
  aisenglish.com.
- **Everything is local** except the content that is intentionally embedded from other
  sites (MEGA videos/tutorials, Google Drive folders, Google Forms, EduPage timetable,
  the live task tracker and the Plus Jakarta Sans webfont), which need an internet
  connection.

---

## 1. Previewing locally

| How | Good for | Notes |
| --- | --- | --- |
| Double-click `index.html` | Quick edits to text, links, colours, layout | Works straight from disk (`file://`). A few embeds (MEGA, Google, the live task tracker) may refuse to load from a local file, and the task-tracker auto-height falls back to a fixed height. |
| Any static server, e.g. `npx serve .` or VS Code "Live Server" | Checking embeds, audio and the task tracker exactly as they behave online | Open `http://localhost:<port>/`. |

The site is a single page with hash routes, so every page is reachable directly, e.g.
`index.html#/resources`, `#/weekly-tasks`, `#/admin`. Unknown routes show the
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
│   ├── data.js                 CONTENT: site info, navigation, Home, Resources, G Drive
│   ├── data-pages.js           CONTENT: page headers, weekly tasks, grade leaders,
│   │                           co-curriculars, tutorials, videos, posters, pop-ups,
│   │                           timetable, PD attendance, tasks, suggestion form
│   ├── data-admin.js           CONTENT: admin password, lock-screen text, admin link groups
│   └── app.js                  ENGINE: routing, rendering, search, modals, audio player,
│                               admin lock, visit counter (you rarely need to edit this)
└── assets/
    ├── img/                    ais-logo.png, tadrees-logo.png, weekly-tasks-poster.jpg,
    │                           grade-leaders-poster.jpg, attendance-qr.png
    ├── audio/
    │   └── weekly-tasks.mp3    Audio played on the Weekly Tasks page
    └── apps/
        └── task-tracker.html   Embedded "AIS Calendar Task Tracker" (loads its data live
                                from smartstudygrid.github.io/aiscalendar26-27; needs internet)
```

**Rule of thumb:** change words, links, colours and lists in `js/data*.js` (or replace files
in `assets/`). Only touch `js/app.js` and `css/styles.css` for behaviour or design changes.

---

## 3. Common updates

### Add or edit a link tile

Tiles are plain objects in a list. Find the right list, copy an existing entry and edit it:

| Where the tile appears | File → property |
| --- | --- |
| Home page (24 launchpad buttons, ordered by category) | `js/data.js` → `home.tiles` |
| Home hero text, search placeholder and "Popular" tags | `js/data.js` → `home.hero` |
| Home category chips | `js/data.js` → `home.categories` |
| Resources page (18 links) | `js/data.js` → `resources.tiles` |
| G Drive page (folder cards) | `js/data.js` → `gdrive.groups[].folders` |
| Admin page (locked area) | `js/data-admin.js` → `admin.groups[].tiles` |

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

How a Home button uses these fields: `title` is the button label, `cat` sets its position and
colour (tiles are grouped in the order of `home.categories`), and `desc` is used as the hover
tooltip (`title` attribute) and as searchable text — it is not printed on the compact Home
buttons. On other pages (Resources, Admin) tiles are full cards, so `desc` is visible there.

Instead of `href`, a tile can do one of these:

- `route: "resources"` — opens another page of the dashboard (any route name from the list
  in section 5).
- `action: "video", arg: "overview"` — opens a video pop-up defined in
  `js/data-pages.js` → `videos`.
- `action: "modal", arg: "timing"` — opens an info pop-up defined in
  `js/data-pages.js` → `modals` (e.g. `timing`, `cognia`, `spellingBee`).
- `disabled: true` — card is shown greyed out as "Not linked yet" and is not clickable.

To remove a link, delete its whole `{ ... }` block (mind the commas between blocks).

### Pop-ups (`modals` and `videos`)

- `js/data-pages.js` → `modals`: the Lesson Timing options, Cognia evidence links, Baseline
  Test format and Spelling Bee lists. Each has `title`, `kicker`, `lead`, an `icon`/`tone`
  and an `options`/`links` list (or custom fields such as `sections`, `send`, `examples`).
- `js/data-pages.js` → `videos`: MEGA embeds (`embed` URL), titles and descriptions for
  1-Minute Overview, StudySync and Import Marks.

### Weekly Tasks, Grade Leaders, Co-Curriculars, Tutorials

All of these lists live in `js/data-pages.js`:

- `weeklyTasks.tasks` — Weekly Task 1–4 cards; `weeklyTasks.audio` / `.poster` point at the
  audio and poster files.
- `gradeLeaders.groups` — the three leader groups, with each leader's `name`, `role`,
  `initials`, `tone` and optional `note`.
- `coCurriculars.activities` - activity cards; the Spelling Bee card links to the
  `spellingBee` modal and to the Spelling Bee 2026 programme & registration page via its
  optional `link: { label, href }`.
- `exam.links` - the buttons on the Exam page (`label`, `href`, optional `icon`); each opens
  in a new tab.
- `tutorials.steps` — the six Exam Creator tutorial steps (`title`, `blurb`, `embed`).
- `pages.<route>` — the heading block (`eyebrow`, `title`, `desc`) shown at the top of each
  page.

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
browser, so treat it as a simple staff gate, not high-security protection. The lock-screen
and "Access Denied" wording are also in that file (`admin.gate` and `admin.denied`).

### Colours, fonts and overall look

Open `css/styles.css`; the first section (`:root` and `.tone-*`) holds every colour and the
font stack:

- `--navy-900` / `--navy-800` — dark header, footer and hero background
- `--blue` / `--gold` — primary accent and highlight
- `--bg`, `--surface`, `--line`, `--ink`, `--muted` — page background, cards, borders, text
- `--font` — the font stack (Plus Jakarta Sans is loaded from Google Fonts in `index.html`;
  the fallback is Segoe UI / system fonts, so the site still looks fine offline)
- `.tone-blue` … `.tone-slate` — the per-card colour themes

### Add an icon

Icons are inline SVGs in `js/app.js` → `ICONS` (around line 29). Each entry is a map of
`name: '<svg path markup>'` on a 24×24 grid, stroke-based (Lucide style). Copy an existing
entry, rename it and then use that name in any `icon:` field.

---

## 4. Pages / routes

| Route | Page | Rendered by (`js/app.js`) |
| --- | --- | --- |
| `#/home` | Home — single-screen launchpad: short hero, search, category chips, 24 link buttons | `renderHome` |
| `#/resources` | Resources — 18 tiles in five groups | `renderResources` |
| `#/exam` | Exam — Pre-Myais-Marks tool button | `renderExam` |
| `#/tasks` | Tasks — baseline test callout + embedded Task Tracker | `renderTasks` |
| `#/gdrive` | G Drive — shared Google Drive folders | `renderGDrive` |
| `#/weekly-tasks` | Weekly Tasks — audio player, poster, 4 task cards | `renderWeeklyTasks` |
| `#/grade-leaders` | Grade Leaders — poster + 3 groups of leaders | `renderGradeLeaders` |
| `#/co-curriculars` | Co-Curriculars — 7 activity cards | `renderCoCurriculars` |
| `#/exam-creator-tutorials` | Exam Creator Tutorials — 6-step video switcher | `renderTutorials` |
| `#/timetable` | Time Table — embedded EduPage timetable | `renderTimetable` |
| `#/suggestion` | Suggestion Form — embedded Google Form | `renderSuggestion` |
| `#/pd-attendance` | PD Attendance — QR code + instructions | `renderPdAttendance` |
| `#/admin` | Admin Area — password gate, then Important Links | `renderAdminGate` / `renderAdminPage` |
| anything else | "Page not found" | `renderNotFound` |

### Adding a new page (for a developer / future agent)

1. Add `pages.<route>` content to `js/data-pages.js` (and any list it needs).
2. Add a `render<Name>()` function in `js/app.js` returning an HTML string.
3. Add the route to `ROUTES` (≈ line 123), the `switch (state.route)` render map
   (≈ line 1150) and `pageTitle()` (≈ line 1136), and add a link to `D.nav.primary` or
   `D.nav.more` in `js/data.js` (and its page header in `data-pages.js` → `pages`).
4. Add any new icons to `ICONS`; reuse existing CSS classes where possible.

---

## 5. Behaviour notes

- **Popup dialogs** — close with `×`, `Esc`, or by clicking the dark backdrop; focus is
  trapped inside the dialog and restored when it closes.
- **Single-screen Home** — the Home page is built as a compact launchpad so it fits one
  desktop screen without scrolling (hero with a one-line description, search and popular
  tags beside it, then one flat grid of 24 category-coloured link buttons, 6 per row on
  desktop). It narrows to 5 / 4 / 3 / 2 / 1 columns on smaller screens. Weekly Tasks, Grade
  Leaders and Co-Curriculars are reached through their Home buttons (and the menu) instead
  of large preview boards; their full pages are unchanged.
- **Footer** — deliberately compact: brand, a one-line description, the visit counter, the
  partner mark and the bookmark note. It does not repeat the navigation links, since the
  header, mobile menu and the Home launchpad already cover every page; the layout is
  single-column on tablets and phones.
- **Home search** — filters the Home buttons live across title, description, keywords and
  category; combines with the category chips; shows a friendly empty state with
  "Clear filters" and a "Showing X of 24 links" counter.
- **Weekly Tasks audio** — custom play/pause button, seek bar, elapsed/total time and speed
  cycling (1× → 1.25× → 1.5× → 0.75×).
- **Posters** — the Weekly Tasks and Grade Leaders posters open in a full-size lightbox.
- **Exam Creator Tutorials** — the six steps switch the embedded video and update the badge
  and caption without leaving the page.
- **Task Tracker** — `assets/apps/task-tracker.html` is the original embedded web object
  copied from the Storyline export. It fetches the live checklist from
  `https://smartstudygrid.github.io/aiscalendar26-27/` (with a bundled fallback snapshot)
  and therefore needs internet access. The Tasks page auto-sizes the iframe to its content.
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

Before publishing, spot-check in a browser: Home search, a tile from each section, the
Weekly Tasks audio, one MEGA video, and the Admin lock (`#/admin`).
