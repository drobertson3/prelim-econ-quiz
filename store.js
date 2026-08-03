// Shared data layer: Firebase Firestore when configured, localStorage otherwise.
// Preliminary Economics Quiz Arena. Storage keys are prefixed 'pec_' so this
// game never clashes with the Business Studies quiz on the same device.
"use strict";

function slugify(name){ return name.trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); }

// Small non-crypto hash for PINs (class-level security only)
function pinHash(str){
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1>>>16), 2246822507) ^ Math.imul(h2 ^ (h2>>>13), 3266489909);
  h2 = Math.imul(h2 ^ (h2>>>16), 2246822507) ^ Math.imul(h1 ^ (h1>>>13), 3266489909);
  return (4294967296*(2097151 & h2) + (h1>>>0)).toString(36);
}

const Store = (() => {
  let db = null;
  let cloud = false;

  function init(){
    try {
      const FB = (typeof FIREBASE_CONFIG !== 'undefined' && FIREBASE_CONFIG.apiKey) ? FIREBASE_CONFIG
               : (typeof firebaseConfig !== 'undefined' && firebaseConfig.apiKey) ? firebaseConfig : null;
      if (FB && typeof firebase !== 'undefined') {
        firebase.initializeApp(FB);
        db = firebase.firestore();
        cloud = true;
      }
    } catch(e){ console.warn('Firebase init failed, using local mode:', e); cloud = false; }
    return cloud;
  }

  // ---- local fallback helpers ----
  function lsGet(key, fallback){
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch(e){ return fallback; }
  }
  function lsSet(key, val){ localStorage.setItem(key, JSON.stringify(val)); }

  // ---- roster ----
  async function getRoster(){
    let names;
    if (cloud) {
      const doc = await db.collection('meta').doc('roster').get();
      names = doc.exists ? (doc.data().names || []) : [];
    } else {
      names = lsGet('pec_roster', []);
    }
    const merged = [...new Set([...(typeof CLASS_LIST!=='undefined'?CLASS_LIST:[]), ...names])]
      .map(n => n.trim()).filter(Boolean);
    merged.sort((a,b)=>a.localeCompare(b));
    if (cloud && merged.length !== names.length) {
      try { await db.collection('meta').doc('roster').set({names: merged}, {merge:true}); } catch(e){}
    }
    return merged;
  }
  async function saveRoster(names){
    const clean = [...new Set(names.map(n=>n.trim()).filter(Boolean))];
    if (cloud) await db.collection('meta').doc('roster').set({names: clean});
    else lsSet('pec_roster', clean);
    return clean;
  }
  async function removeFromRoster(name){
    const roster = await getRoster();
    const next = roster.filter(n => n !== name);
    if (cloud) await db.collection('meta').doc('roster').set({names: next, removed: firebase.firestore.FieldValue.arrayUnion(name)}, {merge:true});
    else {
      lsSet('pec_roster', next);
      const rem = lsGet('pec_removed', []); rem.push(name); lsSet('pec_removed', rem);
    }
  }
  async function getRemoved(){
    if (cloud) {
      const doc = await db.collection('meta').doc('roster').get();
      return doc.exists ? (doc.data().removed || []) : [];
    }
    return lsGet('pec_removed', []);
  }

  // ---- students ----
  function blankStudent(name){
    return {
      name, pin: null, xp: 0, badges: [],
      seen: {},          // qid -> times seen
      lastSeen: {},      // qid -> timestamp
      wrong: [],         // qids currently answered wrong (cleared when later answered right)
      attempts: [],      // {d, n, c, timeSec, timed, mode, topics:{t:[c,tot]}, subs:{'T|S':[c,tot]}}
      totals: { answered: 0, correct: 0, perTopic: {}, perSub: {}, hard: [0,0], cleared: 0,
                perTopicQ: {} },   // perTopicQ excludes concept modes, so mastery badges stay exam-based
      bestStreak: 0,
      hardStreak: 0,     // best run of consecutive correct Hard Mode answers
      daily: null,       // {date, c, n, timeSec, streak, best, done}
      survival: null,    // {best, runs, totalCorrect}
      exams: [],         // {d, c, n, timeSec, pct}
      sa: null,          // short-answer totals (see ensureSA)
      saCredited: {},    // responseId -> teacher mark already credited
      saSeen: [],        // responseIds whose mark the student has viewed
      peer: {count:0, exact:0, totalDiff:0, xp:0}, // peer-marking record
      duels: {w:0, l:0, d:0},                     // duel record
      duelsSettled: [],                           // duel ids already counted
      terms: {},         // glossary termId -> {seen, miss, last, ease, ivl, due}  (Matching / Flashcards / Definition Quiz)
      diagrams: {},      // diagram id -> {best, runs, last, labels:{label:[firstTry,attempts]}}
      chains: {},        // chain id -> {runs, clean, last}  (Chain Builder)
      conceptTotals: {}, // mode -> lifetime count of items attempted (flashcards, chains, ...)
      syl: {plays:0, rounds:0, correct:0, bestStreak:0, perSub:{}, perGame:{}, perItem:{}}  // syllabus drills
    };
  }

  async function getStudent(name){
    const id = slugify(name);
    if (cloud) {
      const doc = await db.collection('students').doc(id).get();
      return doc.exists ? doc.data() : null;
    }
    const all = lsGet('pec_students', {});
    return all[id] || null;
  }

  async function saveStudent(name, data){
    const id = slugify(name);
    if (cloud) { await db.collection('students').doc(id).set(data); return; }
    const all = lsGet('pec_students', {});
    all[id] = data; lsSet('pec_students', all);
  }

  async function deleteStudent(name){
    const id = slugify(name);
    if (cloud) { await db.collection('students').doc(id).delete(); return; }
    const all = lsGet('pec_students', {});
    delete all[id]; lsSet('pec_students', all);
  }

  async function getAllStudents(){
    if (cloud) {
      const snap = await db.collection('students').get();
      return snap.docs.map(d => d.data());
    }
    const all = lsGet('pec_students', {});
    return Object.values(all);
  }

  // ---- short-answer responses ----
  // {id, student, qid, label, verb, topic, subs[], max, typed, submitted,
  //  status:'pending'|'marked', mark, feedback, markedAt, peers:{ "<slug>": {mark,d,xp} }}
  async function createResponse(r){
    const id = 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2,6);
    const doc = {...r, id, status: 'pending', mark: null, feedback: '', markedAt: null, peers: {}};
    if (cloud) await db.collection('responses').doc(id).set(doc);
    else { const all = lsGet('pec_responses', {}); all[id] = doc; lsSet('pec_responses', all); }
    return doc;
  }
  async function getAllResponses(){
    if (cloud) { const snap = await db.collection('responses').get(); return snap.docs.map(d => d.data()); }
    return Object.values(lsGet('pec_responses', {}));
  }
  async function getResponsesFor(name){
    const all = await getAllResponses();
    return all.filter(r => r.student === name).sort((a,b) => b.submitted - a.submitted);
  }
  // Responses this student may peer-mark: teacher-marked, not their own, not already marked by them.
  async function getPeerMarkable(name){
    const key = slugify(name);
    const all = await getAllResponses();
    return all.filter(r => r.status === 'marked' && r.student !== name && !(r.peers || {})[key]);
  }
  async function setResponseMark(id, mark, feedback){
    const patch = {mark, feedback: feedback || '', status: 'marked', markedAt: Date.now()};
    if (cloud) { await db.collection('responses').doc(id).set(patch, {merge:true}); }
    else { const all = lsGet('pec_responses', {}); if (all[id]) { Object.assign(all[id], patch); lsSet('pec_responses', all); } }
  }
  async function reopenResponse(id){
    if (cloud) { await db.collection('responses').doc(id).set({status: 'pending'}, {merge:true}); return; }
    const all = lsGet('pec_responses', {});
    if (all[id]) { all[id].status = 'pending'; lsSet('pec_responses', all); }
  }
  async function addPeerMark(id, name, mark, xp){
    const key = slugify(name);
    const entry = {mark, d: Date.now(), xp};
    if (cloud) await db.collection('responses').doc(id).set({peers: {[key]: entry}}, {merge:true});
    else { const all = lsGet('pec_responses', {});
      if (all[id]) { all[id].peers = all[id].peers || {}; all[id].peers[key] = entry; lsSet('pec_responses', all); } }
  }
  async function deleteResponse(id){
    if (cloud) { await db.collection('responses').doc(id).delete(); return; }
    const all = lsGet('pec_responses', {}); delete all[id]; lsSet('pec_responses', all);
  }

  // ---- duels ----
  // {id, from, to, qids, res:{ "<slug>": {c,n,timeSec,d} }, created}
  async function createDuel(from, to, qids){
    const id = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2,6);
    const duel = {id, from, to, qids, res:{}, created: Date.now()};
    if (cloud) await db.collection('duels').doc(id).set(duel);
    else { const all = lsGet('pec_duels', {}); all[id] = duel; lsSet('pec_duels', all); }
    return duel;
  }
  async function getDuelsFor(name){
    if (cloud) {
      const [a, b] = await Promise.all([
        db.collection('duels').where('from','==',name).get(),
        db.collection('duels').where('to','==',name).get()
      ]);
      const seen = {};
      [...a.docs, ...b.docs].forEach(d => { seen[d.id] = d.data(); });
      return Object.values(seen).sort((x,y) => y.created - x.created);
    }
    return Object.values(lsGet('pec_duels', {}))
      .filter(d => d.from === name || d.to === name)
      .sort((x,y) => y.created - x.created);
  }
  async function saveDuelResult(id, name, result){
    const key = slugify(name);
    if (cloud) {
      await db.collection('duels').doc(id).set({res: {[key]: result}}, {merge:true});
      const doc = await db.collection('duels').doc(id).get();
      return doc.exists ? doc.data() : null;
    }
    const all = lsGet('pec_duels', {});
    if (!all[id]) return null;
    all[id].res = all[id].res || {};
    all[id].res[key] = result;
    lsSet('pec_duels', all);
    return all[id];
  }
  async function deleteDuel(id){
    if (cloud) { await db.collection('duels').doc(id).delete(); return; }
    const all = lsGet('pec_duels', {}); delete all[id]; lsSet('pec_duels', all);
  }
  async function getAllDuels(){
    if (cloud) { const snap = await db.collection('duels').get(); return snap.docs.map(d => d.data()); }
    return Object.values(lsGet('pec_duels', {}));
  }

  return { init, isCloud: () => cloud, getRoster, saveRoster, removeFromRoster, getRemoved,
           blankStudent, getStudent, saveStudent, deleteStudent, getAllStudents, slug: slugify,
           createDuel, getDuelsFor, saveDuelResult, deleteDuel, getAllDuels,
           createResponse, getAllResponses, getResponsesFor, getPeerMarkable,
           setResponseMark, reopenResponse, addPeerMark, deleteResponse };
})();

