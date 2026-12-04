/* ==========================================================================
   PREP HQ: SETTINGS YOU CAN CHANGE
   This is the only file most people will ever need to edit.
   ========================================================================== */
window.PREP_CONFIG = {
  // 1) Paste your Google OAuth Client ID here (see README.md, "Turn on Google sign-in").
  //    Leave it empty and the site still works; students save on their own device only.
  GOOGLE_CLIENT_ID: "57516190608-gg6o3ql3dlgnqf1jsb59hi1l1aedanhm.apps.googleusercontent.com",

  // 2) Name of the folder the site creates in each student's Google Drive.
  DRIVE_FOLDER_NAME: "Exam Prep - Fall 2026",

  // 3) Optional: path to an official logo file you add to the /assets folder
  //    (for example "assets/wordmark-white.png"). Leave empty to show the school name as text.
  LOGO_URL: "",

  // 4) MindPrint links on the MindPrint page. If students sign in through Clever, paste the
  //    school's Clever portal link here and it becomes the main button. Leave it empty to show
  //    only the direct MindPrint login.
  MINDPRINT_CLEVER_URL: "https://clever.com/in/woodward",
  MINDPRINT_LOGIN_URL: "https://admin.v2.mindprintlearning.com/login",

  SCHOOL_NAME: "Woodward Academy",
  DIVISION: "Middle School",
  SEMESTER_LABEL: "Fall 2026 semester exams",

  // Tutorial time with teachers (school days only). Students just pick the class and day.
  // Students are done by noon on exam days, so study sessions for the exams still to come
  // can start this early on those afternoons.
  EXAM_DAY_STUDY_FROM: "12:00",
  TUTORIAL_START: "15:15",
  TUTORIAL_END: "15:40",

  // Course choices for each exam. Students pick their class level, not their teacher.
  // Groups marked allGrades show every course to every student. In other groups, courses
  // with "7" or "8" in the name only show for that grade.
  // The Dec. 17 exam is World Language OR Literature, so both groups are listed there.
  COURSES: {
    english: [{ group: "English", list: ["English 7 CP", "English 7 EP", "English 7 HP", "English 7 TP", "English 8 CP", "English 8 EP", "English 8 HP", "English 8 TP"] }],
    science: [{ group: "Science", list: ["Science 7 CP", "Science 7 EP", "Science 7 HP", "Science 7 TP", "Physical Science 8 CP", "Physical Science 8 EP", "Physical Science 8 HP", "Physical Science 8 TP"] }],
    social: [{ group: "Social Studies", list: ["Social Studies 7 CP", "Social Studies 7 EP", "Social Studies 7 HP", "Social Studies 7 TP", "U.S. History 8 CP", "U.S. History 8 EP", "U.S. History 8 TP", "Civics/Economics 8 HP"] }],
    math: [{ group: "Mathematics", allGrades: true, list: ["Pre-Algebra CP", "Pre-Algebra EP", "Pre-Algebra HP", "Pre-Algebra TP", "Algebra CP", "Algebra EP", "Algebra HP", "Algebra TP", "Fundamentals of Algebra TP", "Geometry 8 HP"] }],
    lang: [
      { group: "Literature", list: ["Literature 7 EP", "Literature 7 TP", "Literature 8 CP", "Literature 8 EP", "Literature 8 HP", "Literature 8 TP"] },
      { group: "World Languages", allGrades: true, list: ["French 1 HP", "French 7 EP", "French 8 EP", "French 8 HP", "Spanish 1 HP", "Spanish 7 EP", "Spanish 8 EP", "Spanish 8 HP"] }
    ]
  },

  // Letter grades. Students only ever pick a letter; percentages are never shown.
  // "min" is the lowest percentage for each letter. It's used only behind the scenes
  // to decide how much study time each class gets. Change it to match the official scale.
  GRADES: [
    { letter: "A+", min: 97 }, { letter: "A", min: 93 }, { letter: "A-", min: 90 },
    { letter: "B+", min: 87 }, { letter: "B", min: 83 }, { letter: "B-", min: 80 },
    { letter: "C+", min: 77 }, { letter: "C", min: 73 }, { letter: "C-", min: 70 },
    { letter: "D+", min: 67 }, { letter: "D", min: 63 }, { letter: "D-", min: 60 },
    { letter: "F", min: 0 }
  ],

  // 4) Exam length in minutes (standard time).
  EXAM_MINUTES: 70,

  // 5) The exam schedule. Dates are YYYY-MM-DD. Update these each semester.
  //    Keep the "id" values the same.
  EXAMS: [
    { id: "english", name: "English",                      short: "English",  date: "2026-12-11", color: "#006097", tint: "#e3eef6", icon: "📖" },
    { id: "science", name: "Science",                      short: "Science",  date: "2026-12-14", color: "#25683f", tint: "#e4f3ea", icon: "🔬" },
    { id: "social",  name: "Social Studies / History",     short: "History",  date: "2026-12-15", color: "#a14f0f", tint: "#fbeadb", icon: "🌎" },
    { id: "math",    name: "Math",                         short: "Math",     date: "2026-12-16", color: "#007380", tint: "#dff3f4", icon: "📐" },
    { id: "lang",    name: "World Language or Literature", short: "Lang/Lit", date: "2026-12-17", color: "#5a0207", tint: "#f6e3e1", icon: "🗣️" }
  ]
};
