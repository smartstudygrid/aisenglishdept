/* =====================================================================
   AIS English Department Dashboard — CONTENT (admin area)
   Loaded after js/data.js and js/data-pages.js.

   The admin area is unlocked for the current browser tab only.
   To change the password, edit `password` below.
   ===================================================================== */
Object.assign(window.AIS_DATA, {

  admin: {
    password: "2358",
    sessionKey: "ais_admin_unlocked",

    gate: {
      eyebrow: "Restricted area",
      title: "Authentication Required",
      desc: "Enter the department password to open the Admin Important Links.",
      label: "Department password",
      placeholder: "Enter password",
      submit: "Unlock Admin",
      hint: "Access stays unlocked for this browser tab only."
    },

    denied: {
      title: "Access Denied",
      desc: "That password is not correct. Please check it with the English Department and try again.",
      retry: "Try Again"
    },

    page: {
      kicker: "Admin area · English Department",
      title: "Important Links",
      desc: "Forms, dashboards, creators and department data — collected in one private workspace.",
      badge: "Unlocked for this tab"
    },

    groups: [
      {
        key: "forms", label: "Forms & Observations", tone: "blue", icon: "clipboard",
        desc: "Interview and lesson observation forms used by the department.",
        tiles: [
          {
            title: "Interview Form", tone: "blue", icon: "clipboard",
            desc: "Teacher interview form.", href: "https://smartstudygrid.github.io/interview-form/"
          },
          {
            title: "Interview Form + Questions", tone: "blue", icon: "listChecks",
            desc: "Interview form together with the question bank.", href: "https://smartstudygrid.github.io/interview-form-questions"
          },
          {
            title: "AIS Observation Form (Official)", tone: "blue", icon: "checkSquare",
            desc: "Official department lesson observation form.",
            href: "https://docs.google.com/forms/d/e/1FAIpQLSfTI-Sd8uiYnpfjwNwnaZhlBypN2iL-p2uxeouRfhisYSm2mA/viewform"
          },
          {
            title: "AIS Observation Form (Mine)", tone: "blue", icon: "eye",
            desc: "My own lesson observation form.", href: "https://smartstudygrid.github.io/lesson-observation-form-ais-english/"
          }
        ]
      },
      {
        key: "creators", label: "Creators & Dashboards", tone: "violet", icon: "layout",
        desc: "Apps, exam dashboards and creative tools built for the department.",
        tiles: [
          {
            title: "Anthropic AI", tone: "amber", icon: "bot",
            desc: "Claude dashboard · amankhanjis@gmail.com.", href: "https://platform.claude.com/dashboard"
          },
          {
            title: "AIS Pdf Timetable Extractor", tone: "violet", icon: "calendarClock",
            desc: "Turn PDF timetables into clean, usable data.", href: "https://smartstudygrid.github.io/ais-timetable-extractor/"
          },
          {
            title: "IGCSE Paper 2: Exam Dashboard", tone: "violet", icon: "chart",
            desc: "Exam dashboard for IGCSE Paper 2.", href: "https://examdashboard.smartstudygrid.workers.dev/"
          },
          {
            title: "IGCSE Paper 1: Exam Dashboard", tone: "violet", icon: "chart",
            desc: "Exam dashboard for IGCSE Paper 1.", href: "https://p1fm12.smartstudygrid.workers.dev/"
          },
          {
            title: "Cover-Plan Creator", tone: "violet", icon: "layout",
            desc: "Generate weekly cover plans in minutes.", href: "https://cover-plan-creator-v2.smartstudygrid.workers.dev/"
          },
          {
            title: "IGCSE Writing Task App", tone: "violet", icon: "penLine",
            desc: "IGCSE writing practice app for students.", href: "https://smartstudygrid.github.io/igcse-writing-practice/"
          },
          {
            title: "Certificate Creator 1", tone: "violet", icon: "award",
            desc: "Create certificates for students and events.", href: "https://smartstudygrid.github.io/certificate-creator"
          },
          {
            title: "Certificate Creator 2", tone: "violet", icon: "award",
            desc: "Second certificate template and creator.", href: "https://smartstudygrid.github.io/certificate-creator-2"
          },
          {
            title: "All Links Dashboard", tone: "violet", icon: "link",
            desc: "Master dashboard that links every tool in one place.", href: "https://smartstudygrid.github.io/links-dashboard/"
          }
        ]
      },
      {
        key: "data", label: "Data & Resources", tone: "amber", icon: "database",
        desc: "Staff data, shared resources and the activity gallery.",
        tiles: [
          {
            title: "Staff Emails", tone: "amber", icon: "mail",
            desc: "English Department staff email list.", href: "https://docs.google.com/spreadsheets/d/1e_Ju9yaMiATcNDS-kJMmL8gtFAo_SSIo0PSkus20Cmo/edit?usp=sharing"
          },
          {
            title: "Button Resources", tone: "amber", icon: "mousePointer",
            desc: "Shared buttons, badges and graphic assets.", href: "https://smartstudygrid.github.io/button-resources/"
          },
          {
            title: "AIS Activity Gallery", tone: "amber", icon: "image",
            desc: "Photo gallery of AIS activities and events.", href: "https://smartstudygrid.github.io/ais-activity-gallery/#"
          },
          {
            title: "More Links", tone: "slate", icon: "plusCircle", disabled: true,
            desc: "Not linked yet in the original dashboard."
          }
        ]
      }
    ]
  }

});
