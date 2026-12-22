/* =====================================================================
   AIS English Department Dashboard — CONTENT (pages & pop-ups)
   Loaded after js/data.js. Edit freely and refresh the page.
   ===================================================================== */
Object.assign(window.AIS_DATA, {

  /* ---------------------------------------------------------------
     PAGE HEADERS
     --------------------------------------------------------------- */
  pages: {
    resources: {
      kicker: "Teaching toolkit", title: "Resources", tone: "blue", icon: "grid",
      desc: "Every tool, app and download the English Department uses — organised into one tidy library."
    },
    exam: {
      kicker: "Assessment", title: "Exam", tone: "rose", icon: "graduation",
      desc: "Every exam tool, paper and mark resource in one place."
    },
    more: {
      kicker: "Shortcuts", title: "More", tone: "slate", icon: "menu",
      desc: "Every extra page and tool in one place — co-curriculars, videos, timetable, attendance, feedback and admin."
    },
    gdrive: {
      kicker: "Shared folders", title: "G Drive", tone: "emerald", icon: "folder",
      desc: "Grade-level Google Drive folders for the English Department. Choose a grade to open its folder in a new tab."
    },
    "weekly-tasks": {
      kicker: "Weekly rhythm", title: "Weekly Tasks", tone: "blue", icon: "listChecks",
      desc: "Four simple routines that keep planning, grading and materials on track — every single week."
    },
    "grade-leaders": {
      kicker: "Department", title: "Grade Leaders", tone: "violet", icon: "users",
      desc: "The English grade leaders supporting teachers across the lower, middle and high school."
    },
    "co-curriculars": {
      kicker: "Beyond the classroom", title: "Co-Curriculars", tone: "amber", icon: "star",
      desc: "Seven student activities that build confident speakers, writers, thinkers and leaders."
    },
    videos: {
      kicker: "Video library", title: "Videos", tone: "violet", icon: "playCircle",
      desc: "Every dashboard and Exam Creator walkthrough in one place — choose a video on the left and it plays right here."
    },
    timetable: {
      kicker: "School schedule", title: "Time Table", tone: "indigo", icon: "calendarClock",
      desc: "The live AIS timetable on EduPage — always check here for the latest schedule."
    },
    suggestion: {
      kicker: "Have your say", title: "Suggestion Form", tone: "rose", icon: "messageSquare",
      desc: "Share an idea, flag an issue or suggest an improvement for the English Department."
    },
    "pd-attendance": {
      kicker: "Professional development", title: "PD Attendance", tone: "teal", icon: "qrCode",
      desc: "Professional Development Program · Summer 2026. Scan the QR code to sign in."
    },
    tasks: {
      kicker: "Planning tool", title: "Tasks", tone: "blue", icon: "listChecks",
      desc: "Your live AIS Calendar Task Tracker. See what is due, what is next and what needs attention."
    }
  },

  /* ---------------------------------------------------------------
     EXAM
     --------------------------------------------------------------- */
  exam: {
    links: [
      {
        label: "Pre-Myais-Marks", tone: "rose", icon: "chart",
        desc: "Open the Pre-Myais-Marks page in a new tab.",
        href: "https://smartstudygrid.github.io/Pre-myais-marks/"
      },
      {
        label: "Semester 1 Final Exam", tone: "rose", icon: "fileText",
        desc: "Final exam papers and resources for Semester 1.",
        href: "https://smartstudygrid.github.io/Semester1-Final-Exam-2026/"
      },
      {
        label: "Mid Term Schedule", tone: "rose", icon: "clock",
        desc: "Mid-term exam timetable by grade.",
        href: "https://smartstudygrid.github.io/mid-term-2026/#g489us"
      },
      {
        label: "Exam Creator", tone: "rose", icon: "filePlus",
        desc: "Build printable, professional exams quickly.",
        href: "https://ais-exam-creator-firebase.smartstudygrid.workers.dev/"
      },
      {
        label: "Bubble Sheet (Exam)", tone: "rose", icon: "scan",
        desc: "ZipGrade bubble sheet for exam scanning.",
        href: "https://www.zipgrade.com/sharing/ilEqEU8k/"
      },
      {
        label: "Baseline Test", tone: "rose", icon: "clipboard",
        desc: "Baseline tests for Grades 4–12 (US & UK sections).",
        href: "https://baselinetest2026.oneapp.dev/"
      },
      {
        label: "Exam Creator Tutorials", tone: "rose", icon: "playCircle",
        desc: "Six short walkthrough videos for the Exam Creator.",
        route: "exam-creator-tutorials"
      }
    ]
  },

  /* ---------------------------------------------------------------
     WEEKLY TASKS
     --------------------------------------------------------------- */
  weeklyTasks: {
    audio: { src: "assets/audio/weekly-tasks.mp3", title: "Weekly Tasks", subtitle: "Listen to the weekly checklist" },
    poster: { src: "assets/img/weekly-tasks-poster.jpg", alt: "Weekly responsibilities poster for the English Department", key: "weekly" },
    tasks: [
      {
        n: "01", title: "Submit Weekly Plans", when: "Every Monday", tone: "blue", icon: "calendarCheck",
        points: [
          "Include assignments, quizzes, homework and textbooks.",
          "Specify materials and stationery needed."
        ]
      },
      {
        n: "02", title: "Update Schoology Grading Columns", when: "Every Sunday", tone: "violet", icon: "columns",
        points: [
          "Add Classwork (CW) and Homework (HW) columns.",
          "Use the format: CW-Week-X (5) / HW-Week-X (3)."
        ]
      },
      {
        n: "03", title: "Upload Teaching Materials", when: "Google Drive Upload", tone: "teal", icon: "folderUp",
        points: [
          "Upload resources to the designated Google Drive folders.",
          "Follow the schedule or turn rotation."
        ]
      },
      {
        n: "04", title: "Upload Teaching Material to Schoology", when: "Every Week", tone: "amber", icon: "upload",
        points: [
          "Upload teaching material to Weekly Folders on Schoology.",
          "Create assignments, practice quizzes, videos and links."
        ]
      }
    ],
    footer: "Have a productive week!"
  },

  /* ---------------------------------------------------------------
     GRADE LEADERS
     --------------------------------------------------------------- */
  gradeLeaders: {
    poster: { src: "assets/img/grade-leaders-poster.jpg", alt: "Assigned grade-level leaders poster", key: "leaders" },
    banner: "Boys Section · English Department",
    groups: [
      {
        label: "Lower Grades / Middle School", tone: "blue", icon: "school", desc: "Grades 4–8",
        leaders: [
          { grade: "Grade 4", name: "Mahmoud Nagah Gadou" },
          { grade: "Grade 5", name: "Mohamed Hussein Jama" },
          { grade: "Grade 6", name: "Shakeeb Saad" },
          { grade: "Grade 7", name: "Ahmed Ali Abdurrahman" },
          { grade: "Grade 8", name: "Saeed Rehmat" }
        ]
      },
      {
        label: "High School · SAT Stream", tone: "violet", icon: "graduation", desc: "Grades 9–12 SAT",
        leaders: [
          { grade: "Grade 9 SAT", name: "Mohammad Hamdi Qargaz" },
          { grade: "Grade 10 SAT", name: "Mohamed Sobhy" },
          { grade: "Grade 11 SAT", name: "Kamel Sadek Elolimy" },
          { grade: "Grade 12 SAT", name: "Ahmed Abubkr Alseddeek" }
        ]
      },
      {
        label: "High School · IGCSE / AS Stream", tone: "emerald", icon: "bookOpen", desc: "Grades 9–12 IG / AS / A2",
        leaders: [
          { grade: "Grade 9 IG", name: "Manzoor Ahmed", note: "ESL" },
          { grade: "Grade 9 IG", name: "Abul Hassan", note: "EFL" },
          { grade: "Grade 10 IG", name: "Amanullah Khan" },
          { grade: "Grade 11 AS", name: "Abul Hassan" },
          { grade: "Grade 12 A2", name: "Sayed Siraj" }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------
     CO-CURRICULARS
     --------------------------------------------------------------- */
  coCurriculars: {
    activities: [
      {
        n: "01", title: "English Club", tone: "blue", icon: "messageCircle",
        desc: "A lively, informal space where students gather to practice conversational skills, celebrate literature, and collaborate on creative language projects. It focuses on building a relaxed community around a shared love for English."
      },
      {
        n: "02", title: "Spelling Bee", tone: "amber", icon: "award", modal: "spellingBee",
        link: { label: "Spelling Bee 2026 — Program & Registration", href: "https://smartstudygrid.github.io/ais-spelling-bee-2026-program-info-and-registration/" },
        desc: "A classic, high-energy competition that challenges students to spell increasingly complex words aloud from memory. It builds vocabulary, deepens phonetic understanding, and helps students conquer stage fright."
      },
      {
        n: "03", title: "Debates", tone: "rose", icon: "scale",
        desc: "An intellectual sport where students research, structure, and argue opposing viewpoints on complex, real-world topics. It sharpens critical thinking, logical reasoning, and the ability to think fast under pressure."
      },
      {
        n: "04", title: "Charades", tone: "violet", icon: "drama",
        desc: "One person is given a secret word, phrase, movie, book, or song. They have to get their team to guess what it is within a time limit (usually a minute or two)."
      },
      {
        n: "05", title: "AIS Talks", tone: "teal", icon: "presentation",
        desc: "A student-led platform (styled after TED Talks) where individuals deliver short, powerful speeches on ideas they are passionate about. It elevates public speaking skills, research techniques, and personal storytelling."
      },
      {
        n: "06", title: "Creative Writing Circle", tone: "emerald", icon: "penLine",
        desc: "Students write original poetry, short stories, and memoirs, workshop them with peers, and collaborate to design and publish an annual school literary journal."
      },
      {
        n: "07", title: "Media & Journalism Guild", tone: "indigo", icon: "newspaper",
        desc: "Students learn the basics of reporting, interviewing, and editing to run a school blog, podcast, or newsletter, applying their English skills to real-world, digital media."
      }
    ]
  },

  /* ---------------------------------------------------------------
     EXAM CREATOR TUTORIALS (MEGA embeds)
     --------------------------------------------------------------- */
  tutorials: {
    steps: [
      {
        n: "01", title: "Import Your Own Exam", icon: "upload",
        desc: "Bring an existing exam file into the Exam Creator as your starting point.",
        embed: "https://mega.nz/embed/XiR10IoQ#jTiMjRXxo-JpoBiX7Ly_l0P8C8yEaCZOljFWp3Da5Bc"
      },
      {
        n: "02", title: "Create Exam with AI", icon: "sparkles",
        desc: "Generate questions and build a complete exam with the help of AI.",
        embed: "https://mega.nz/embed/buJyjITT#W70TwzlJx__Xk01fHYpx6tyudYR1-UGzYuF3YYO7jsY"
      },
      {
        n: "03", title: "Save Your Exam on PC", icon: "save",
        desc: "Save your finished exam to your computer so you can keep editing it later.",
        embed: "https://mega.nz/embed/2uJXCQaa#PscHQLyZY_uvoJuAvA0MY0wt0-S9wha5hB5_JzzYmsQ"
      },
      {
        n: "04", title: "Save Exam as PDF", icon: "fileDown",
        desc: "Export a clean, print-ready PDF of the exam paper.",
        embed: "https://mega.nz/embed/j3BH0QAD#XsHF54eCJ0xLOlYoEoW_SQc8InCWd5v9-yZpON8m9Ak"
      },
      {
        n: "05", title: "Edit Cover Sheet", icon: "fileText",
        desc: "Customise the cover sheet with the school, grade, subject and exam details.",
        embed: "https://mega.nz/embed/TrJnWQ6J#avgx7VSowy0EMoGexG9MLWaSRE0f00YyFdgBgEonRqQ"
      },
      {
        n: "06", title: "Save Answer Key as PDF", icon: "key",
        desc: "Export the answer key as a separate PDF for marking.",
        embed: "https://mega.nz/embed/GqwWTKqQ#QS6hVRXrDsKAy6gOdfsBKRZz2wRDVuAAjuadZTwFuyI"
      }
    ]
  },

  /* ---------------------------------------------------------------
     VIDEO LIBRARY — dashboard videos (MEGA embeds)
     Exam Creator tutorials come from `tutorials.steps` below.
     --------------------------------------------------------------- */
  videos: {
    list: [
      {
        title: "StudySync + Gemini", tone: "violet", icon: "sparkles",
        desc: "Watch how to use Gemini together with StudySync to plan lessons and support students.",
        embed: "https://mega.nz/embed/nyZUATiI#DzHHgq3TretViwdlcBuumZQi04Sq1JdwWU19l2gQ9hI"
      },
      {
        title: "Import Marks to Schoology Gradebook", tone: "violet", icon: "upload",
        desc: "A step-by-step video walkthrough for importing marks into your Schoology gradebook.",
        embed: "https://mega.nz/embed/6vxCVSya#NyrfrY3KqsYCdHYJN7c9asUNWWYAbi5JDv1d89JlSIs"
      }
    ]
  },

  /* ---------------------------------------------------------------
     IMAGE LIGHTBOXES
     --------------------------------------------------------------- */
  images: {
    weekly: { src: "assets/img/weekly-tasks-poster.jpg", title: "Weekly Responsibilities", alt: "Weekly responsibilities poster for the English Department" },
    leaders: { src: "assets/img/grade-leaders-poster.jpg", title: "Assigned Grade-Level Leaders", alt: "Assigned grade-level leaders poster for the English Department" }
  },

  /* ---------------------------------------------------------------
     INFORMATION POP-UPS
     --------------------------------------------------------------- */
  modals: {
    timing: {
      kicker: "Teaching tool", title: "Lesson Timing", desc: "Choose the schedule that matches your lesson.", tone: "teal", icon: "timer",
      links: [
        {
          label: "Online Timetable", tone: "blue", icon: "globe",
          desc: "Lesson timings for online teaching days.",
          href: "https://sites.google.com/ais.sch.sa/online-timetable/"
        },
        {
          label: "In-Person Lesson Timing", tone: "teal", icon: "clock",
          desc: "Daily lesson timings for on-campus days.",
          href: "https://smartstudygrid.github.io/daily-lesson-timing-ais/"
        }
      ]
    },
    cognia: {
      kicker: "Cognia · Standard 30", title: "Data Evidence for Cognia", tone: "amber", icon: "shieldCheck",
      intro: "Dear English team, we are collecting evidence for Cognia Standard 30 (Balanced Assessment). A lot is already uploaded, but I need your help with a few items that only you can provide.",
      itemsTitle: "What I need from you",
      items: [
        { icon: "edit", label: "Exit tickets or quick checks", text: "3 samples (high, medium, low), names removed." },
        { icon: "eye", label: "Observation checklists", text: "1 or 2 completed samples, names removed." },
        { icon: "ruler", label: "Formative rubrics and records", text: "The rubric you actually used, plus the completed record." },
        { icon: "fileText", label: "Unit tests", text: "One test with its marking scheme." },
        { icon: "penLine", label: "Student work with feedback", text: "3 samples (high, medium, low) with your written feedback visible, names removed." },
        { icon: "refresh", label: "Follow-up actions", text: "Any remedial or extension plan, and any reassessment you did after a test." }
      ],
      sendTitle: "Where to send it",
      sendPoints: [
        "Write the grade and class in the file name, for example <em>Exit Ticket Grade 8</em>.",
        "Use real work from this year (2026–2027) only."
      ],
      examplesTitle: "Examples — renaming style",
      examples: [
        "Exit Tickets Grade 9", "Quiz Grade 9", "Writing Feedback Sample Grade 10",
        "Lesson Plan Grade 4", "Midterm Exam Grade 6", "Remedial Plan Grade 11"
      ],
      cta: {
        label: "Open Cognia Data Submission folder", icon: "folder",
        href: "https://drive.google.com/drive/folders/1QASWBRaviGgXkI10LMqE2-nIoD57J0_H?usp=sharing"
      }
    },
    baseline: {
      kicker: "Assessment", title: "Baseline Test", tone: "rose", icon: "clipboard",
      desc: "Baseline Tests for Grades 4–12 in both UK and US Sections.",
      sections: [
        {
          label: "US Section", tone: "blue", icon: "flag",
          rows: [
            { label: "Reading", marks: "15 marks", text: "MCQs, essay questions, vocabulary (context clues)." },
            { label: "Language", marks: "15 marks", text: "Topics already covered in previous grade." },
            { label: "Writing", marks: "10 marks", text: "Free-style writing to assess ability." }
          ]
        },
        {
          label: "UK Section", tone: "emerald", icon: "flag",
          rows: [
            { label: "Grades 9IG & 10IG", marks: "40 marks", text: "Based on past papers — Paper 1, Exercises 1–4 (recommended to include one listening task)." },
            { label: "Grades 11AS & 12A2", marks: "25 marks", text: "Unseen comprehension passages (recommended sources: IELTS / TOEFL)." }
          ]
        }
      ],
      note: "Please upload completed tests to the English Department Google Drive folders for review.",
      deadline: "Deadline: 30 July 2026",
      footerNote: "Timely submission is required and appreciated."
    },
    spellingBee: {
      kicker: "Co-Curricular · 02", title: "Spelling Bee", tone: "amber", icon: "award",
      desc: "Choose a Spelling Bee list below. Lists open in a new tab.",
      options: [
        { label: "Spelling Bee List — Grades 4–6", icon: "list", href: "https://spellingbee456.smartstudygrid.workers.dev/" },
        { label: "Spelling Bee List — Grades 7–9", icon: "list" },
        { label: "Spelling Bee List — Grades 10–12", icon: "list" },
        { label: "Spelling Bee Guide", icon: "book" }
      ],
      note: "Only the Grades 4–6 list was linked in the original dashboard. The other lists will be added as soon as they are available."
    }
  },

  /* ---------------------------------------------------------------
     TIME TABLE
     --------------------------------------------------------------- */
  timetable: {
    src: "https://arrowad.edupage.org/timetable/",
    openHref: "https://arrowad.edupage.org/timetable/",
    note: "Opens the live EduPage timetable in a new tab."
  },

  /* ---------------------------------------------------------------
     SUGGESTION FORM
     --------------------------------------------------------------- */
  suggestion: {
    src: "https://docs.google.com/forms/d/e/1FAIpQLSexN5OKqjni3ajR3QPha0-dKcZhuwCZv1Krw5IY2L0sSiqFAg/viewform?usp=publish-editor",
    openHref: "https://docs.google.com/forms/d/e/1FAIpQLSexN5OKqjni3ajR3QPha0-dKcZhuwCZv1Krw5IY2L0sSiqFAg/viewform?usp=publish-editor",
    note: "Responses go directly to the English Department. The form opens in a new tab."
  },

  /* ---------------------------------------------------------------
     PD ATTENDANCE
     --------------------------------------------------------------- */
  pdAttendance: {
    subtitle: "Professional Development Program · Summer 2026",
    scanEn: "Scan to Sign In",
    scanAr: "امسح الرمز لتسجيل حضورك",
    qr: "assets/img/attendance-qr.png",
    instructionsEn: "Please enable location services to mark your attendance. On iPhone, please use Safari or Chrome.",
    instructionsAr: "يُرجى السماح بالوصول إلى الموقع الجغرافي لتسجيل الحضور. بالنسبة لأجهزة iPhone، يُرجى استخدام متصفح Safari أو Chrome.",
    steps: [
      { icon: "qrCode", title: "Scan the QR code", text: "Point your phone camera at the code to open the attendance page." },
      { icon: "mapPin", title: "Allow location access", text: "Location services must be on so your attendance can be marked." },
      { icon: "checkCircle", title: "Submit your attendance", text: "On iPhone, use Safari or Chrome for the best experience." }
    ]
  },

  /* ---------------------------------------------------------------
     TASKS (AIS Calendar Task Tracker)
     --------------------------------------------------------------- */
  tasks: {
    src: "assets/apps/task-tracker.html",
    note: "Update: Check the format for the baseline test!!!",
    primary: { label: "Baseline Test Format", href: "https://baselinetest2026.oneapp.dev/", icon: "clipboard" },
    info: { label: "What is the Baseline Test?", modal: "baseline" }
  }
});
