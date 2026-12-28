/*
  How far the player is in the career.
*/

// What is saved: which steps were done, the best score, which were skipped, and which moves were
// learned.
const career = (() => {
  // 1. Read it.
  const c = { done: [], pct: [], skip: [], seen: {}, ...load('career2', {}) };
  const old = load('career', null);
  // 2. The first version of the career had other steps: give players from then a fair place in this one.
  if (!c.moved) {
    c.moved = 1;
    const n = old ? old.done.filter(Boolean).length : 0;
    // 2.1 Old step n is about new chapter k.
    const k = [0, 0, 0, 2, 3, 4, 6, 7, 8, 9, 10, 10, 11, 11, 12, 12, 12, 13, 14, 14, 15, 15, 16, 16, 17][
      min(24, n)
    ];
    // 2.2 Count the steps before that as done.
    for (let i = 0; i < k * TIERS; i++) {
      if (i % TIERS <= PASS_STEP) c.skip[i] = 1;
    }
    // 2.3 And the moves as learned.
    for (const x of CAREER.slice(0, k * TIERS)) {
      for (const m of x.nw) {
        c.seen[m] = 1;
      }
    }
    c.from = k;
  }
  return c;
})();

// Saves it.
const saveCareer = () => save('career2', career);

// Was this step done (or skipped)?
const stepDone = (i) => !!(career.done[i] || career.skip[i]);

// May this chapter be played?
const chapterOpen = (c) => c === 0 || stepDone((c - 1) * TIERS + PASS_STEP);

// May this step be played?
const stepOpen = (i) => chapterOpen(Math.floor(i / TIERS)) && (i % TIERS === 0 || stepDone(i - 1));

// Was enough of this chapter done?
const chapterDone = (c) => stepDone(c * TIERS + PASS_STEP);

// The step to play next.
const nextStep = () => {
  // 1. The first one that is needed to open more.
  for (let c = 0; c < CHAPTERS.length; c++) {
    if (chapterOpen(c) && !chapterDone(c)) {
      for (let t = 0; t <= PASS_STEP; t++) {
        if (!stepDone(c * TIERS + t)) return c * TIERS + t;
      }
    }
  }
  // 2. Otherwise any that is not done yet.
  for (let i = 0; i < CAREER.length; i++) {
    if (!career.done[i]) return i;
  }
  return -1;
};

// How many chapters are done?
const chaptersDone = () => {
  let n = 0;
  // 1. Count them.
  for (let c = 0; c < CHAPTERS.length; c++) {
    n += chapterDone(c) ? 1 : 0;
  }
  return n;
};

// Three stars as text.
const starText = (n) => (n ? '★'.repeat(n) + '☆'.repeat(3 - n) : '');

// The name of a step.
const stepName = (i) => `${CAREER[i].ch + 1}. ${CAREER[i].name}, ${STEP_NAMES[CAREER[i].t].toLowerCase()}`;

// How busy a step is, in words.
const paceText = (v) =>
  v < 0.95 ? `one press in ${(1 / v).toFixed(1)} seconds` : `${v.toFixed(1)} presses a second`;

// The lessons for the moves that this step uses and the player doesn't know.
const lessonsFor = (g, c) =>
  c.learn
    .filter((m) => !career.seen[m] && (m.length === 1 || opt.dbl))
    .map((m) =>
      m === '8'
        ? ['Quick pairs: also press between two beats', 'ee']
        : m.length === 1
          ? g.les[0][ARROW_LESSON[m]]
          : g.les[2][PAIR_KEYS.indexOf(m)],
    );

// Remembers that they were learned.
function learnMoves(r) {
  // 1. Mark each move.
  for (const m of r.cs.learn) {
    career.seen[m] = 1;
  }
  saveCareer();
  // 2. Practice and Quick play don't have to explain them again either.
  if (r.cs.one.length === 4) taught.rib0 = taught.rib1 = 1;
  if (r.cs.two.length === 6) taught.rib2 = taught.rib3 = 1;
  save('taught', taught);
}

// The step that the player tries in order to skip ahead (-1 = none).
let skipTest = -1;

// A step of the career was finished with this score.
function finishStep(r, pct) {
  const i = r.car;
  const c = r.cs;
  // 1. He tried to skip ahead, but it was not good enough yet: only remember the score.
  if (skipTest === i && pct < TWO_STARS && !stepOpen(i)) {
    career.pct[i] = max(career.pct[i] || 0, Math.floor(pct));
    saveCareer();
    return;
  }
  // 2. It was good enough: everything before it counts as skipped.
  if (skipTest === i) {
    for (let k = i - 1; k >= c.ch * TIERS; k--) {
      if (!career.done[k]) career.skip[k] = 1;
    }
  }
  // 3. Stars: 1 for the end, 2 from 80%, 3 from 95% at full speed.
  career.done[i] = max(career.done[i] || 0, pct >= 95 && r.rate >= 1 ? 3 : pct >= 80 ? 2 : 1);
  // 4. Save the best score.
  career.pct[i] = max(career.pct[i] || 0, Math.floor(pct));
  saveCareer();
}