// ---- short answer & peer marking maths ----
const SA_SUBMIT_XP = 15;   // XP for handing an answer in (mark XP lands when the teacher marks it)
function peerXp(peerMark, teacherMark){
  const diff = Math.abs(peerMark - teacherMark);
  return diff === 0 ? 30 : diff === 1 ? 15 : diff === 2 ? 5 : 0;
}
function peerVerdict(diff){
  return diff === 0 ? {label:'Spot on — exactly what the teacher gave', color:'var(--good)', emoji:'🎯'}
       : diff === 1 ? {label:'Very close — one mark out',               color:'var(--good)', emoji:'👏'}
       : diff === 2 ? {label:'Not far off — two marks out',             color:'var(--gold)', emoji:'🤏'}
       : {label:diff + ' marks out — re-read the criteria',             color:'var(--bad)',  emoji:'📚'};
}
function ensureSA(s){
  s.sa = s.sa || { count: 0, marks: 0, marksTotal: 0, perTopic: {}, perSub: {}, seen: {}, lastSeen: {}, submitted: 0 };
  if (s.sa.submitted === undefined) s.sa.submitted = s.sa.count || 0;
  return s.sa;
}
function saXpFor(mark, max){
  const xpPerMark = (typeof QUIZ_OPTIONS !== 'undefined' ? QUIZ_OPTIONS.xpPerMark : 10) || 10;
  return mark * xpPerMark + (mark === max && max >= 2 ? 5 : 0);
}
// Credit a teacher-approved mark to the student's record. Called from the dashboard on approval.
// Re-marks apply the difference rather than double-counting.
function applyTeacherMark(student, resp, mark, totalQuestions){
  student.saCredited = student.saCredited || {};
  if (Array.isArray(student.saCredited)) student.saCredited = Object.fromEntries(student.saCredited.map(id => [id, null]));
  const max = resp.max;
  const had = student.saCredited[resp.id];
  const isRemark = had !== undefined && had !== null;
  const delta = isRemark ? mark - had : mark;
  const xpDelta = isRemark ? saXpFor(mark, max) - saXpFor(had, max) : saXpFor(mark, max);
  const sa = ensureSA(student);
  student.xp += xpDelta;
  sa.marks += delta;
  if (!isRemark) { sa.count++; sa.marksTotal += max; sa.seen[resp.qid] = (sa.seen[resp.qid] || 0) + 1; sa.lastSeen[resp.qid] = Date.now(); }
  const pt = sa.perTopic[resp.topic] = sa.perTopic[resp.topic] || [0,0];
  pt[0] += delta; if (!isRemark) pt[1] += max;
  for (const s of (resp.subs || [])) {
    const key = resp.topic + '|' + s;
    const ps = sa.perSub[key] = sa.perSub[key] || [0,0];
    ps[0] += delta; if (!isRemark) ps[1] += max;
  }
  const topics = { [resp.topic]: [mark, max] };
  const subs = {};
  for (const s of (resp.subs || [])) subs[resp.topic + '|' + s] = [mark, max];
  let attempt;
  if (isRemark) {
    attempt = (student.attempts || []).find(a => a.responseId === resp.id);
    if (attempt) { attempt.c = mark; attempt.topics = topics; attempt.subs = subs; attempt.d = Date.now(); }
  }
  if (!attempt) {
    attempt = { d: Date.now(), n: max, c: mark, timeSec: 0, timed: false,
                mode: 'shortanswer', responseId: resp.id, topics, subs };
    student.attempts.push(attempt);
  }
  student.saCredited[resp.id] = mark;
  const badges = evaluateBadges(student, attempt, totalQuestions || 0);
  return {badges, xpDelta, attempt, isRemark};
}
// Attempts that count as "answering" (peer marking is excluded from accuracy/quiz counts).
function answeringAttempts(student){ return (student.attempts || []).filter(a => a.mode !== 'peermark'); }

