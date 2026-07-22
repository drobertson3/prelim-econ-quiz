// ====================================================================
// Preliminary Economics Quiz — Configuration
// Edit this file, save, and refresh the page. See SETUP.md for help.
// ====================================================================

// 1. YOUR CLASS LIST — one name per line, inside the quotes.
//    Students pick their name and set their own PIN on first login.
const CLASS_LIST = [
  "Demo Student",
  // "Add your students here...",
];

// 2. FIREBASE — your project's config.
//    (Do NOT paste the "import … initializeApp" lines from the Firebase
//    console — the game only needs the firebaseConfig object below, and
//    it initialises Firebase for you. Keep the same project in the
//    teacher dashboard's config.js so results sync to both.)
const firebaseConfig = {
  apiKey: "AIzaSyBWMjhOXPCH3mkgULD9KwRLNYF8LcO2ttM",
  authDomain: "prelim-econ-quiz.firebaseapp.com",
  projectId: "prelim-econ-quiz",
  storageBucket: "prelim-econ-quiz.firebasestorage.app",
  messagingSenderId: "904786288143",
  appId: "1:904786288143:web:25daaf23c75b73c2334d7a"
};

// 3. Options
const QUIZ_OPTIONS = {
  secondsPerQuestion: 90,      // timer pace when the timer is switched on
  hardSecondsPerQuestion: 120, // timer pace for Hard Mode questions
  xpPerCorrect: 10,            // base XP per correct answer (Hard Mode earns double)
};
