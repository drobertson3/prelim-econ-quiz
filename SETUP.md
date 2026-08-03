# Preliminary Economics Quiz Arena — Setup Guide

There are TWO folders, deployed separately so students can never see the dashboard or its password:

| Folder | What it is | Who gets the link |
|---|---|---|
| `prelim-quiz-game` | The student game | Students |
| `prelim-quiz-teacher` | Your dashboard (password + settings live here) | Only you |

The game works in three levels of setup. You can start at Level 1 right now and upgrade later.

| Level | What works | Effort |
|---|---|---|
| 1. Open the file | Full game on one computer, results saved in that browser only | 0 min |
| 2. + Firebase | Results from every student sync to your dashboard | ~10 min |
| 3. + GitHub Pages | Students play from any device via a link | ~10 min |

---

## Level 1 — Try it now (no setup)

1. Open `index.html` in the `prelim-quiz-game` folder (double-click it).
2. Log in as **Demo Student**, create any PIN, play a quiz.
3. Open `index.html` in the `prelim-quiz-teacher` folder, password `change-me`, to see the dashboard.

A yellow banner reminds you results are device-only until Firebase is set up.

## Add your class list

1. Open `prelim-quiz-game/config.js` in any text editor (Notepad / TextEdit works).
2. Replace the names in `CLASS_LIST`:

```js
const CLASS_LIST = [
  "Oscar",
  "Jane Citizen",
  "Sam Smith",
];
```