// ---- shared game maths ----
function levelFromXp(xp){ return Math.floor(xp / 300) + 1; }
function levelProgress(xp){ return xp % 300; }
function levelName(lv){
  const names = ["Rookie","Apprentice","Analyst","Trader","Economist","Adviser","Strategist","Treasurer","Governor","Laureate"];
  return names[Math.min(lv-1, names.length-1)] + (lv > names.length ? " " + (lv - names.length + 1) : "");
}

const BADGES = [
  {id:'first_steps', emoji:'🎯', name:'First Steps',    desc:'Complete your first quiz'},
  {id:'full_section',emoji:'💪', name:'Full Section',   desc:'Complete a 20-question quiz'},
  {id:'sharpshooter',emoji:'🏹', name:'Sharpshooter',   desc:'Score 100% on a quiz of 10+ questions'},
  {id:'streak_5',    emoji:'🔥', name:'On Fire',        desc:'Answer 5 in a row correctly'},
  {id:'streak_10',   emoji:'⚡', name:'Unstoppable',    desc:'Answer 10 in a row correctly'},
  {id:'centurion',   emoji:'💯', name:'Centurion',      desc:'Answer 100 questions in total'},
  {id:'explorer',    emoji:'🗺️', name:'Explorer',       desc:'See 250 different questions from the bank'},
  {id:'intro_master',emoji:'🧭', name:'Foundations Master', desc:'85%+ accuracy over 25+ Introduction to Economics questions'},
  {id:'cb_master',   emoji:'🛒', name:'Consumer & Business Master', desc:'85%+ accuracy over 25+ Consumers and Business questions'},
  {id:'mkt_master',  emoji:'⚖️', name:'Markets Master',  desc:'85%+ accuracy over 25+ Markets questions'},
  {id:'lab_master',  emoji:'👥', name:'Labour Master',   desc:'85%+ accuracy over 25+ Labour Markets questions'},
  {id:'fin_master',  emoji:'💰', name:'Finance Master',  desc:'85%+ accuracy over 25+ Financial Markets questions'},
  {id:'gov_master',  emoji:'🏛️', name:'Government Master', desc:'85%+ accuracy over 25+ Government and the Economy questions'},
  {id:'comeback',    emoji:'🔁', name:'Comeback Kid',   desc:'Score 80%+ on a My Mistakes quiz'},
  {id:'pacer',       emoji:'⏱️', name:'Exam Pacer',     desc:'Finish a timed quiz averaging under 60s a question'},
  {id:'streak_15',   emoji:'🌟', name:'Legendary',      desc:'Answer 15 in a row correctly'},
  {id:'dedication',  emoji:'📅', name:'Dedicated',      desc:'Complete 10 quizzes'},
  {id:'veteran',     emoji:'🎖️', name:'Veteran',        desc:'Complete 25 quizzes'},
  {id:'double_cent', emoji:'🏏', name:'Double Century', desc:'Answer 200 questions in total'},
  {id:'all_rounder', emoji:'🧩', name:'All-Rounder',    desc:'Answer 10+ questions in every topic'},
  {id:'perfectionist',emoji:'👑', name:'Perfectionist', desc:'Score 100% on a 20-question quiz'},
  {id:'clean_slate', emoji:'🧼', name:'Clean Slate',    desc:'Clear every question from My Mistakes'},
  {id:'high_flyer',  emoji:'🚀', name:'High Flyer',     desc:'Reach Level 5'},
  {id:'early_bird',  emoji:'🐦', name:'Early Bird',     desc:'Finish a quiz before 8 am'},
  {id:'night_owl',   emoji:'🦉', name:'Night Owl',      desc:'Finish a quiz after 9 pm'},
  {id:'hard_first',  emoji:'🧗', name:'Challenger',     desc:'Complete your first Hard Mode quiz'},
  {id:'hard_master', emoji:'🧠', name:'Band 6 Brain',   desc:'85%+ accuracy over 25+ Hard Mode questions'},
  // ---- Daily Challenge ----
  {id:'daily_first',  emoji:'📆', name:'Day One',        desc:'Complete your first Daily Challenge'},
  {id:'daily_perfect',emoji:'🌞', name:'Flawless Daily', desc:'Score 5/5 on a Daily Challenge'},
  {id:'daily_streak5',emoji:'🗓️', name:'Regular',        desc:'Play the Daily Challenge 5 days in a row'},
  {id:'daily_streak15',emoji:'🏅',name:'Iron Habit',     desc:'Play the Daily Challenge 15 days in a row'},
  // ---- Survival ----
  {id:'surv_first',  emoji:'💀', name:'Sudden Death',    desc:'Play your first Survival run'},
  {id:'surv_10',     emoji:'🩸', name:'Survivor',        desc:'Reach 10 correct in a Survival run'},
  {id:'surv_25',     emoji:'☠️', name:'Untouchable',     desc:'Reach 25 correct in a Survival run'},
  // ---- Exam Simulation ----
  {id:'exam_first',  emoji:'📄', name:'Sat the Paper',   desc:'Complete an Exam Simulation'},
  {id:'exam_band5',  emoji:'🎓', name:'Band 5 Standard', desc:'Score 80%+ in an Exam Simulation'},
  {id:'exam_band6',  emoji:'🏆', name:'Band 6 Standard', desc:'Score 90%+ in an Exam Simulation'},
  {id:'exam_perfect',emoji:'💯', name:'Full Marks',      desc:'Score 20/20 in an Exam Simulation'},
  // ---- milestones, mastery & habits ----
  {id:'triple_cent', emoji:'🎯', name:'Triple Century',  desc:'Answer 300 questions in total'},
  {id:'marathoner',  emoji:'🏃', name:'Marathoner',      desc:'Answer 500 questions in total'},
  {id:'completionist',emoji:'🧭', name:'Completionist',  desc:'See every question in the bank'},
  {id:'grand_slam',  emoji:'🌐', name:'Grand Slam',      desc:'90%+ accuracy over 25+ questions in every topic'},
  {id:'quick_think', emoji:'⚡', name:'Quick Thinker',   desc:'Finish a timed quiz averaging under 20s a question'},
  {id:'deep_think',  emoji:'🧩', name:'Deep Thinker',    desc:'Answer 5 Hard Mode questions in a row correctly'},
  {id:'scholar',     emoji:'📚', name:'Scholar',         desc:'Reach Level 10'},
  {id:'professor',   emoji:'🧑‍🏫', name:'Professor',      desc:'Reach Level 20'},
  {id:'redemption',  emoji:'♻️', name:'Redemption',      desc:'Clear 50 questions from My Mistakes in total'},
  {id:'weekender',   emoji:'🌅', name:'Weekend Warrior', desc:'Finish a quiz on a Saturday or Sunday'},
  // ---- short answer & peer marking ----
  {id:'sa_first',    emoji:'✍️', name:'In Writing',      desc:'Hand in your first short-answer response'},
  {id:'sa_10',       emoji:'📝', name:'Essayist',        desc:'Have 10 short answers marked by your teacher'},
  {id:'sa_band6',    emoji:'🌟', name:'Full Marks Writer', desc:'Score full marks on a marked short answer of 4+ marks'},
  {id:'peer_first',  emoji:'⚖️', name:'Fair Judge',      desc:'Peer-mark your first answer'},
  {id:'peer_exact',  emoji:'🎯', name:'Marker\'s Eye',   desc:'Match the teacher\'s mark exactly'},
  {id:'peer_10',     emoji:'📋', name:'Marking Centre',  desc:'Peer-mark 10 answers'},
  {id:'peer_sharp',  emoji:'🔍', name:'Chief Examiner',  desc:'Match the teacher exactly 5 times'},
  // ---- duels ----
  {id:'duel_first',  emoji:'🤝', name:'Challenger',      desc:'Finish your first duel'},
  {id:'duel_win',    emoji:'🥊', name:'Duellist',        desc:'Win a duel'},
  {id:'duel_5',      emoji:'👑', name:'Champion',        desc:'Win 5 duels'},
  // ---- concept library: matching, flashcards, definitions ----
  {id:'match_first', emoji:'🔗', name:'Pair Up',         desc:'Finish your first Matching session'},
  {id:'match_clean', emoji:'✨', name:'Clean Sweep',     desc:'Match every pair first try in a session'},
  {id:'match_50',    emoji:'📚', name:'Term Collector',  desc:'Practise 50 different concepts'},
  {id:'match_150',   emoji:'🧠', name:'Walking Glossary',desc:'Practise 150 different concepts'},
  {id:'flash_first', emoji:'🎴', name:'First Review',    desc:'Complete a flashcard session'},
  {id:'flash_100',   emoji:'📇', name:'Card Shark',      desc:'Review 100 flashcards in total'},
  {id:'def_first',   emoji:'📖', name:'By Definition',   desc:'Complete a Definition Quiz'},
  {id:'def_perfect', emoji:'🧮', name:'Word Perfect',    desc:'Score 100% on a 10+ question Definition Quiz'},
  // ---- chain builder & diagram labelling ----
  {id:'chain_first', emoji:'⛓️', name:'First Link',      desc:'Build your first cause-and-effect chain'},
  {id:'chain_clean', emoji:'🔗', name:'Unbroken',        desc:'Build every chain in a session with no wrong steps'},
  {id:'chain_25',    emoji:'🧵', name:'Chain Reaction',  desc:'Build 25 chains correctly'},
  {id:'diag_first',  emoji:'📐', name:'Draughtsman',     desc:'Label your first diagram'},
  {id:'diag_perfect',emoji:'✏️', name:'Fully Labelled',  desc:'Label a diagram with every label first try'},
  {id:'diag_all',    emoji:'🗺️', name:'Cartographer',    desc:'Attempt every diagram in the bank'},
  // ---- syllabus drills ----
  {id:'syl_first',   emoji:'🧠', name:'Dot Point Rookie',desc:'Complete your first Syllabus Drill'},
  {id:'syl_perfect', emoji:'🎯', name:'Syllabus Sniper', desc:'Perfect score on a 10+ round Syllabus Drill'},
  {id:'syl_100',     emoji:'📖', name:'Deep Reader',     desc:'Answer 100 Syllabus Drill rounds'},
  {id:'syl_master',  emoji:'🗂️', name:'Syllabus Master', desc:'85%+ accuracy over 100+ Syllabus Drill rounds'},
  {id:'syl_allgames',emoji:'🕹️', name:'Four of a Kind',  desc:'Play all four Syllabus Drill games'},
];

