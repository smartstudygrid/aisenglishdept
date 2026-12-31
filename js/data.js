/* =====================================================================
   AIS English Department Dashboard — CONTENT (core)
   ---------------------------------------------------------------------
   Everything shown on the dashboard lives in the js/data*.js files:
     js/data.js        site info, navigation, home, resources, G Drive
     js/data-pages.js  weekly tasks, grade leaders, co-curriculars, videos,
                       pop-ups, time table, attendance, tasks, admin

   HOW TO UPDATE
   • Change a title, description, icon, colour or link below and refresh.
   • Add a tile by copying an existing { ... } entry in the list.
   • Tile target (use ONE of these):
       href: "https://…"            opens an external site in a new tab
       route: "resources"           opens a page inside this dashboard
       action: "modal", arg: "…"    opens a pop-up (see modals)
       disabled: true               shown as "Not linked yet"
   • tone: blue | rose | teal | amber | violet | emerald | indigo | slate
   • icon: any name from the ICONS map in js/app.js
   ===================================================================== */
window.AIS_DATA = {

  /* ---------------------------------------------------------------
     SITE
     --------------------------------------------------------------- */
  site: {
    name: "AIS English",
    tagline: "Department Dashboard",
    school: "Al-Rowad International Schools",
    section: "English Department · Boys Section",
    year: "2026–2027",
    designer: "Amanullah Khan",
    description:
      "Planning, assessment, teaching tools and department resources — everything the English Department needs, in one place.",
    visitKey: "ais_dashboard_visits"
  },

  /* ---------------------------------------------------------------
     NAVIGATION
     --------------------------------------------------------------- */
  nav: {
    primary: [
      { label: "Home", route: "home", icon: "home", tone: "blue" },
      { label: "Resources", route: "resources", icon: "grid", tone: "teal" },
      { label: "Exam", route: "exam", icon: "graduation", tone: "rose" },
      { label: "Tasks", route: "tasks", icon: "checkSquare", tone: "violet" },
      { label: "G Drive", route: "gdrive", icon: "folder", tone: "amber" },
      { label: "Weekly Tasks", route: "weekly-tasks", icon: "listChecks", tone: "indigo" },
      { label: "Grade Leaders", route: "grade-leaders", icon: "users", tone: "emerald" }
    ],
    more: [
      { label: "Co-Curriculars", route: "co-curriculars", icon: "star" },
      { label: "Videos", route: "videos", icon: "playCircle" },
      { label: "Time Table", route: "timetable", icon: "calendarClock" },
      { label: "PD Attendance", route: "pd-attendance", icon: "qrCode" },
      { label: "Suggestion Form", route: "suggestion", icon: "messageSquare" },
      { divider: true },
      { label: "Admin Area", route: "admin", icon: "lock" }
    ]
  },

  /* ---------------------------------------------------------------
     HOME
     Tiles are shown as a compact "launchpad" of buttons so the whole
     Home screen fits on one desktop screen. `desc` becomes the hover
     tooltip and is still searchable. Categories decide the order and
     colour of the buttons.
     --------------------------------------------------------------- */
  home: {
    hero: {
      eyebrow: "Al-Rowad International Schools · English Department",
      title: "AIS English",
      titleAccent: "Dashboard",
      description: "Every tool, exam resource and department link — one click away.",
      searchPlaceholder: "Search links, tools and pages…"
    },
    categories: [
      { key: "planning",   label: "Planning",       tone: "blue",  icon: "compass" },
      { key: "assessment", label: "Assessment",     tone: "rose",  icon: "clipboard" },
      { key: "teaching",   label: "Teaching",       tone: "teal",  icon: "bookOpen" },
      { key: "department", label: "Department",     tone: "amber", icon: "users" },
      { key: "admin",      label: "Administration", tone: "slate", icon: "lock" }
    ],
    tiles: [
      /* ------------------------- PLANNING ------------------------- */
      {
        title: "Cover Plan", cat: "planning", tone: "blue", icon: "layout",
        desc: "Design a complete weekly cover plan in minutes.",
        href: "https://cover-plan-creator-v2.smartstudygrid.workers.dev/",
        keywords: "cover plan creator substitute weekly"
      },
      {
        title: "Curriculum Plan", cat: "planning", tone: "blue", icon: "map",
        desc: "Year-long curriculum map and pacing guide.",
        href: "https://docs.google.com/spreadsheets/d/1wBxo62j6oyVnnmT2cmVhz0vQRnkkq0u-oVtdF6P_cbA/edit?usp=sharing",
        keywords: "curriculum map google sheets yearly"
      },
      {
        title: "Academic Calendar", cat: "planning", tone: "blue", icon: "calendar",
        desc: "Key dates, exams and school-wide events.",
        href: "https://smartstudygrid.github.io/ais-calendar",
        keywords: "calendar dates schedule events"
      },
      {
        title: "Dept. Handbook", cat: "planning", tone: "blue", icon: "book",
        desc: "Policies, procedures and department expectations.",
        href: "https://smartstudygrid.github.io/engdepthandbook/",
        keywords: "handbook policy guide department"
      },
      {
        title: "Complete Material Covered", cat: "planning", tone: "blue", icon: "checkSquare",
        desc: "Track what has been taught across all grades.",
        href: "https://smartstudygrid.github.io/ais-material-covered/",
        keywords: "material covered tracker coverage"
      },
      {
        title: "Upload Projects", cat: "planning", tone: "blue", icon: "folderUp",
        desc: "Shared Drive folder for project submissions.",
        href: "https://drive.google.com/drive/folders/1NnYzOyt3Dp-gmqAtVAqo-jeYgzc8cmnc?usp=drive_link",
        keywords: "projects upload drive folder"
      },
      {
        title: "Curriculum (View)", cat: "planning", tone: "blue", icon: "layers",
        desc: "View the 2026–2027 English curriculum.",
        href: "https://linktr.ee/rowad.curriculum2627",
        keywords: "curriculum view linktree 2026 2027"
      },

      /* ------------------------ ASSESSMENT ------------------------ */
      {
        title: "Exam", cat: "assessment", tone: "rose", icon: "graduation",
        desc: "Every exam tool, paper and mark resource in one place.",
        route: "exam", keywords: "exam pre myais marks assessment tools papers"
      },
      {
        title: "Bubble Sheet (Exam)", cat: "assessment", tone: "rose", icon: "scan",
        desc: "ZipGrade bubble sheet for exam scanning.",
        href: "https://www.zipgrade.com/sharing/ilEqEU8k/",
        keywords: "bubble sheet zipgrade exam scan answer sheet omr"
      },
      {
        title: "Attendance", cat: "assessment", tone: "rose", icon: "userCheck",
        desc: "Attendance for English department meetings.",
        href: "https://smartstudygrid.github.io/attendance-for-meeting-eng-boys/",
        keywords: "attendance meeting english boys"
      },
      {
        title: "Upload Writing Samples", cat: "assessment", tone: "rose", icon: "upload",
        desc: "Upload student writing samples for exam moderation.",
        href: "https://smartstudygrid.github.io/exam-writing-samples-with-moderation/",
        keywords: "writing samples upload moderation exam essay submit"
      },

      /* ------------------------- TEACHING ------------------------- */
      {
        title: "Google Drive", cat: "teaching", tone: "teal", icon: "folder",
        desc: "Grade-level folders for resources and materials.",
        route: "gdrive", keywords: "g drive google drive folders grades resources"
      },
      {
        title: "Resources", cat: "teaching", tone: "teal", icon: "grid",
        desc: "All teaching tools, apps and downloads.",
        route: "resources", keywords: "resources tools apps links downloads"
      },
      {
        title: "Weekly Tasks", cat: "teaching", tone: "teal", icon: "listChecks",
        desc: "Weekly responsibilities, deadlines and audio note.",
        route: "weekly-tasks", keywords: "weekly tasks responsibilities checklist"
      },
      {
        title: "Grade Leaders", cat: "teaching", tone: "teal", icon: "users",
        desc: "English grade leaders by school section.",
        route: "grade-leaders", keywords: "grade leaders coordinators assigned"
      },
      {
        title: "Videos", cat: "teaching", tone: "teal", icon: "playCircle",
        desc: "All dashboard and Exam Creator walkthroughs in one video library.",
        route: "videos", keywords: "videos tutorials watch study sync gemini import marks exam creator"
      },
      {
        title: "Lesson Timing", cat: "teaching", tone: "teal", icon: "timer",
        desc: "Online and in-person daily lesson timings.",
        action: "modal", arg: "timing", keywords: "lesson timing online in person timetable"
      },

      /* ------------------------ DEPARTMENT ------------------------ */
      {
        title: "Co-Curriculars", cat: "department", tone: "amber", icon: "star",
        desc: "Seven English activities beyond the classroom.",
        route: "co-curriculars", keywords: "co curricular activities clubs english club spelling bee debates"
      },
      {
        title: "School Wide Co-Curriculars", cat: "department", tone: "amber", icon: "globe",
        desc: "School-wide activity programmes and clubs.",
        href: "https://ais-activities.web.app/programs",
        keywords: "school wide co curricular activities programs programmes clubs events"
      },
      {
        title: "Cognia Data Submission", cat: "department", tone: "amber", icon: "shieldCheck",
        desc: "Shared Drive folder for Cognia Standard 30 evidence.",
        href: "https://drive.google.com/drive/folders/1QASWBRaviGgXkI10LMqE2-nIoD57J0_H?usp=sharing",
        keywords: "cognia data submission evidence drive standard 30"
      },
      {
        title: "Data Evidence for Cognia", cat: "department", tone: "amber", icon: "info",
        desc: "What to collect, how to label it and where to send it.",
        action: "modal", arg: "cognia", keywords: "cognia data evidence checklist balanced assessment"
      },

      /* ----------------------- ADMINISTRATION --------------------- */
      {
        title: "Admin", cat: "admin", tone: "slate", icon: "lock",
        desc: "Password-protected department links and tools.",
        route: "admin", keywords: "admin important links password private"
      },
      {
        title: "More", cat: "admin", tone: "slate", icon: "menu",
        desc: "All extra pages and tools in one place.",
        route: "more", keywords: "more extra pages menu co-curriculars timetable attendance suggestion admin"
      }
    ]
  },

  /* ---------------------------------------------------------------
     MORE — secondary pages, reached from the Home "More" button
     --------------------------------------------------------------- */
  more: {
    tiles: [
      {
        title: "Co-Curriculars", tone: "amber", icon: "star",
        desc: "Seven English activities beyond the classroom.",
        route: "co-curriculars", keywords: "co curricular activities clubs spelling bee debates"
      },
      {
        title: "Videos", tone: "violet", icon: "playCircle",
        desc: "All dashboard and Exam Creator walkthroughs in one video library.",
        route: "videos", keywords: "videos tutorials watch study sync gemini import marks exam creator"
      },
      {
        title: "Time Table", tone: "indigo", icon: "calendarClock",
        desc: "Live AIS timetable on EduPage.",
        route: "timetable", keywords: "time table timetable schedule edupage"
      },
      {
        title: "PD Attendance", tone: "teal", icon: "qrCode",
        desc: "Scan the QR code to sign in to Professional Development.",
        route: "pd-attendance", keywords: "pd attendance professional development qr sign in"
      },
      {
        title: "Suggestion Form", tone: "rose", icon: "messageSquare",
        desc: "Share an idea or suggest an improvement.",
        route: "suggestion", keywords: "suggestion form feedback idea"
      },
      {
        title: "Admin Area", tone: "slate", icon: "lock",
        desc: "Password-protected department links and tools.",
        route: "admin", keywords: "admin important links password private"
      }
    ]
  },

  /* ---------------------------------------------------------------
     RESOURCES
     --------------------------------------------------------------- */
  resources: {
    kicker: "Teaching toolkit",
    title: "Resources",
    desc: "Every tool, tutorial and download the English Department uses — organised into one tidy library.",
    categories: [
      { key: "exams",    label: "Exams & Vocabulary", tone: "blue",  icon: "filePlus" },
      { key: "teaching", label: "Planning & Classroom", tone: "teal",  icon: "bookOpen" },
      { key: "grades",   label: "Grades & Schoology", tone: "amber", icon: "graduation" }
    ],
    tiles: [
      /* ---- exams & vocabulary ---- */
      {
        title: "Exam Creator", cat: "exams", tone: "blue", icon: "filePlus",
        desc: "Create exams with AI, import questions and export print-ready PDFs.",
        href: "https://ais-exam-creator-firebase.smartstudygrid.workers.dev/"
      },
      {
        title: "Sadlier Connect", cat: "exams", tone: "blue", icon: "bookOpen",
        desc: "Vocabulary Workshop resources and online practice.",
        href: "https://www.sadlierconnect.com/anonymous/resources?prevPath=%2Fanonymous%2Fproduct%2Fvw%3FproductId%3D4%26programId%3D240%26subjectId%3D1%26gradeId%3D9%26programSeriesId%3D1%26hash%3DdW5kZWZpbmVk&hash=dW5kZWZpbmVk"
      },
      {
        title: "Create AI Vocab App", cat: "exams", tone: "blue", icon: "sparkles",
        desc: "Step-by-step guide to building a vocabulary app with AI.",
        href: "https://docs.google.com/document/d/1GIzmpyGbJtkipXGZGEbhg-0biMH0WHkkrjgFdww5pK4/edit?usp=sharing"
      },
      {
        title: "Model Vocab App", cat: "exams", tone: "blue", icon: "appWindow",
        desc: "Live example of a vocabulary app built with AI.",
        href: "https://level-d-unit-1.smartstudygrid.workers.dev/"
      },

      /* ---- planning & classroom ---- */
      {
        title: "Video Library", cat: "teaching", tone: "teal", icon: "playCircle",
        desc: "All dashboard and Exam Creator walkthroughs in one video library.",
        route: "videos"
      },
      {
        title: "Intervention Plan", cat: "teaching", tone: "teal", icon: "lifeBuoy",
        desc: "Student intervention plan template and tracker.",
        href: "https://smartstudygrid.github.io/student-intervention-plan/"
      },
      {
        title: "Baseline Test", cat: "teaching", tone: "teal", icon: "clipboard",
        desc: "Baseline test for Grades 4–12 in the US and UK sections.",
        href: "https://baselinetest2026.oneapp.dev/"
      },
      {
        title: "Spelling Bee", cat: "teaching", tone: "teal", icon: "award",
        desc: "Program information and registration for the AIS Spelling Bee.",
        href: "https://smartstudygrid.github.io/ais-spelling-bee-2026-program-info-and-registration/"
      },
      {
        title: "Students List", cat: "teaching", tone: "teal", icon: "users",
        desc: "Student rosters for English classes.",
        href: "https://picturevocab.github.io/ais-students-list/"
      },
      {
        title: "Writing Samples", cat: "teaching", tone: "teal", icon: "penLine",
        desc: "Shared Drive folder of student writing samples.",
        href: "https://drive.google.com/drive/folders/17doglQhJoERjZ_iIjL-2z22Wwb97mH0c?usp=drive_link"
      },
      {
        title: "Time Table Website", cat: "teaching", tone: "teal", icon: "calendarClock",
        desc: "School timetable on EduPage.",
        href: "https://arrowad.edupage.org/timetable/"
      },

      /* ---- grades & schoology ---- */
      {
        title: "MYAIS Grades Status", cat: "grades", tone: "amber", icon: "chart",
        desc: "Check the status of grades in MYAIS.",
        href: "https://qtr1marksupload.netlify.app/"
      },
      {
        title: "Import Quiz to Schoology — Method 1", cat: "grades", tone: "amber", icon: "download",
        desc: "MEGA download: import a quiz into Schoology.",
        href: "https://mega.nz/file/zigyQBKa#d0A47qDefHLy6uwEyVw-ffZzfGsgeI6dDf3UV5MYIZU", badge: "MEGA"
      },
      {
        title: "Import Quiz to Schoology — Method 2 (Recommended)", cat: "grades", tone: "amber", icon: "download",
        desc: "Recommended MEGA download for importing quizzes.",
        href: "https://mega.nz/file/zzQhAAzI#o-7j5BifIIXFE1hAk16IeIFc9mTCAE-GAJpFmBgolEU", badge: "MEGA"
      },
      {
        title: "(G9–12) Bonus Questions: Quiz to Schoology — Method 3", cat: "grades", tone: "amber", icon: "download",
        desc: "MEGA download for the bonus questions quiz import.",
        href: "https://mega.nz/file/33wyySQA#Bnl3-D4wUmTB0wJX-ZSUsumDxOOFdg8viUXhKUJDrUs", badge: "MEGA"
      },
      {
        title: "Quiz to Schoology SCORM (Method 3 Link)", cat: "grades", tone: "amber", icon: "link",
        desc: "Open the SCORM quiz link directly in the browser.",
        href: "https://smartstudygrid.github.io/scorm-quiz/", badge: "Open"
      }
    ]
  },

  /* ---------------------------------------------------------------
     GOOGLE DRIVE
     --------------------------------------------------------------- */
  gdrive: {
    kicker: "Shared folders",
    title: "G Drive",
    desc: "Grade-level Google Drive folders for the English Department. Choose a grade to open its folder in a new tab.",
    groups: [
      {
        key: "g4-6", label: "Grades 4–6", tone: "blue", icon: "folder",
        desc: "Lower Grades · Middle School",
        folders: [
          { label: "Grade 4", href: "https://drive.google.com/drive/folders/1QQ0FO3KbXDCIYmfuqMP03TOnsveeSJKZ?usp=sharing" },
          { label: "Grade 5", href: "https://drive.google.com/drive/folders/1e9H4jV5yKcXqir2cAc7YjBaM7WczrVD6?usp=drive_link" },
          { label: "Grade 6", href: "https://drive.google.com/drive/folders/1-LqhQpqqUdVPvzkB7rzE3w8oQ6z4Gksv?usp=drive_link" }
        ]
      },
      {
        key: "sat", label: "SAT Stream · Grades 7–12", tone: "violet", icon: "graduation",
        desc: "American Diploma · SAT Section",
        folders: [
          { label: "Grade 7", href: "https://drive.google.com/drive/folders/1IzvW2spfdiNwImvETabEtOMenh1meKS5?usp=drive_link" },
          { label: "Grade 8", href: "https://drive.google.com/drive/folders/1u-RU7hAt8VjBdjWv4PmdixpOifredf63?usp=drive_link" },
          { label: "Grade 9 SAT", href: "https://drive.google.com/drive/folders/1h9lnY7FKzoW3XiuHEuIb5lBKP_xrwTHh?usp=drive_link" },
          { label: "Grade 10 SAT", href: "https://drive.google.com/drive/folders/18dKMbwpb7ggjpS9ziPYQs7PUS2jrMSZS?usp=drive_link" },
          { label: "Grade 11 SAT", href: "https://drive.google.com/drive/folders/18XMgKNl5LIJWDTvcmi9wgUe5D0LdKUTI?usp=drive_link" },
          { label: "Grade 12 SAT", href: "https://drive.google.com/drive/folders/15o9AnwI_W0GksViJdqVs4kBaL3596AF3?usp=drive_link" }
        ]
      },
      {
        key: "igcse", label: "IGCSE Stream · Grades 9–12", tone: "emerald", icon: "bookOpen",
        desc: "British Diploma · IGCSE & AS/A2",
        folders: [
          { label: "Grade 9 IG", href: "https://drive.google.com/drive/folders/1zgbML_15hBMGlLNKmY987ck7xwo5isR8?usp=drive_link" },
          { label: "Grade 10 IG", href: "https://drive.google.com/drive/folders/18IsoG2nIQYk30PRX7z4kiHodjI0lhYqg?usp=drive_link" },
          { label: "Grade 11 IG", href: "https://drive.google.com/drive/folders/1OnbopUjV6e_NIbGUF4fxoco13o8GaQje?usp=drive_link" },
          { label: "Grade 12 IG", href: "https://drive.google.com/drive/folders/1EGBzmuJpI5pFeiMFtK6cILnTaPTKNGim?usp=drive_link" }
        ]
      }
    ]
  }
};