3. In `prelim-quiz-teacher/config.js`, change `TEACHER_PASSWORD` from `"change-me"` to your own password.
4. Save. Done. (You can also add/remove students later from the dashboard's Class list tab.)

Students pick their name and create their own 4-digit PIN the first time they log in. You can reset a PIN from the dashboard.

---

## Level 2 — Firebase (results sync to your dashboard)

Firebase is a free Google service. One-time setup:

> ⚠️ **Use a NEW Firebase project for this game.** Don't reuse the Business Studies
> quiz project (`bst-quiz-2026`) — both games store students in a `students`
> collection, so sharing a project would mix the two classes' data together.

1. Go to https://console.firebase.google.com and sign in with any Google account.
2. Click **Create a project** (call it e.g. `prelim-econ-quiz`). Google Analytics: not needed — switch it off.
3. Once created, click the **web icon `</>`** ("Add app"), nickname it `quiz`, click **Register app**.
4. You'll be shown a code block containing `firebaseConfig = { apiKey: "...", ... }`.
   Paste it over the `firebaseConfig` block in BOTH `prelim-quiz-game/config.js` and
   `prelim-quiz-teacher/config.js` (both sites must point at the same Firebase project).
5. In the left menu: **Build → Firestore Database → Create database**.
   - Location: `australia-southeast1` (Sydney).
   - Start in **test mode** for now (fine for a class quiz).
6. Recommended: after creating the database, open the **Rules** tab and paste:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

   (Test mode expires after 30 days — this keeps it working. It's open access,
   which is acceptable for quiz scores; don't store anything sensitive.)

   These rules cover every collection the game uses — `students`, `meta`, `responses`
   and `duels` — so duels, teacher marking and peer marking all work.

7. Save both config files, refresh the game. The yellow banner disappears — you're live.

Now every student's results appear in your dashboard regardless of which device they used.

---

## Level 3 — GitHub Pages (students play from anywhere)

You'll create TWO repositories — one per folder — so the dashboard has a completely
separate address that students never see.

**Student game:**

1. Log in at https://github.com (same account as the Business quiz is fine).
2. Click **+ → New repository**. Name: `prelim-econ-quiz`. Set it to **Public**. Create.
3. Click **uploading an existing file** and drag in the ENTIRE contents of the
   `prelim-quiz-game` folder (index.html, config.js, syllabus.js, data.js, data-sa.js,
   glossary.js, syllabus-content.js, chains.js, diagrams.js, store.js, syllabus-games.js,
   SETUP.md). Commit. (No images — everything is text and SVG, so it's quick.)
4. Go to **Settings → Pages**. Under "Branch", choose `main` and `/ (root)`. Save.
5. After ~2 minutes the game is live at `https://YOUR-USERNAME.github.io/prelim-econ-quiz/`.
   That's the link you give students.

**Teacher dashboard:**

6. Create a SECOND repository. Give it a name students would never guess —
   e.g. `pe-mgmt-4j9q` (avoid words like "teacher", "admin", "quiz", "dashboard").
   Public, Create.
7. Upload the contents of the `prelim-quiz-teacher` folder (index.html, config.js,
   syllabus.js, data-sa.js, glossary.js, syllabus-content.js, chains.js, diagrams.js,
   store.js). Commit. The concept-library files are what let the Game modes tab name
   the terms, dot points, chains and diagram labels the class is getting wrong.
8. Settings → Pages → branch `main`, `/ (root)`, Save.
9. Your dashboard is at `https://YOUR-USERNAME.github.io/pe-mgmt-4j9q/`.
   Bookmark it — and don't open it on the classroom projector with the URL bar showing.
10. Optional: put the student-site URL in `prelim-quiz-teacher/config.js`
    (`STUDENT_SITE_URL`) to get a handy link button inside the dashboard.

To update the class list later: use the dashboard's Class list tab (saved in Firebase,
no re-upload needed) or edit `config.js` on GitHub (pencil icon).

**Security notes:**
- The student site contains no dashboard link and no password — students would have
  to guess the second repo's URL to even find the login page.
- GitHub Pages sites are public, so the dashboard password is only a speed bump for
  someone who finds the URL; the unguessable repo name is the real protection.
- Results data lives in Firebase, not GitHub.

---

## Everyday use

- **Students:** open the link → tap their name → PIN → play. Everything else is automatic
  (XP, levels, badges, streaks, leaderboard, My Mistakes).
- **You:** open your dashboard link → password → see class stats, per-student detail
  (click any row), topic heatmap, weakest syllabus areas, the **Game modes** tab, and
  manage the class list.
- **Game modes tab (dashboard):** analytics for all fifteen modes, in the terms each
  mode is actually about:
  - **Mode activity** — a card per mode showing its headline figure (accuracy, longest
    Survival run, cards reviewed, marks earned…), how many sessions, how many students
    have tried it, and when it was last played. Modes nobody has touched are greyed out.
  - **📄 Exam readiness** — the band spread across every Exam Simulation sat, class
    average, and a per-student table with latest band, the trend against their previous
    sitting, personal best, Hard Mode accuracy and short-answer marks. Students who have
    never sat one are listed.
  - **🥊 Duels & competition** — duel records and win rates, a flag for challenges sitting
    unplayed (with who is holding it up and for how long), Daily Challenge streaks and who
    has played today, and Survival personal bests.
  - **🧠 Concept mastery** — the reteaching list. Aggregated across the whole class: the
    glossary terms most often missed, the dot points least recognised, the chains that
    needed help, and the diagram labels most often misplaced — each named, with the class
    success rate and how many times it has come up. Plus Syllabus Drill accuracy broken
    down by the four games, and a note of any diagram nobody has opened.
  - **Mode coverage** — a student × mode grid of session counts, so it's obvious at a
    glance who is only ever playing one or two modes.

  Items only appear once the class has met them enough times to mean something (3+ for
  terms, dot points and diagram labels; 2+ for chains), so the lists stay quiet early in
  the year and fill out as the class plays.
- **Short Answer + Peer Marking:** students write Section II answers (✍️ Short Answer),
  hand them in, and they land in your **Marking** tab on the dashboard. You pick a mark
  (0–max) and add feedback, then Approve — that releases the mark and feedback to the
  student's **My Answers** and credits their XP. Only once you've marked an answer does it
  become available in **⚖️ Peer Marking**, where classmates mark it against the guideline
  and earn XP for getting close to your mark (30 XP exact, 15 one off, 5 two off). A
  "Copy for AI marking" button on each queued answer copies the question, guideline,
  sample and student response so you can paste it into Claude/Cowork for a suggested mark.
  Requires Firebase (Level 2) for answers to flow between student devices and your
  dashboard; in device-only mode it works within one browser.
- **Game modes:** as well as the standard Multiple Choice Quiz and My Mistakes, students get:

  *Exam practice*
  - **📆 Daily Challenge** — five questions, the same for everyone, once a day; builds a day streak with perfect-run and streak XP bonuses, and its own daily leaderboard.
  - **💀 Survival** — sudden death: keep answering until one wrong answer ends the run; XP per correct answer climbs the deeper you go, with a longest-run leaderboard.
  - **📄 Exam Simulation** — a 20-question, 20-minute Section-I-style paper with free navigation, a question palette, pause/resume, an indicative HSC band (1–6) and a full worked review.
  - **🥊 Duels** — challenge any classmate to the same ten questions. You each play whenever you like; the result settles once you've both finished, and wins, losses and draws build a personal record.

  *Concept practice* — built on a library of **251 key terms**, **216 NESA dot points**, **77 cause-and-effect chains** and **12 labelled diagrams**:
  - **🔗 Matching** — pair terms with definitions, drawn from one syllabus area at a time so the distractors are genuinely close. Optional 60-second rounds and a "favour terms I've missed" filter.
  - **🧠 Syllabus Drills** — four games on the "students learn about" dot points: *Where Does It Belong?*, *Fill the Subtopic*, *Odd One Out* and *Fill the Gap*.
  - **🎴 Flashcards** — spaced repetition (a light SM-2). Rate each card Again / Hard / Good / Easy and the deck reschedules itself, so it concentrates on what isn't stuck yet.
  - **📖 Definition Quiz** — multiple choice on terminology, with wrong options pulled from the same syllabus area. Can run in reverse (given the definition, name the term).
  - **⛓️ Chain Builder** — rebuild a causal sequence step by step (e.g. *RBA cuts the cash rate → lending rates fall → …*), the skill short-answer and extended-response questions really test.
  - **📐 Diagram Labelling** — tap a label, then tap where it belongs: the PPF, circular flow, business cycle, market equilibrium, demand shift, price ceiling and floor, elasticity, the labour market, negative externalities, the Lorenz curve and loanable funds.

  Concept modes earn XP and feed the topic heatmap in your dashboard, but they are deliberately kept out of the exam-only badges and out of the topic-mastery calculations, so they can't be farmed for a Band 6 badge.
- **Badges:** 77 achievements — including mode badges (Day One, Iron Habit, Untouchable, Band 6 Standard, Full Marks, Duellist, Champion, Walking Glossary, Card Shark, Chain Reaction, Cartographer, Syllabus Master) and milestones (Triple Century, Marathoner, Completionist, Grand Slam, Quick Thinker, Scholar, Professor, Redemption, Weekend Warrior).
- **Hard Mode:** a separate pool of 540 advanced questions (90 per topic) requiring
  calculations, data-table analysis and graph reading (PPF, price ceilings, Lorenz
  curves, externalities). Hard questions earn double XP, get a 120-second timer in
  timed mode, and unlock the Challenger and Band 6 Brain badges. Hard attempts show
  as 🔥 in your dashboard.
- **Question bank:** 500 standard multiple-choice questions covering all six Preliminary topics
  (Introduction to Economics, Consumers and Business, Markets, Labour Markets,
  Financial Markets, Government and the Economy), each mapped to a syllabus area and
  paired with a one-line explanation. Includes the 60 questions from the three
  Preliminary practice exams (IDs starting with `PE`).
- Answer options are shuffled every time a question appears, so answer positions
  can't be memorised.
- Students can filter quizzes by topic and syllabus area — handy for revising just
  the topic you're teaching that week.

## Troubleshooting

- **"No students yet" at login** — add names to `CLASS_LIST` in config.js and refresh.
- **Yellow banner won't go away** — check the `firebaseConfig` block is filled in (in
  that site's own config.js) and you created the Firestore database (step 5).
- **Charts not showing** — the progress chart needs internet (it loads a chart library);
  everything else works offline.
- **Student forgot PIN** — dashboard → Students tab → click their row → Reset PIN.
- **Editing questions** — open `data.js`; each question is one JSON object with
  `q` (question), `opts` (four options), `ans` (index 0–3 of the correct option)
  and `expl` (explanation). Edit, save, refresh.
- **Editing the concept library** — `glossary.js` (terms and definitions),
  `syllabus-content.js` (NESA dot points, with the key terms that can be blanked
  out for Fill the Gap), `chains.js` (cause-and-effect sequences, stored in the
  correct order and shuffled at run time) and `diagrams.js` (SVG artwork plus the
  label boxes). Each entry carries a `topic` and `sub` that must match the names in
  `syllabus.js`, which is how results reach the right row of your topic heatmap.
- **Duels don't appear** — duels need Firebase (Level 2); in device-only mode both
  students would have to play on the same browser.
