/* =====================================================================
   AIS English Department Dashboard — APPLICATION
   ---------------------------------------------------------------------
   Content lives in js/data.js, js/data-pages.js and js/data-admin.js.
   This file only renders it, handles routing, search, pop-ups and the
   admin lock. You normally do not need to edit this file to update links.
   ===================================================================== */
(function () {
  "use strict";

  var D = window.AIS_DATA;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- tiny helpers ---------- */
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function storageGet(kind, key) {
    try { return window[kind].getItem(key); } catch (e) { return null; }
  }
  function storageSet(kind, key, value) {
    try { window[kind].setItem(key, value); } catch (e) { /* private mode / file:// */ }
  }

  /* ---------- inline icon set (Lucide-style, 24px grid) ---------- */
  var ICONS = {
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h4"/>',
    bookOpen: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    lockOpen: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.6-1.7"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
    map: '<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><path d="M8 2v16M16 6v16"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    calendarCheck: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>',
    calendarClock: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><circle cx="12" cy="16" r="3"/><path d="M12 14.5V16l1 1"/>',
    checkSquare: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
    folderUp: '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/><path d="M12 10v6M9 13l3-3 3 3"/>',
    folder: '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><path d="m2 12 10 5 10-5M2 17l10 5 10-5"/>',
    fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h6"/>',
    filePlus: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 12v6M9 15h6"/>',
    fileDown: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 12v6M9 15l3 3 3-3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/>',
    userCheck: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    listChecks: '<path d="m3 5 2 2 3-3M3 12l2 2 3-3M3 19l2 2 3-3M13 6h8M13 13h8M13 20h8"/>',
    sparkles: '<path d="m12 3-1.9 5.1L5 10l5.1 1.9L12 17l1.9-5.1L19 10l-5.1-1.9z"/><path d="M5 3v4M3 5h4M19 17v4M17 19h4"/>',
    timer: '<path d="M10 2h4M12 14l3-3"/><circle cx="12" cy="14" r="8"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    shieldCheck: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    playCircle: '<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>',
    play: '<polygon points="6 4 20 12 6 20 6 4"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    arrowUpRight: '<path d="M7 17 17 7M7 7h10v10"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    maximize: '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
    minimize: '<path d="M8 3v3a2 2 0 0 1-2 2H3M21 8h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3M16 21v-3a2 2 0 0 1 2-2h3"/>',
    film: '<rect x="2" y="2" width="20" height="20" rx="2"/><path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5"/>',
    qrCode: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM21 14v.01M14 21v.01M21 21v.01M21 17v.01M17 21v.01"/>',
    messageSquare: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    messageCircle: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z"/>',
    graduation: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2.5 9 2.5 12 0v-5M22 10v6"/>',
    lifeBuoy: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="m4.93 4.93 4.24 4.24M14.83 9.17l4.24-4.24M14.83 14.83l4.24 4.24M9.17 14.83l-4.24 4.24"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    penLine: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/><path d="m15 5 3 3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    appWindow: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M10 4v4M2 8h20M6 4v4"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
    columns: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18M3 9h18"/>',
    school: '<path d="m4 6 8-4 8 4"/><path d="M18 10v11H6V10"/><path d="M2 21h20M10 21v-5h4v5"/><path d="M9 11h.01M15 11h.01"/>',
    scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    drama: '<path d="M10 21c-4.4 0-8-3.6-8-8V4h12v9c0 4.4-1.8 8-4 8Z"/><path d="M7 8h.01M11 8h.01M6.5 12.5c1.5 1.2 3.5 1.2 5 0"/><path d="M14 5h8v8c0 4.4-3.6 8-8 8"/>',
    presentation: '<path d="M2 3h20M4 3v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3M12 16v5M8 21h8"/><path d="M8 12V9M12 12V7M16 12v-2"/>',
    newspaper: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9h4"/><path d="M10 6h8M10 10h8M10 14h4M10 18h4M18 14h.01M18 18h.01"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
    key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68M6.61 6.61A13.53 13.53 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/>',
    ruler: '<path d="M21.3 8.7 8.7 21.3a1 1 0 0 1-1.4 0L2.7 16.7a1 1 0 0 1 0-1.4L15.3 2.7a1 1 0 0 1 1.4 0l4.6 4.6a1 1 0 0 1 0 1.4Z"/><path d="m7.5 10.5 2 2M10.5 7.5l2 2M13.5 4.5l2 2M4.5 13.5l2 2"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>',
    mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    alertTriangle: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',
    ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    bot: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M12 8V4M9 4h6M8 14h.01M16 14h.01M9 17h6"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    mousePointer: '<path d="m4 4 7.07 17 2.51-7.39L21 11.07z"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    plusCircle: '<circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/>',
    headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    rotateCcw: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    externalLink: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>'
  };
  function icon(name, cls) {
    return '<svg class="icon' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[name] || ICONS.link || ICONS.externalLink) + "</svg>";
  }

  /* ---------- app state & routes ---------- */
  var ROUTES = ["home", "resources", "exam", "more", "tasks", "gdrive", "weekly-tasks", "grade-leaders", "co-curriculars", "videos", "exam-creator-tutorials", "timetable", "suggestion", "pd-attendance", "admin"];
  var state = { route: "home", filter: { query: "", cat: "all" }, launchCats: {}, video: 0, lastFocus: null };

  function parseRoute() {
    var h = window.location.hash || "";
    if (h.indexOf("#/") !== 0) return "home";
    var r = h.slice(2).split("?")[0].replace(/\/+$/, "");
    return ROUTES.indexOf(r) >= 0 ? r : "404";
  }
  /* #/exam-creator-tutorials is kept as an alias that opens the Videos page
     with the first Exam Creator tutorial selected. */
  function resolveRoute() {
    var r = parseRoute();
    if (r === "exam-creator-tutorials") {
      state.video = ((D.videos && D.videos.list) || []).length;
      return "videos";
    }
    return r;
  }
  function isAdminUnlocked() {
    return storageGet("sessionStorage", D.admin.sessionKey) === "1";
  }

  /* =====================================================================
     HEADER, NAVIGATION & FOOTER
     ===================================================================== */
  function renderNav() {
    var r = state.route;
    var primary = D.nav.primary.map(function (n) {
      return '<a class="nav-link' + (r === n.route ? " is-active" : "") + '" href="#/' + n.route + '"' + (r === n.route ? ' aria-current="page"' : "") + ">" + esc(n.label) + "</a>";
    }).join("\n");
    $("#primary-nav").innerHTML = primary;

    var moreRoutes = D.nav.more.filter(function (n) { return n.route; }).map(function (n) { return n.route; });
    var moreActive = r === "more" || r === "videos" || r === "exam-creator-tutorials" || moreRoutes.indexOf(r) >= 0;
    var moreItems = D.nav.more.map(function (n) {
      if (n.divider) return '<div class="more-divider" role="separator"></div>';
      var inner = icon(n.icon) + "<span>" + esc(n.label) + "</span>";
      if (n.route) {
        return '<a class="more-item' + (r === n.route ? " is-active" : "") + '" href="#/' + n.route + '" role="menuitem">' + inner + "</a>";
      }
      return '<button type="button" class="more-item" role="menuitem" data-action="' + esc(n.action) + '" data-arg="' + esc(n.arg) + '">' + inner + "</button>";
    }).join("");
    $("#more-menu").innerHTML = moreItems;
    $("#more-btn").classList.toggle("is-active", moreActive);
    $("#more-btn").setAttribute("aria-current", moreActive ? "true" : "false");

    var mob = D.nav.primary.map(function (n) {
      return '<a class="m-link' + (r === n.route ? " is-active" : "") + '" href="#/' + n.route + '">' + esc(n.label) + "</a>";
    }).join("");
    mob += '<div class="m-label">More</div>';
    mob += D.nav.more.filter(function (n) { return !n.divider; }).map(function (n) {
      var inner = icon(n.icon) + "<span>" + esc(n.label) + "</span>";
      if (n.route) return '<a class="m-link m-link-sub' + (r === n.route ? " is-active" : "") + '" href="#/' + n.route + '">' + inner + "</a>";
      return '<button type="button" class="m-link m-link-sub" data-action="' + esc(n.action) + '" data-arg="' + esc(n.arg) + '">' + inner + "</button>";
    }).join("");
    $("#mobile-menu").innerHTML = mob;
  }

  function closeMenus() {
    var wrap = $(".nav-more");
    if (wrap) wrap.classList.remove("open");
    var btn = $("#more-btn");
    if (btn) btn.setAttribute("aria-expanded", "false");
    var mm = $("#mobile-menu");
    if (mm) mm.classList.remove("open");
    var mb = $("#menu-btn");
    if (mb) mb.setAttribute("aria-expanded", "false");
  }

  /* =====================================================================
     VISIT COUNTER
     ===================================================================== */
  function updateVisitCounter() {
    var key = D.site.visitKey;
    var count = parseInt(storageGet("localStorage", key) || "0", 10);
    if (isNaN(count) || count < 0) count = 0;
    if (!storageGet("sessionStorage", key + "_counted")) {
      count += 1;
      storageSet("localStorage", key, String(count));
      storageSet("sessionStorage", key + "_counted", "1");
    }
    var el = $("#visit-count");
    if (el) el.textContent = count.toLocaleString("en-US");
  }

  /* =====================================================================
     SHARED UI BUILDERS
     ===================================================================== */
  function pageHead(p) {
    var tone = p.tone || "blue";
    return '<section class="page-head tone-' + tone + '">' +
      '<div class="container page-head-inner">' +
        '<span class="page-head-icon" aria-hidden="true">' + icon(p.icon || "grid") + "</span>" +
        '<div class="page-head-copy">' +
          '<span class="kicker">' + esc(p.kicker || "") + "</span>" +
          "<h1>" + esc(p.title) + "</h1>" +
        "</div>" +
        '<p class="page-head-desc">' + esc(p.desc || "") + "</p>" +
      "</div>" +
    "</section>";
  }

  /* Compact launch grid shared by every button screen. `o.cats` adds filter
     chips and a live "Showing X of Y" count above the grid. */
  function launchGrid(o) {
    var tiles = o.tiles || [];
    var cats = o.cats || [];
    var active = state.launchCats[o.key] || "all";
    var gridCls = "tile-grid tile-grid-launch " + (o.gridClass || "cols-5");
    var toolbar = "";
    if (cats.length) {
      var chips = '<button type="button" class="chip' + (active === "all" ? " is-active" : "") + '" data-launch-chip="all" aria-pressed="' + (active === "all" ? "true" : "false") + '">' + icon("grid") + "<span>All</span><em>" + tiles.length + "</em></button>" +
        cats.map(function (c) {
          var count = tiles.filter(function (t) { return t.cat === c.key; }).length;
          var on = active === c.key;
          return '<button type="button" class="chip tone-' + (c.tone || "slate") + (on ? " is-active" : "") + '" data-launch-chip="' + esc(c.key) + '" aria-pressed="' + (on ? "true" : "false") + '">' + icon(c.icon || "grid") + "<span>" + esc(c.label) + "</span><em>" + count + "</em></button>";
        }).join("");
      toolbar = '<div class="home-toolbar launch-toolbar">' +
        '<div class="chips" role="group" aria-label="Filter by category">' + chips + "</div>" +
        '<span class="result-count" data-launch-count data-launch-noun="' + esc(o.noun || "links") + '" aria-live="polite"></span>' +
      "</div>";
    }
    return '<div class="launch-scope" data-launch-scope="' + esc(o.key) + '">' +
      toolbar +
      '<div class="' + gridCls + '">' + tiles.map(function (t) { return tileHTML(t, { launch: true }); }).join("") + "</div>" +
    "</div>";
  }

  function applyLaunchFilter(key) {
    var scope = $('[data-launch-scope="' + key + '"]');
    if (!scope) return;
    var active = state.launchCats[key] || "all";
    var grid = $(".tile-grid", scope);
    if (!grid) return;
    var tiles = $$(".tile", grid);
    var visible = 0;
    tiles.forEach(function (el) {
      var show = active === "all" || el.getAttribute("data-cat") === active;
      el.hidden = !show;
      if (show) visible += 1;
    });
    $$("[data-launch-chip]", scope).forEach(function (btn) {
      var on = btn.getAttribute("data-launch-chip") === active;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var count = $("[data-launch-count]", scope);
    if (count) count.textContent = "Showing " + visible + " of " + tiles.length + " " + (count.getAttribute("data-launch-noun") || "links");
  }

  function screenSection(inner, extraCls) {
    return '<section class="screen-section' + (extraCls ? " " + extraCls : "") + '"><div class="container">' + inner + "</div></section>";
  }

  function groupByCategory(tiles, categories) {
    return categories.map(function (c) {
      var copy = {};
      for (var k in c) copy[k] = c[k];
      copy.tiles = tiles.filter(function (t) { return t.cat === c.key; });
      return copy;
    }).filter(function (g) { return g.tiles.length > 0; });
  }

  function tileKind(t) {
    if (t.disabled) return "disabled";
    if (t.href) return "external";
    if (t.route) return "internal";
    if (t.action) return t.action;
    return "disabled";
  }

  function tileHTML(t, opts) {
    opts = opts || {};
    var kind = tileKind(t);
    var tone = t.tone || "blue";
    var cls = "tile tone-" + tone + (kind === "disabled" ? " is-disabled" : "") +
      (opts.launch ? " tile-launch" : "") + (opts.large ? " tile-xl" : "");
    var attrs;
    if (kind === "external") attrs = 'href="' + esc(t.href) + '" target="_blank" rel="noopener noreferrer"';
    else if (kind === "internal") attrs = 'href="#/' + esc(t.route) + '"';
    else if (kind !== "disabled") attrs = 'type="button" data-action="' + esc(kind) + '" data-arg="' + esc(t.arg == null ? "" : t.arg) + '"';
    else attrs = 'type="button" disabled aria-disabled="true"';

    var tag = (kind === "external" || kind === "internal") ? "a" : "button";
    var arrow = kind === "external" ? "arrowUpRight" :
      (kind === "video" ? "play" :
      (kind === "lightbox" ? "maximize" :
      (kind === "disabled" ? "ban" : "arrowRight")));
    var cta = { external: "Open link", internal: "Open page", video: "Watch video", modal: "View details", lightbox: "View poster", disabled: "Not linked yet" }[kind] || "Open";
    var search = [t.title, t.desc || "", (t.keywords || ""), t.badge || ""].join(" ").toLowerCase();
    var badge = t.badge ? '<span class="tile-badge">' + esc(t.badge) + "</span>" : "";

    return "<" + tag + " " + attrs + ' class="' + cls + '"' +
      (opts.launch && t.desc ? ' title="' + esc(t.desc) + '"' : "") +
      (t.cat ? ' data-cat="' + esc(t.cat) + '"' : "") +
      ' data-title="' + esc(t.title) + '"' +
      (opts.searchable ? ' data-search="' + esc(search) + '"' : "") + ">" +
        '<span class="tile-top"><span class="tile-icon">' + icon(t.icon || "link") + "</span>" + badge + "</span>" +
        '<span class="tile-body"><span class="tile-title">' + esc(t.title) + "</span>" +
        (t.desc ? '<span class="tile-desc">' + esc(t.desc) + "</span>" : "") + "</span>" +
        '<span class="tile-foot"><span class="tile-cta">' + cta + '</span><span class="tile-arrow">' + icon(arrow) + "</span></span>" +
      "</" + tag + ">";
  }

  function modalLinkBtn(label, action, arg, tone, ic) {
    return '<button type="button" class="btn btn-' + (tone || "primary") + '" data-action="' + action + '" data-arg="' + esc(arg) + '">' + (ic ? icon(ic) : "") + "<span>" + esc(label) + "</span></button>";
  }
  function extLinkBtn(label, href, variant, ic) {
    return '<a class="btn ' + (variant || "btn-primary") + '" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + (ic ? icon(ic) : "") + "<span>" + esc(label) + "</span>" + icon("arrowUpRight") + "</a>";
  }

  /* =====================================================================
     HOME — single-screen launchpad
     ===================================================================== */
  function renderHome() {
    var h = D.home;
    var total = h.tiles.length;
    /* Keep category order (Planning → Assessment → Teaching → Department →
       Administration) so the colour runs read left-to-right on the grid. */
    var tiles = [];
    groupByCategory(h.tiles, h.categories).forEach(function (g) { tiles = tiles.concat(g.tiles); });

    var chips = '<button type="button" class="chip' + (state.filter.cat === "all" ? " is-active" : "") + '" data-filter-cat="all">' + icon("grid") + "<span>All</span><em>" + total + "</em></button>" +
      D.home.categories.map(function (c) {
        var count = h.tiles.filter(function (t) { return t.cat === c.key; }).length;
        return '<button type="button" class="chip tone-' + c.tone + (state.filter.cat === c.key ? " is-active" : "") + '" data-filter-cat="' + c.key + '">' + icon(c.icon) + "<span>" + esc(c.label) + "</span><em>" + count + "</em></button>";
      }).join("");

    return '<div class="home-shell">' +

      '<section class="home-hero">' +
        '<div class="container home-hero-inner">' +
          '<div class="home-hero-copy">' +
            '<span class="eyebrow"><span class="pulse-dot"></span>' + esc(h.hero.eyebrow) + "</span>" +
            '<h1>' + esc(h.hero.title) + ' <span class="text-gradient">' + esc(h.hero.titleAccent) + "</span></h1>" +
            '<p class="hero-lead">' + esc(h.hero.description) + "</p>" +
          "</div>" +
          '<div class="home-hero-tools">' +
            '<div class="hero-search" role="search">' + icon("search", "search-icon") +
              '<input id="home-search" type="search" placeholder="' + esc(h.hero.searchPlaceholder) + '" aria-label="Search links, tools and pages" autocomplete="off" spellcheck="false" value="' + esc(state.filter.query) + '">' +
              '<button type="button" class="search-clear" data-action="clear-filters" aria-label="Clear search"' + (state.filter.query ? "" : " hidden") + ">" + icon("x") + "</button>" +
            "</div>" +
            '<div class="hero-popular"><span>Popular</span>' + h.hero.popular.map(function (p) {
              return '<button type="button" class="popular-tag" data-search-tag="' + esc(p) + '">' + esc(p) + "</button>";
            }).join("") + "</div>" +
          "</div>" +
        "</div>" +
      "</section>" +

      '<section class="home-launch" id="explore">' +
        '<div class="container home-launch-inner">' +
          '<div class="home-toolbar">' +
            '<div class="chips" role="group" aria-label="Filter links by category">' + chips + "</div>" +
            '<span class="result-count" id="home-count" aria-live="polite"></span>' +
          "</div>" +
          '<div id="home-tiles">' +
            '<div class="tile-grid tile-grid-launch">' + tiles.map(function (t) { return tileHTML(t, { searchable: true, launch: true }); }).join("") + "</div>" +
            '<div class="empty-state" id="home-empty" hidden>' + icon("search") +
              "<h3>No matches found</h3><p>Try a different keyword or clear the filters to see every link.</p>" +
              '<button type="button" class="btn btn-primary" data-action="clear-filters">' + icon("rotateCcw") + "<span>Clear filters</span></button>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</section>" +

    "</div>";
  }

  function applyHomeFilter() {
    var box = $("#home-tiles");
    if (!box) return;
    var q = state.filter.query.trim().toLowerCase();
    var cat = state.filter.cat;
    var visible = 0;

    $$(".tile", box).forEach(function (el) {
      var matchQ = !q || (el.getAttribute("data-search") || "").indexOf(q) >= 0;
      var matchC = cat === "all" || el.getAttribute("data-cat") === cat;
      var show = matchQ && matchC;
      el.hidden = !show;
      if (show) visible += 1;
    });
    $$(".tile-group", box).forEach(function (group) {
      var any = $$(".tile", group).some(function (el) { return !el.hidden; });
      group.hidden = !any;
    });
    var empty = $("#home-empty");
    if (empty) empty.hidden = visible !== 0;
    var count = $("#home-count");
    if (count) count.textContent = "Showing " + visible + " of " + D.home.tiles.length + " links";
    $$("[data-filter-cat]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-filter-cat") === cat);
    });
    var clearBtn = $(".hero-search .search-clear");
    if (clearBtn) clearBtn.hidden = !state.filter.query;
  }

  function setSearch(query, cat) {
    state.filter.query = query;
    state.filter.cat = cat || "all";
    var input = $("#home-search");
    if (input) input.value = query;
    applyHomeFilter();
  }

  /* =====================================================================
     RESOURCES
     ===================================================================== */
  function renderResources() {
    return pageHead(D.pages.resources) +
      screenSection(
        launchGrid({
          key: "resources", tiles: D.resources.tiles, cats: D.resources.categories,
          gridClass: "cols-5", noun: "resources"
        }) +
        '<div class="inline-note screen-note">' + icon("info") + "<p>Links open in a new tab. All videos live together in the Videos library under More.</p></div>"
      );
  }

  /* =====================================================================
     EXAM — every exam tool, paper and mark resource
     ===================================================================== */
  function renderExam() {
    var tiles = D.exam.links.map(function (l) {
      return {
        title: l.label, desc: l.desc, href: l.href, route: l.route,
        icon: l.icon || "link", tone: l.tone || "rose"
      };
    });
    return pageHead(D.pages.exam) +
      screenSection(
        launchGrid({ key: "exam", tiles: tiles, gridClass: "cols-4" }) +
        '<div class="inline-note screen-note">' + icon("info") + "<p>Exam links open in a new tab. Exam Creator tutorials open in the Videos library.</p></div>"
      );
  }

  /* =====================================================================
     MORE — secondary pages collected in one launchpad
     ===================================================================== */
  function renderMore() {
    return pageHead(D.pages.more) +
      screenSection(
        launchGrid({ key: "more", tiles: D.more.tiles, gridClass: "cols-3" }) +
        '<div class="inline-note screen-note">' + icon("info") + "<p>Every button opens its own page inside the dashboard.</p></div>"
      );
  }

  /* =====================================================================
     GOOGLE DRIVE
     ===================================================================== */
  function renderGDrive() {
    var g = D.gdrive;
    var tiles = [];
    var cats = g.groups.map(function (group) {
      group.folders.forEach(function (f) {
        tiles.push({
          title: f.label, cat: group.key, tone: group.tone, icon: group.icon || "folder",
          desc: "Open the " + f.label + " folder in Google Drive (" + group.label + ").",
          href: f.href
        });
      });
      return { key: group.key, label: group.label, tone: group.tone, icon: group.icon };
    });
    return pageHead(D.pages.gdrive) +
      screenSection(
        launchGrid({
          key: "gdrive", tiles: tiles, cats: cats, gridClass: "cols-5", noun: "folders"
        }) +
        '<div class="inline-note screen-note">' + icon("info") + "<p>Each folder opens in Google Drive in a new tab. Sign in with your school account to view or upload files.</p></div>"
      );
  }

  /* =====================================================================
     WEEKLY TASKS — compact audio panel, poster button & 4 task buttons
     ===================================================================== */
  function renderWeeklyTasks() {
    var w = D.weeklyTasks;
    var a = w.audio;

    var audioPanel = '<div class="audio-panel panel tone-blue">' +
      '<div class="panel-kicker">' + icon("headphones") + " Audio note</div>" +
      "<h2>" + esc(a.title) + "</h2>" +
      "<p>" + esc(a.subtitle) + "</p>" +
      '<div class="audio-player" data-audio-player>' +
        '<button type="button" class="audio-toggle" data-audio-toggle aria-label="Play audio">' + icon("play") + "</button>" +
        '<div class="audio-main">' +
          '<div class="audio-meta"><strong>' + esc(a.title) + '</strong><span data-audio-time>0:00 / 0:00</span></div>' +
          '<input type="range" class="audio-seek" data-audio-seek min="0" max="100" value="0" step="0.1" aria-label="Seek audio">' +
        "</div>" +
        '<button type="button" class="audio-speed" data-audio-speed aria-label="Change playback speed" title="Playback speed">1×</button>' +
      "</div>" +
      "<audio preload=\"metadata\" src=\"" + esc(a.src) + "\"></audio>" +
    "</div>";

    var posterPanel = '<button type="button" class="weekly-poster-btn tone-blue" data-action="lightbox" data-arg="weekly" aria-label="Open the Weekly Tasks poster larger">' +
      '<img src="' + esc(w.poster.src) + '" alt="" loading="lazy">' +
      '<span class="weekly-poster-copy"><span class="kicker">Poster</span><strong>Weekly Responsibilities</strong><em>' + icon("maximize") + " View poster</em></span>" +
    "</button>";

    var tasks = w.tasks.map(function (t, i) {
      return tileHTML({
        title: t.title, desc: t.n + " · " + t.when, tone: t.tone, icon: t.icon,
        action: "weekly-task", arg: String(i)
      }, { launch: true });
    }).join("");

    return pageHead(D.pages["weekly-tasks"]) +
      screenSection(
        '<div class="weekly-top weekly-top-compact">' + audioPanel + posterPanel + "</div>" +
        '<div class="tile-grid tile-grid-launch cols-4 weekly-grid">' + tasks + "</div>" +
        '<div class="weekly-banner">' + icon("sparkles") + "<strong>" + esc(w.footer) + "</strong>" + icon("sparkles") + "</div>"
      );
  }

  /* =====================================================================
     GRADE LEADERS — 3 group buttons + poster button
     ===================================================================== */
  function renderGradeLeaders() {
    var gl = D.gradeLeaders;
    var tiles = gl.groups.map(function (g, i) {
      return {
        title: g.label, desc: g.desc + " · " + g.leaders.length + " grades",
        tone: g.tone, icon: g.icon, action: "leaders-group", arg: String(i)
      };
    });
    tiles.push({
      title: "Grade Leaders Poster", desc: "Open the official Assigned Grade-Level Leaders poster.",
      tone: "violet", icon: "image", action: "lightbox", arg: "leaders"
    });
    return pageHead(D.pages["grade-leaders"]) +
      screenSection(
        launchGrid({ key: "leaders", tiles: tiles, gridClass: "cols-4" }) +
        '<div class="dept-banner dept-banner-compact"><span>' + icon("users") + "</span><strong>" + esc(gl.banner) + "</strong></div>"
      );
  }

  /* =====================================================================
     CO-CURRICULARS — 7 activity buttons that open details in a pop-up
     ===================================================================== */
  function renderCoCurriculars() {
    var tiles = D.coCurriculars.activities.map(function (a, i) {
      return {
        title: a.title, desc: a.desc, tone: a.tone, icon: a.icon,
        action: "activity", arg: String(i)
      };
    });
    return pageHead(D.pages["co-curriculars"]) +
      screenSection(
        launchGrid({ key: "co-curriculars", tiles: tiles, gridClass: "cols-4" }) +
        '<div class="inline-note screen-note">' + icon("info") + "<p>Choose any activity to read what it is and, where available, open its registration link or Spelling Bee lists.</p></div>"
      );
  }

  /* =====================================================================
     VIDEOS — one in-page library: dashboard videos + Exam Creator tutorials
     ===================================================================== */
  var VIDEO_GROUPS = [
    { key: "dashboard", label: "Dashboard videos", icon: "appWindow", tone: "violet" },
    { key: "tutorials", label: "Exam Creator tutorials", icon: "playCircle", tone: "teal" }
  ];

  function videoItems() {
    var dash = (D.videos && D.videos.list) || [];
    var steps = (D.tutorials && D.tutorials.steps) || [];
    var items = [];
    dash.forEach(function (v, i) {
      items.push({
        key: "dash-" + i, group: "dashboard", title: v.title, desc: v.desc,
        embed: v.embed, icon: v.icon || "playCircle", tone: v.tone || "violet",
        num: String(i + 1), badge: "Video " + (i + 1) + " of " + dash.length
      });
    });
    steps.forEach(function (s, i) {
      items.push({
        key: "tut-" + i, group: "tutorials", title: s.title, desc: s.desc,
        embed: s.embed, icon: s.icon || "playCircle", tone: "teal",
        num: s.n || String(i + 1), badge: "Step " + (s.n || i + 1) + " of 0" + steps.length
      });
    });
    return items;
  }

  function videoFrame(v) {
    return '<iframe src="' + esc(v.embed) + '" title="' + esc(v.title) + ' — video" allow="fullscreen; autoplay; encrypted-media" referrerpolicy="no-referrer"></iframe>';
  }

  function renderVideos() {
    var items = videoItems();
    if (!items.length) return pageHead(D.pages.videos) + screenSection('<div class="inline-note screen-note">' + icon("info") + "<p>Videos will appear here soon.</p></div>");
    var idx = Math.min(Math.max(state.video || 0, 0), items.length - 1);
    state.video = idx;
    var current = items[idx];

    var tabs = VIDEO_GROUPS.map(function (g) {
      var group = items.map(function (it, i) { return { it: it, i: i }; }).filter(function (o) { return o.it.group === g.key; });
      if (!group.length) return "";
      return '<span class="video-group tone-' + esc(g.tone) + '">' +
          '<span class="video-group-icon">' + icon(g.icon) + "</span>" +
          '<span class="video-group-label">' + esc(g.label) + "</span>" +
          '<span class="video-group-count">' + group.length + "</span>" +
        "</span>" +
        group.map(function (o) {
          var on = o.i === idx;
          return '<button type="button" class="tut-step' + (on ? " is-active" : "") + '" role="tab" id="vid-tab-' + o.i + '" aria-selected="' + (on ? "true" : "false") + '" aria-controls="vid-stage" data-video="' + o.i + '">' +
            '<span class="tut-num">' + esc(o.it.num) + "</span>" +
            '<span class="tut-text"><strong>' + esc(o.it.title) + "</strong><em>" + esc(o.it.desc) + "</em></span>" +
            '<span class="tut-play">' + icon("play") + "</span></button>";
        }).join("");
    }).join("");

    return pageHead(D.pages.videos) +
      '<section class="screen-section screen-section-tutorial"><div class="container tutorial-screen">' +
        '<div class="tutorial-layout">' +
          '<aside class="tutorial-steps" role="tablist" aria-label="Video library">' +
            '<span class="tutorial-steps-title">' + icon("film") + " " + items.length + " videos</span>" + tabs +
          "</aside>" +
          '<div class="tutorial-stage panel tone-' + esc(current.tone) + '" id="vid-stage" role="tabpanel" aria-labelledby="vid-tab-' + idx + '">' +
            '<div class="tutorial-stage-head"><span class="tut-badge" id="vid-badge">' + esc(current.badge) + '</span><h2 id="vid-title">' + esc(current.title) + '</h2><p id="vid-desc">' + esc(current.desc) + "</p></div>" +
            '<div class="video-frame" id="vid-video">' + videoFrame(current) + "</div>" +
            '<p class="tutorial-hint">' + icon("info") + " Videos are hosted on MEGA and play right here. If a video does not start, select it again or reload the page.</p>" +
          "</div>" +
        "</div>" +
      "</div></section>";
  }

  function selectVideo(index) {
    var items = videoItems();
    if (!items.length) return;
    var i = Math.min(Math.max(index, 0), items.length - 1);
    state.video = i;
    var v = items[i];
    $$("[data-video]").forEach(function (btn) {
      var on = Number(btn.getAttribute("data-video")) === i;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
    var stage = $("#vid-stage");
    if (!stage) return;
    stage.setAttribute("aria-labelledby", "vid-tab-" + i);
    stage.className = "tutorial-stage panel tone-" + (v.tone || "violet");
    $("#vid-badge").textContent = v.badge;
    $("#vid-title").textContent = v.title;
    $("#vid-desc").textContent = v.desc;
    $("#vid-video").innerHTML = videoFrame(v);
  }

  /* =====================================================================
     SINGLE-BUTTON SCREENS (Time Table, Suggestion Form)
     ===================================================================== */
  function launchScreen(page, tile, note) {
    return pageHead(page) +
      screenSection(
        '<div class="tile-grid tile-grid-single">' + tileHTML(tile, { launch: true, large: true }) + "</div>" +
        (note ? '<div class="inline-note screen-note">' + icon("info") + "<p>" + esc(note) + "</p></div>" : "")
      );
  }

  function renderTimetable() {
    var t = D.timetable;
    return launchScreen(D.pages.timetable, {
      title: "Open AIS Time Table", desc: "Live EduPage timetable · arrowad.edupage.org",
      tone: "indigo", icon: "calendarClock", href: t.openHref
    }, t.note);
  }

  function renderSuggestion() {
    var s = D.suggestion;
    return launchScreen(D.pages.suggestion, {
      title: "Open Suggestion Form", desc: "Google Form · responses go straight to the English Department",
      tone: "rose", icon: "messageSquare", href: s.openHref
    }, s.note);
  }

  /* =====================================================================
     PD ATTENDANCE
     ===================================================================== */
  function renderPdAttendance() {
    var p = D.pages["pd-attendance"];
    var a = D.pdAttendance;
    var steps = a.steps.map(function (s, i) {
      return "<li><span class=\"pd-step-icon\">" + icon(s.icon) + "</span><div><strong>" + (i + 1) + ". " + esc(s.title) + "</strong><p>" + esc(s.text) + "</p></div></li>";
    }).join("");

    return pageHead(p) +
      screenSection(
        '<div class="pd-grid">' +
          '<div class="pd-qr panel tone-teal">' +
            '<div class="pd-qr-frame"><img src="' + esc(a.qr) + '" alt="QR code to sign in to the Professional Development Program" width="1147" height="1147"></div>' +
            "<h2>" + esc(a.scanEn) + '</h2><p class="pd-ar" lang="ar" dir="rtl">' + esc(a.scanAr) + "</p>" +
          "</div>" +
          '<div class="pd-info panel">' +
            '<span class="kicker">' + icon("qrCode") + " Scan · Sign in</span>" +
            "<h2>" + esc(a.subtitle) + "</h2>" +
            '<div class="pd-inst pd-inst-en"><span class="lang-tag">EN</span><p>' + esc(a.instructionsEn) + "</p></div>" +
            '<div class="pd-inst pd-inst-ar" lang="ar" dir="rtl"><span class="lang-tag">AR</span><p>' + esc(a.instructionsAr) + "</p></div>" +
            '<ol class="pd-steps">' + steps + "</ol>" +
          "</div>" +
        "</div>"
      );
  }

  /* =====================================================================
     TASKS — update note + 3 launch buttons
     ===================================================================== */
  function renderTasks() {
    var t = D.tasks;
    var noteText = String(t.note || "").replace(/^Update:\s*/i, "");
    var tiles = [
      {
        title: "Open Task Tracker", desc: "Live AIS Calendar Task Tracker (opens in a new tab).",
        tone: "blue", icon: "listChecks", href: t.src
      },
      {
        title: t.primary.label, desc: "Open the Baseline Test format page in a new tab.",
        tone: "rose", icon: t.primary.icon || "clipboard", href: t.primary.href
      },
      {
        title: t.info.label, desc: "Sections, marks and deadline explained.",
        tone: "rose", icon: "info", action: "modal", arg: t.info.modal
      }
    ];
    return pageHead(D.pages.tasks) +
      screenSection(
        '<div class="task-callout task-callout-compact">' +
          '<span class="callout-icon">' + icon("alertTriangle") + "</span>" +
          '<div class="callout-text"><span class="kicker">Update</span><p>' + esc(noteText) + "</p></div>" +
        "</div>" +
        launchGrid({ key: "tasks", tiles: tiles, gridClass: "cols-3" })
      );
  }

  /* =====================================================================
     ADMIN — password gate & unlocked links
     ===================================================================== */
  function renderAdminGate() {
    var g = D.admin.gate;
    var ap = D.admin.page;
    var tags = D.admin.groups.map(function (grp) {
      return "<span>" + icon(grp.icon || "link") + esc(grp.label) + "</span>";
    }).join("");
    return '<div class="gate-screen">' +
      '<section class="gate">' +
        '<div class="container gate-inner">' +
          '<div class="gate-card">' +
            '<span class="gate-eyebrow">' + icon("lock") + " " + esc(g.eyebrow) + "</span>" +
            "<h1>" + esc(g.title) + "</h1>" +
            "<p>" + esc(g.desc) + "</p>" +
            '<form id="gate-form" novalidate autocomplete="off">' +
              '<label for="admin-password">' + esc(g.label) + "</label>" +
              '<div class="password-field">' +
                '<span class="pf-icon">' + icon("lock") + "</span>" +
                '<input id="admin-password" name="password" type="password" inputmode="numeric" placeholder="' + esc(g.placeholder) + '" autocomplete="current-password" aria-describedby="gate-error">' +
                '<button type="button" class="pf-toggle" data-action="toggle-password" aria-label="Show password" aria-pressed="false"><span class="eye-show">' + icon("eye") + '</span><span class="eye-hide">' + icon("eyeOff") + "</span></button>" +
              "</div>" +
              '<p class="gate-error" id="gate-error" role="alert" hidden></p>' +
              '<button type="submit" class="btn btn-gold btn-block"><span>' + esc(g.submit) + "</span>" + icon("arrowRight") + "</button>" +
            "</form>" +
            '<p class="gate-hint">' + icon("info") + "<span>" + esc(g.hint) + "</span></p>" +
          "</div>" +
          '<aside class="gate-side" aria-hidden="true">' +
            '<span class="gate-side-icon">' + icon("shield") + "<i>" + icon("lock") + "</i></span>" +
            '<span class="gate-side-kicker">' + esc(ap.kicker || "Admin area") + "</span>" +
            "<h2>" + esc(ap.title || "Important Links") + "</h2>" +
            "<p>" + esc(ap.desc || "") + "</p>" +
            '<div class="gate-side-tags">' + tags + "</div>" +
          "</aside>" +
        "</div>" +
      "</section>" +
    "</div>";
  }

  function renderAdminPage() {
    var admin = D.admin;
    var tiles = [];
    var cats = admin.groups.map(function (g) {
      g.tiles.forEach(function (t) {
        var copy = {};
        for (var k in t) copy[k] = t[k];
        copy.cat = g.key;
        copy.tone = t.tone || g.tone;
        tiles.push(copy);
      });
      return { key: g.key, label: g.label, tone: g.tone, icon: g.icon };
    });
    return pageHead(Object.assign({}, admin.page, { tone: "violet", icon: "key" })) +
      screenSection(
        '<div class="admin-toolbar admin-toolbar-compact">' +
          '<div class="admin-status">' + icon("shieldCheck") + "<div><strong>Admin unlocked</strong><span>Access is active for this browser tab only.</span></div></div>" +
          '<div class="admin-toolbar-actions">' +
            '<a class="btn btn-outline btn-sm" href="#/home">' + icon("home") + "<span>Dashboard</span></a>" +
            '<button type="button" class="btn btn-dark btn-sm" data-action="admin-lock">' + icon("lock") + "<span>Lock admin</span></button>" +
          "</div>" +
        "</div>" +
        launchGrid({ key: "admin", tiles: tiles, cats: cats, gridClass: "cols-5", noun: "links" })
      );
  }

  function renderNotFound() {
    return '<section class="notfound"><div class="container notfound-inner">' +
      '<span class="kicker">404 · Page not found</span><h1>This page does not exist.</h1>' +
      "<p>The link may have changed. Head back to the dashboard and try again.</p>" +
      '<a class="btn btn-primary" href="#/home">' + icon("home") + "<span>Back to dashboard</span></a>" +
    "</div></section>";
  }

  /* =====================================================================
     MODALS & LIGHTBOX
     ===================================================================== */
  var lastFocusBeforeModal = null;
  var toastTimer = null;

  function motionOK() {
    return !window.matchMedia || !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function modalHead(o) {
    return '<div class="modal-head tone-' + (o.tone || "blue") + '">' +
      '<span class="modal-icon">' + icon(o.icon || "info") + "</span>" +
      '<div class="modal-head-text"><span class="modal-kicker">' + esc(o.kicker || "") + "</span><h2>" + esc(o.title) + "</h2></div>" +
    "</div>";
  }

  function openModal(html, opts) {
    opts = opts || {};
    var root = $("#modal-root");
    lastFocusBeforeModal = document.activeElement;
    root.innerHTML = '<div class="modal-backdrop" data-modal-backdrop>' +
      '<div class="modal ' + (opts.dialogClass || "") + '" role="dialog" aria-modal="true" aria-label="' + esc(opts.label || "Dialog") + '" tabindex="-1">' +
        '<button type="button" class="modal-close" data-action="close-modal" aria-label="Close dialog">' + icon("x") + "</button>" +
        html +
      "</div></div>";
    document.body.classList.add("modal-open");
    var dialog = $(".modal", root);
    var bd = $("[data-modal-backdrop]", root);
    if (bd) bd.classList.add("is-open");
    var focusable = $("button, [href], input, select, textarea", dialog);
    if (focusable) { try { focusable.focus({ preventScroll: true }); } catch (e) { focusable.focus(); } }
    else if (dialog) { try { dialog.focus({ preventScroll: true }); } catch (e) { dialog.focus(); } }
  }

  function closeModal() {
    var root = $("#modal-root");
    if (!root || !root.innerHTML) return;
    root.innerHTML = "";
    document.body.classList.remove("modal-open");
    var target = lastFocusBeforeModal;
    lastFocusBeforeModal = null;
    if (state.route === "admin" && !isAdminUnlocked()) {
      var pass = $("#admin-password");
      if (pass) { pass.focus(); pass.select(); return; }
    }
    if (target && document.body.contains(target)) {
      try { target.focus(); } catch (e) { /* ignore */ }
    }
  }

  function openLightbox(key) {
    var im = D.images[key];
    if (!im) return;
    openModal(
      '<figure class="lightbox-figure"><img src="' + esc(im.src) + '" alt="' + esc(im.alt) + '">' +
      '<figcaption><strong>' + esc(im.title) + "</strong><span>Click outside the image or press Esc to close</span></figcaption></figure>",
      { label: im.title, dialogClass: "modal-lightbox" }
    );
  }

  function openDenied() {
    var d = D.admin.denied;
    openModal(
      '<div class="denied">' +
        '<div class="denied-icon">' + icon("shield") + '<span>' + icon("x") + "</span></div>" +
        '<span class="kicker">Authentication failed</span>' +
        "<h2>" + esc(d.title) + "</h2>" +
        "<p>" + esc(d.desc) + "</p>" +
        '<button type="button" class="btn btn-danger" data-action="denied-retry">' + icon("rotateCcw") + "<span>" + esc(d.retry) + "</span></button>" +
      "</div>",
      { label: d.title, dialogClass: "modal-denied" }
    );
  }

  function openInfoModal(key) {
    if (key === "timing") {
      var t = D.modals.timing;
      var links = t.links.map(function (l) {
        return '<a class="option-link tone-' + l.tone + '" href="' + esc(l.href) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="option-icon">' + icon(l.icon) + "</span>" +
          '<span class="option-text"><strong>' + esc(l.label) + "</strong><em>" + esc(l.desc) + "</em></span>" +
          '<span class="option-arrow">' + icon("arrowUpRight") + "</span></a>";
      }).join("");
      openModal(modalHead(t) + '<p class="modal-lead">' + esc(t.desc) + '</p><div class="option-list">' + links + "</div>", { label: t.title });
      return;
    }

    if (key === "cognia") {
      var c = D.modals.cognia;
      var items = c.items.map(function (it) {
        return '<li class="cognia-item"><span class="cognia-item-icon">' + icon(it.icon) + "</span><div><strong>" + esc(it.label) + "</strong><p>" + esc(it.text) + "</p></div></li>";
      }).join("");
      var points = c.sendPoints.map(function (p) {
        return "<li>" + icon("checkCircle") + "<span>" + p + "</span></li>";
      }).join("");
      var examples = c.examples.map(function (ex) { return "<span>" + esc(ex) + "</span>"; }).join("");
      openModal(
        modalHead(c) +
        '<p class="modal-lead">' + esc(c.intro) + "</p>" +
        '<div class="modal-section"><h3>' + esc(c.itemsTitle) + '</h3><ul class="cognia-list">' + items + "</ul></div>" +
        '<div class="cognia-send"><h3>' + icon("folderUp") + " " + esc(c.sendTitle) + '</h3><ul class="cognia-send-points">' + points + "</ul></div>" +
        '<div class="modal-section"><h3>' + esc(c.examplesTitle) + '</h3><div class="example-chips">' + examples + "</div></div>" +
        '<div class="modal-cta">' + extLinkBtn(c.cta.label, c.cta.href, "btn-primary btn-block", c.cta.icon) + "</div>",
        { label: c.title, dialogClass: "modal-wide" }
      );
      return;
    }

    if (key === "baseline") {
      var b = D.modals.baseline;
      var sections = b.sections.map(function (s) {
        var rows = s.rows.map(function (r) {
          return '<div class="baseline-row"><div class="baseline-row-head"><strong>' + esc(r.label) + '</strong><span class="marks">' + esc(r.marks) + "</span></div><p>" + esc(r.text) + "</p></div>";
        }).join("");
        return '<div class="baseline-section tone-' + s.tone + '"><div class="baseline-section-head"><span class="baseline-flag">' + icon(s.icon || "flag") + "</span><h3>" + esc(s.label) + "</h3></div>" + rows + "</div>";
      }).join("");
      openModal(
        modalHead(b) +
        '<p class="modal-lead">' + esc(b.desc) + "</p>" +
        '<div class="baseline-grid">' + sections + "</div>" +
        '<div class="baseline-note">' + icon("upload") + "<p>" + esc(b.note) + "</p></div>" +
        '<div class="baseline-deadline">' + icon("calendar") + "<strong>" + esc(b.deadline) + "</strong><span>" + esc(b.footerNote) + "</span></div>",
        { label: b.title, dialogClass: "modal-wide" }
      );
      return;
    }

    if (key === "spellingBee") {
      var s2 = D.modals.spellingBee;
      var options = s2.options.map(function (o) {
        if (o.href) {
          return '<a class="option-link tone-amber" href="' + esc(o.href) + '" target="_blank" rel="noopener noreferrer">' +
            '<span class="option-icon">' + icon(o.icon) + "</span>" +
            '<span class="option-text"><strong>' + esc(o.label) + "</strong><em>Open in a new tab</em></span>" +
            '<span class="option-arrow">' + icon("arrowUpRight") + "</span></a>";
        }
        return '<button type="button" class="option-link is-disabled" disabled>' +
          '<span class="option-icon">' + icon(o.icon) + "</span>" +
          '<span class="option-text"><strong>' + esc(o.label) + "</strong><em>Not linked yet</em></span>" +
          '<span class="option-arrow">' + icon("ban") + "</span></button>";
      }).join("");
      openModal(
        modalHead(s2) +
        '<p class="modal-lead">' + esc(s2.desc) + "</p>" +
        '<div class="option-list">' + options + "</div>" +
        '<div class="inline-note inline-note-modal">' + icon("info") + "<p>" + esc(s2.note) + "</p></div>",
        { label: s2.title }
      );
      return;
    }
  }

  function openActivityModal(index) {
    var a = D.coCurriculars.activities[index];
    if (!a) return;
    var actions = "";
    if (a.link && a.link.href) {
      actions += extLinkBtn(a.link.label || "Open link", a.link.href, "btn-primary", a.icon || "link");
    }
    if (a.modal) {
      actions += modalLinkBtn("View Spelling Bee lists", "modal", a.modal, "btn-outline", "list");
    }
    if (!actions) {
      actions = '<button type="button" class="btn btn-outline" data-action="close-modal">' + icon("check") + "<span>Got it</span></button>";
    }
    openModal(
      modalHead({ kicker: "Co-Curricular · " + a.n, title: a.title, tone: a.tone, icon: a.icon }) +
      '<p class="modal-lead">' + esc(a.desc) + "</p>" +
      '<div class="modal-actions">' + actions + "</div>",
      { label: a.title }
    );
  }

  function openWeeklyTaskModal(index) {
    var t = D.weeklyTasks.tasks[index];
    if (!t) return;
    openModal(
      modalHead({ kicker: "Weekly task · " + t.n, title: t.title, tone: t.tone, icon: t.icon }) +
      '<div class="modal-task-body tone-' + t.tone + '">' +
        '<div class="task-when modal-task-when">' + icon("calendar") + esc(t.when) + "</div>" +
        '<ul class="task-points modal-task-points">' + t.points.map(function (p) { return "<li>" + icon("check") + "<span>" + esc(p) + "</span></li>"; }).join("") + "</ul>" +
      "</div>",
      { label: t.title }
    );
  }

  function openLeadersModal(index) {
    var g = D.gradeLeaders.groups[index];
    if (!g) return;
    var rows = g.leaders.map(function (l) {
      var initials = l.name.split(/\s+/).slice(0, 2).map(function (w) { return w.charAt(0); }).join("").toUpperCase();
      return '<li class="leader-row">' +
        '<span class="leader-avatar">' + esc(initials) + "</span>" +
        '<span class="leader-info"><strong>' + esc(l.name) + "</strong><em>" + esc(l.grade) + "</em></span>" +
        (l.note ? '<span class="leader-note">' + esc(l.note) + "</span>" : "") + "</li>";
    }).join("");
    openModal(
      modalHead({ kicker: g.desc, title: g.label, tone: g.tone, icon: g.icon }) +
      '<ul class="leader-list leader-list-modal tone-' + g.tone + '">' + rows + "</ul>",
      { label: g.label }
    );
  }

  /* =====================================================================
     AUDIO PLAYER (Weekly Tasks)
     ===================================================================== */
  function initAudioPlayer() {
    var player = $("[data-audio-player]");
    if (!player) return;
    var panel = player.closest ? (player.closest(".audio-panel") || player.parentNode) : player.parentNode;
    var audio = $("audio", panel) || $("audio");
    if (!audio) return;
    var toggle = $("[data-audio-toggle]", player);
    var seek = $("[data-audio-seek]", player);
    var time = $("[data-audio-time]", player);
    var speed = $("[data-audio-speed]", player);
    var speeds = [1, 1.25, 1.5, 0.75];
    var si = 0;

    function fmt(sec) {
      if (!isFinite(sec) || sec < 0) sec = 0;
      var m = Math.floor(sec / 60);
      var s = Math.floor(sec % 60);
      return m + ":" + (s < 10 ? "0" : "") + s;
    }
    function sync() {
      var dur = isFinite(audio.duration) ? audio.duration : 0;
      if (time) time.textContent = fmt(audio.currentTime) + " / " + fmt(dur);
      var p = dur > 0 ? Math.min(100, (audio.currentTime / dur) * 100) : 0;
      if (seek) { seek.value = String(p); seek.style.setProperty("--progress", p + "%"); }
    }
    function setPlaying(playing) {
      player.classList.toggle("is-playing", playing);
      if (toggle) {
        toggle.innerHTML = icon(playing ? "pause" : "play");
        toggle.setAttribute("aria-label", playing ? "Pause audio" : "Play audio");
      }
    }

    if (toggle) toggle.addEventListener("click", function () {
      if (audio.paused) {
        $$("audio").forEach(function (a) { if (a !== audio) a.pause(); });
        var pr = audio.play();
        if (pr && pr.catch) pr.catch(function () { toast("Audio could not start. Please try again."); });
      } else {
        audio.pause();
      }
    });
    audio.addEventListener("play", function () { setPlaying(true); });
    audio.addEventListener("pause", function () { setPlaying(false); });
    audio.addEventListener("ended", function () { setPlaying(false); audio.currentTime = 0; sync(); });
    ["loadedmetadata", "durationchange", "timeupdate", "seeked"].forEach(function (evt) { audio.addEventListener(evt, sync); });
    if (seek) seek.addEventListener("input", function () {
      if (isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = (Number(seek.value) / 100) * audio.duration;
        sync();
      }
    });
    if (speed) speed.addEventListener("click", function () {
      si = (si + 1) % speeds.length;
      audio.playbackRate = speeds[si];
      speed.textContent = speeds[si] + "×";
    });
    sync();
  }

  /* =====================================================================
     LAYOUT HEIGHT VARIABLES — lets video tutorials fit without scrolling
     ===================================================================== */
  function updateLayoutVars() {
    var header = $("#site-header");
    var footer = $(".site-footer");
    var hh = header ? header.offsetHeight : 74;
    var fh = footer ? footer.offsetHeight : 190;
    var root = document.documentElement;
    root.style.setProperty("--header-h", hh + "px");
    root.style.setProperty("--footer-h", fh + "px");
    root.style.setProperty("--app-h", Math.max(320, window.innerHeight - hh - fh) + "px");
  }

  /* =====================================================================
     TOAST, FULLSCREEN & PASSWORD GATE
     ===================================================================== */
  function toast(msg) {
    var root = $("#toast-root");
    if (!root) return;
    root.innerHTML = '<div class="toast">' + icon("checkCircle") + "<span>" + esc(msg) + "</span></div>";
    var el = $(".toast", root);
    if (el) { void el.offsetWidth; el.classList.add("is-open"); }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      if (el) el.classList.remove("is-open");
      setTimeout(function () { if (el && el.parentNode === root) root.removeChild(el); }, 260);
    }, 2800);
  }

  function updateFullscreenButton() {
    var btn = $("#fullscreen-btn");
    if (!btn) return;
    var active = !!(document.fullscreenElement || document.webkitFullscreenElement);
    btn.innerHTML = icon(active ? "minimize" : "maximize");
    btn.setAttribute("aria-label", active ? "Exit full screen" : "Enter full screen");
    btn.title = active ? "Exit full screen" : "Full screen";
  }

  function toggleFullscreen() {
    var doc = document;
    var active = doc.fullscreenElement || doc.webkitFullscreenElement;
    try {
      if (!active) {
        var req = doc.documentElement.requestFullscreen || doc.documentElement.webkitRequestFullscreen;
        if (req) { var p = req.call(doc.documentElement); if (p && p.catch) p.catch(function () {}); }
      } else {
        var exit = doc.exitFullscreen || doc.webkitExitFullscreen;
        if (exit) { var p2 = exit.call(doc); if (p2 && p2.catch) p2.catch(function () {}); }
      }
    } catch (e) { /* fullscreen not available */ }
  }

  function togglePassword() {
    var input = $("#admin-password");
    if (!input) return;
    var btn = $(".pf-toggle");
    var show = input.type === "password";
    input.type = show ? "text" : "password";
    if (btn) {
      btn.classList.toggle("is-visible", show);
      btn.setAttribute("aria-pressed", show ? "true" : "false");
      btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
    }
    input.focus();
  }

  function handleGateSubmit(e) {
    e.preventDefault();
    var input = $("#admin-password");
    if (!input) return;
    var value = input.value.trim();
    if (value === String(D.admin.password)) {
      storageSet("sessionStorage", D.admin.sessionKey, "1");
      state.route = "admin";
      render();
      toast("Admin unlocked for this session");
      return;
    }
    var err = $("#gate-error");
    if (err) { err.textContent = "Incorrect password. Please try again."; err.hidden = false; }
    var card = $(".gate-card");
    if (card) { card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake"); }
    input.select();
    openDenied();
  }

  /* =====================================================================
     ROUTER & RENDERING
     ===================================================================== */
  function pageTitle(route) {
    if (route === "home") return null;
    if (route === "exam-creator-tutorials") route = "videos";
    if (route === "admin") return isAdminUnlocked() ? D.admin.page.title : D.admin.gate.title;
    return D.pages[route] ? D.pages[route].title : "Page not found";
  }

  function render() {
    var app = $("#app");
    if (!app) return;
    closeMenus();
    if ($("#modal-root") && $("#modal-root").innerHTML) closeModal();

    var route = state.route;
    var html;
    switch (route) {
      case "home": html = renderHome(); break;
      case "resources": html = renderResources(); break;
      case "exam": html = renderExam(); break;
      case "more": html = renderMore(); break;
      case "gdrive": html = renderGDrive(); break;
      case "weekly-tasks": html = renderWeeklyTasks(); break;
      case "grade-leaders": html = renderGradeLeaders(); break;
      case "co-curriculars": html = renderCoCurriculars(); break;
      case "videos": html = renderVideos(); break;
      case "timetable": html = renderTimetable(); break;
      case "suggestion": html = renderSuggestion(); break;
      case "pd-attendance": html = renderPdAttendance(); break;
      case "tasks": html = renderTasks(); break;
      case "admin": html = isAdminUnlocked() ? renderAdminPage() : renderAdminGate(); break;
      default: html = renderNotFound();
    }
    app.innerHTML = html;
    renderNav();

    var title = pageTitle(route);
    document.title = title ? title + " · " + D.site.name : D.site.name + " — " + D.site.tagline;
    window.scrollTo(0, 0);

    if (route === "home") {
      applyHomeFilter();
    } else if (route === "resources") {
      applyLaunchFilter("resources");
    } else if (route === "gdrive") {
      applyLaunchFilter("gdrive");
    } else if (route === "weekly-tasks") {
      initAudioPlayer();
    } else if (route === "admin") {
      if (isAdminUnlocked()) {
        applyLaunchFilter("admin");
      } else {
        var pass = $("#admin-password");
        if (pass) { try { pass.focus({ preventScroll: true }); } catch (e) { /* older browsers */ } }
      }
    }
    updateLayoutVars();
  }

  function onRouteChange() {
    var h = window.location.hash || "";
    if (h && h.indexOf("#/") !== 0) return; /* ignore #main skip-link and other plain anchors */
    state.route = resolveRoute();
    render();
  }

  /* =====================================================================
     GLOBAL EVENTS
     ===================================================================== */
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;

    /* close menus when clicking outside them */
    if (!t.closest(".nav-more")) {
      var wrap = $(".nav-more");
      if (wrap && wrap.classList.contains("open")) { wrap.classList.remove("open"); var mb = $("#more-btn"); if (mb) mb.setAttribute("aria-expanded", "false"); }
    }
    if (!t.closest("#mobile-menu") && !t.closest("#menu-btn")) {
      var mm = $("#mobile-menu");
      if (mm && mm.classList.contains("open")) { mm.classList.remove("open"); var mbtn = $("#menu-btn"); if (mbtn) mbtn.setAttribute("aria-expanded", "false"); }
    }

    /* click on the dark backdrop closes the dialog */
    if (t.matches("[data-modal-backdrop]")) { closeModal(); return; }

    /* internal links: close menus; if already on that page, scroll to top */
    var link = t.closest('a[href^="#/"]');
    if (link) {
      closeMenus();
      var target = link.getAttribute("href").slice(2).split("?")[0].replace(/\/+$/, "") || "home";
      if (target === state.route) window.scrollTo({ top: 0, behavior: motionOK() ? "smooth" : "auto" });
    }

    var launchChip = t.closest("[data-launch-chip]");
    if (launchChip) {
      var lscope = launchChip.closest("[data-launch-scope]");
      if (lscope) {
        var lkey = lscope.getAttribute("data-launch-scope");
        state.launchCats[lkey] = launchChip.getAttribute("data-launch-chip");
        applyLaunchFilter(lkey);
      }
      return;
    }

    var chip = t.closest("[data-filter-cat]");
    if (chip) { state.filter.cat = chip.getAttribute("data-filter-cat"); applyHomeFilter(); return; }

    var tag = t.closest("[data-search-tag]");
    if (tag) {
      setSearch(tag.getAttribute("data-search-tag"), "all");
      var explore = $("#explore");
      if (explore) explore.scrollIntoView({ behavior: motionOK() ? "smooth" : "auto", block: "start" });
      return;
    }

    var tut = t.closest("[data-video]");
    if (tut) { selectVideo(Number(tut.getAttribute("data-video"))); return; }

    var scrollBtn = t.closest("[data-scroll-to]");
    if (scrollBtn) {
      var sec = document.getElementById(scrollBtn.getAttribute("data-scroll-to"));
      if (sec) sec.scrollIntoView({ behavior: motionOK() ? "smooth" : "auto", block: "start" });
      return;
    }

    var act = t.closest("[data-action]");
    if (!act) return;
    var action = act.getAttribute("data-action");
    var arg = act.getAttribute("data-arg") || "";

    if (action === "modal") { closeMenus(); openInfoModal(arg); }
    else if (action === "activity") { closeMenus(); openActivityModal(Number(arg)); }
    else if (action === "weekly-task") { closeMenus(); openWeeklyTaskModal(Number(arg)); }
    else if (action === "leaders-group") { closeMenus(); openLeadersModal(Number(arg)); }
    else if (action === "lightbox") { openLightbox(arg); }
    else if (action === "close-modal") { closeModal(); }
    else if (action === "denied-retry") {
      closeModal();
      var pass = $("#admin-password");
      if (pass) { pass.focus(); pass.select(); }
    }
    else if (action === "toggle-password") { togglePassword(); }
    else if (action === "admin-lock") {
      try { window.sessionStorage.removeItem(D.admin.sessionKey); } catch (err) { /* ignore */ }
      render();
      toast("Admin locked");
    }
    else if (action === "clear-filters") {
      setSearch("", "all");
      var input = $("#home-search");
      if (input && act.classList.contains("btn")) input.focus();
    }
  });

  document.addEventListener("input", function (e) {
    if (e.target && e.target.id === "home-search") {
      state.filter.query = e.target.value;
      applyHomeFilter();
    }
  });

  document.addEventListener("submit", function (e) {
    if (e.target && e.target.id === "gate-form") handleGateSubmit(e);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      var root = $("#modal-root");
      if (root && root.innerHTML) { closeModal(); e.preventDefault(); return; }
      if ($(".nav-more.open") || $("#mobile-menu.open")) closeMenus();
      return;
    }
    if (e.key === "Tab") {
      var mr = $("#modal-root");
      if (!mr || !mr.innerHTML) return;
      var f = $$('a[href], button:not([disabled]), input:not([disabled]), select, textarea, iframe, [tabindex]:not([tabindex="-1"])', mr).filter(function (el) {
        return el.offsetWidth > 0 || el.offsetHeight > 0 || el === document.activeElement;
      });
      if (!f.length) return;
      var first = f[0];
      var last = f[f.length - 1];
      if (!mr.contains(document.activeElement)) { e.preventDefault(); first.focus(); return; }
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* =====================================================================
     INIT
     ===================================================================== */
  function init() {
    state.route = resolveRoute();
    updateVisitCounter();
    updateFullscreenButton();

    var moreBtn = $("#more-btn");
    if (moreBtn) moreBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var wrap = this.closest(".nav-more");
      var willOpen = !wrap.classList.contains("open");
      closeMenus();
      if (willOpen) { wrap.classList.add("open"); this.setAttribute("aria-expanded", "true"); }
    });

    var menuBtn = $("#menu-btn");
    if (menuBtn) menuBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var mm = $("#mobile-menu");
      var willOpen = !mm.classList.contains("open");
      closeMenus();
      if (willOpen) { mm.classList.add("open"); this.setAttribute("aria-expanded", "true"); }
    });

    var fsBtn = $("#fullscreen-btn");
    if (fsBtn) fsBtn.addEventListener("click", toggleFullscreen);

    window.addEventListener("hashchange", onRouteChange);
    window.addEventListener("resize", updateLayoutVars);
    window.addEventListener("load", updateLayoutVars);
    document.addEventListener("fullscreenchange", updateFullscreenButton);
    document.addEventListener("webkitfullscreenchange", updateFullscreenButton);

    updateLayoutVars();
    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