// Concept-practice modes. They feed XP and the teacher's topic analysis, but are
// deliberately excluded from badges that describe sitting a set of exam questions.
const CONCEPT_MODES = new Set(['matching','flashcards','defquiz','chains','diagrams','syllabus']);
function isConceptMode(mode){ return CONCEPT_MODES.has(mode); }

const ALL_TOPICS = ['Introduction to Economics','Consumers and Business','Markets','Labour Markets','Financial Markets','Government and the Economy'];

function evaluateBadges(student, attempt, totalQuestions){
  const earned = [];
  const has = id => student.badges.includes(id);
  const t = student.totals;
  const topicAcc = (topic) => {
    const p = (t.perTopicQ || t.perTopic)[topic]; return p && p[1] >= 25 ? p[0]/p[1] : 0;
  };
  // Concept modes (matching, flashcards, chains, diagrams, definitions, syllabus
  // drills) earn XP and feed the topic analysis, but must not satisfy badges that
  // describe sitting a set of exam questions.
  const examAttempt = attempt && !isConceptMode(attempt.mode);
  const nQuizzes = answeringAttempts(student).length;   // excludes peer-marking
  const conceptTotal = m => (student.conceptTotals || {})[m] || 0;
  const sylSt = student.syl || {};
  const checks = {
    first_steps: () => nQuizzes >= 1,
    full_section: () => examAttempt && attempt.n >= 20,
    sharpshooter: () => examAttempt && attempt.n >= 10 && attempt.c === attempt.n,
    streak_5:  () => student.bestStreak >= 5,
    streak_10: () => student.bestStreak >= 10,
    centurion: () => t.answered >= 100,
    explorer:  () => Object.keys(student.seen).length >= Math.min(250, totalQuestions),
    intro_master:() => topicAcc('Introduction to Economics') >= 0.85,
    cb_master: () => topicAcc('Consumers and Business') >= 0.85,
    mkt_master:() => topicAcc('Markets') >= 0.85,
    lab_master:() => topicAcc('Labour Markets') >= 0.85,
    fin_master:() => topicAcc('Financial Markets') >= 0.85,
    gov_master:() => topicAcc('Government and the Economy') >= 0.85,
    comeback:  () => attempt && attempt.mode === 'mistakes' && attempt.n > 0 && attempt.c / attempt.n >= 0.8,
    pacer:     () => examAttempt && attempt.timed && attempt.n > 0 && (attempt.timeSec / attempt.n) < 60,
    streak_15: () => student.bestStreak >= 15,
    dedication:() => nQuizzes >= 10,
    veteran:   () => nQuizzes >= 25,
    double_cent:() => t.answered >= 200,
    all_rounder:() => ALL_TOPICS.every(tp => (t.perTopicQ || t.perTopic)[tp] && (t.perTopicQ || t.perTopic)[tp][1] >= 10),
    perfectionist:() => examAttempt && attempt.n >= 20 && attempt.c === attempt.n,
    clean_slate:() => attempt && attempt.mode === 'mistakes' && student.wrong.length === 0,
    high_flyer:() => levelFromXp(student.xp) >= 5,
    early_bird:() => examAttempt && new Date(attempt.d).getHours() < 8,
    night_owl: () => examAttempt && new Date(attempt.d).getHours() >= 21,
    hard_first:() => attempt && attempt.mode === 'hard',
    hard_master:() => t.hard && t.hard[1] >= 25 && t.hard[0] / t.hard[1] >= 0.85,
    // daily
    daily_first: () => attempt && attempt.mode === 'daily',
    daily_perfect: () => attempt && attempt.mode === 'daily' && attempt.n > 0 && attempt.c === attempt.n,
    daily_streak5: () => student.daily && student.daily.streak >= 5,
    daily_streak15:() => student.daily && student.daily.streak >= 15,
    // survival
    surv_first:() => attempt && attempt.mode === 'survival',
    surv_10:   () => student.survival && student.survival.best >= 10,
    surv_25:   () => student.survival && student.survival.best >= 25,
    // exam
    exam_first:  () => attempt && attempt.mode === 'exam',
    exam_band5:  () => attempt && attempt.mode === 'exam' && attempt.n > 0 && attempt.c / attempt.n >= 0.80,
    exam_band6:  () => attempt && attempt.mode === 'exam' && attempt.n > 0 && attempt.c / attempt.n >= 0.90,
    exam_perfect:() => attempt && attempt.mode === 'exam' && attempt.n >= 20 && attempt.c === attempt.n,
    // milestones & mastery
    triple_cent: () => t.answered >= 300,
    marathoner:  () => t.answered >= 500,
    completionist:() => Object.keys(student.seen).length >= totalQuestions,
    grand_slam:  () => ALL_TOPICS.every(tp => { const p = (t.perTopicQ || t.perTopic)[tp]; return p && p[1] >= 25 && p[0]/p[1] >= 0.90; }),
    quick_think: () => examAttempt && attempt.timed && attempt.n >= 5 && (attempt.timeSec / attempt.n) < 20,
    deep_think:  () => (student.hardStreak || 0) >= 5,
    scholar:     () => levelFromXp(student.xp) >= 10,
    professor:   () => levelFromXp(student.xp) >= 20,
    redemption:  () => (t.cleared || 0) >= 50,
    weekender:   () => examAttempt && [0,6].includes(new Date(attempt.d).getDay()),
    // short answer & peer marking
    sa_first:  () => (student.sa && student.sa.submitted >= 1) || (attempt && attempt.mode === 'shortanswer'),
    sa_10:     () => student.sa && student.sa.count >= 10,
    sa_band6:  () => attempt && attempt.mode === 'shortanswer' && attempt.n >= 4 && attempt.c === attempt.n,
    peer_first:() => (student.peer && student.peer.count) >= 1,
    peer_exact:() => (student.peer && student.peer.exact) >= 1,
    peer_10:   () => (student.peer && student.peer.count) >= 10,
    peer_sharp:() => (student.peer && student.peer.exact) >= 5,
    // duels
    duel_first:() => ((student.duels||{}).w + (student.duels||{}).l + (student.duels||{}).d) >= 1,
    duel_win:  () => (student.duels && student.duels.w) >= 1,
    duel_5:    () => (student.duels && student.duels.w) >= 5,
    // matching / flashcards / definitions
    match_first:() => attempt && attempt.mode === 'matching',
    match_clean:() => attempt && attempt.mode === 'matching' && attempt.n > 0 && attempt.c === attempt.n,
    match_50:  () => Object.keys(student.terms || {}).length >= 50,
    match_150: () => Object.keys(student.terms || {}).length >= 150,
    flash_first:() => attempt && attempt.mode === 'flashcards',
    flash_100: () => conceptTotal('flashcards') >= 100,
    def_first: () => attempt && attempt.mode === 'defquiz',
    def_perfect:() => attempt && attempt.mode === 'defquiz' && attempt.n >= 10 && attempt.c === attempt.n,
    // chains & diagrams
    chain_first:() => attempt && attempt.mode === 'chains',
    chain_clean:() => attempt && attempt.mode === 'chains' && attempt.n > 0 && attempt.c === attempt.n,
    chain_25:  () => conceptTotal('chains') >= 25,
    diag_first:() => attempt && attempt.mode === 'diagrams',
    diag_perfect:() => attempt && attempt.mode === 'diagrams' && attempt.perfectDiagram === true,
    diag_all:  () => typeof DIAGRAMS !== 'undefined' &&
                     Object.keys(student.diagrams || {}).length >= DIAGRAMS.length,
    // syllabus drills
    syl_first: () => attempt && attempt.mode === 'syllabus',
    syl_perfect:() => attempt && attempt.mode === 'syllabus' && attempt.n >= 10 && attempt.c === attempt.n,
    syl_100:   () => (sylSt.rounds || 0) >= 100,
    syl_master:() => (sylSt.rounds || 0) >= 100 && (sylSt.correct || 0) / (sylSt.rounds || 1) >= 0.85,
    syl_allgames:() => Object.keys(sylSt.perGame || {}).length >= 4,
  };
  for (const b of BADGES) {
    if (!has(b.id) && checks[b.id] && checks[b.id]()) { student.badges.push(b.id); earned.push(b); }
  }
  return earned;
}

// Duel: compare two results — more correct wins, ties broken by the faster time.
function duelOutcome(mine, theirs){
  if (!mine || !theirs) return 'pending';
  if (mine.c !== theirs.c) return mine.c > theirs.c ? 'win' : 'loss';
  if (mine.timeSec !== theirs.timeSec) return mine.timeSec < theirs.timeSec ? 'win' : 'loss';
  return 'draw';
}

// ---- seeded randomness (identical picks for every student on a given day/duel) ----
function seedFrom(str){
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function mulberry32(seed){
  let a = seed >>> 0;
  return function(){
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
// Deterministic sample of n items — same seed always yields the same list, in the same order.
function seededPick(pool, n, seedStr){
  const rnd = mulberry32(seedFrom(seedStr));
  const arr = pool.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, Math.min(n, arr.length));
}
function dateKey(d){
  const t = d ? new Date(d) : new Date();
  return t.getFullYear() + '-' + String(t.getMonth()+1).padStart(2,'0') + '-' + String(t.getDate()).padStart(2,'0');
}
// Survival: sudden death, reward deepens with the run. 10,10,12,12,14… capped at 50.
function survivalXp(index){
  const base = (typeof QUIZ_OPTIONS !== 'undefined' ? QUIZ_OPTIONS.xpPerCorrect : 10);
  return Math.min(base + Math.floor(index / 2) * 2, 50);
}
// Exam Simulation: indicative HSC band from a Section I percentage.
function bandFromPct(pct){
  if (pct >= 90) return {band:'Band 6', desc:'Outstanding', color:'var(--good)'};
  if (pct >= 80) return {band:'Band 5', desc:'High',        color:'var(--good)'};
  if (pct >= 70) return {band:'Band 4', desc:'Sound+',      color:'var(--gold)'};
  if (pct >= 60) return {band:'Band 3', desc:'Sound',       color:'var(--gold)'};
  if (pct >= 50) return {band:'Band 2', desc:'Basic',       color:'var(--bad)'};
  return {band:'Band 1', desc:'Elementary', color:'var(--bad)'};
}
