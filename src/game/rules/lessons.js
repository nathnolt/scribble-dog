/*
  Short lessons before a song: first with the arrows on screen, then without.
*/

// Puts the notes of one lesson in the run, starting at beat P.
function startLesson(r, P) {
  // 1. The text and the notes of this lesson.
  const g = r.g;
  const l = r.les[r.li];
  const h = g.lead || 0;
  const a = r.notes.length;
  // 2. The first time with arrows, the second time without.
  r.help = r.ph === 0 || opt.help;
  r.cap = l[0];
  r.lud = l[2];
  r.sub = r.ph ? 'Now without the arrows' : 'With arrows';
  // 3. Add the notes.
  [...l[1]].forEach((t, i) => g.put(r, t, P + h + i * 4, true));
  // 4. Remember when it ends and which notes belong to it.
  r.q = { P, b: 8, ns: r.notes.slice(a) };
  tidy(r);
}

// Writes down that the player knows these moves.
const markLearned = (r) => {
  // 1. The career has its own list.
  if (r.cs) return learnMoves(r);
  // 2. Mark each lesson that was shown.
  for (let i = 0; i <= min(3, r.lv); i++) {
    if ((!r.g.skip || !r.g.skip(i, r.lv)) && !(r.df === 0 && i === 2)) taught[r.g.id + i] = 1;
  }
  save('taught', taught);
};

// Checks if a lesson is over, and what comes next.
function lessonTick(r, b) {
  const q = r.q;
  // 1. Not over yet.
  if (b < q.P + (r.g.lead || 0) + q.b - 1 + 0) return;
  // 2. Were all notes hit?
  const ok = q.ns.length && q.ns.every((n) => n.hit > 0);
  const nx = q.P + (r.g.lead || 0) + q.b;
  // 3. One more try done.
  r.try++;
  if (ok) {
    // 4.A All good: cheer, and go on.
    r.pop.push({ b, t: r.ph ? 'Got it!' : 'Nice!', q: 2 });
    r.snd(shine);
    r.ph++;
    r.try = 0;
  } else if (r.try >= 2 && r.ph === 1) {
    // 4.B Twice wrong without arrows: show the arrows again.
    r.ph = 0;
  }
  // 5. Both halves done, or tried often enough: next lesson.
  if (r.ph > 1 || r.try >= 5) {
    r.li++;
    r.ph = 0;
    r.try = 0;
  }
  // 6. That was the last one.
  if (r.li >= r.les.length) {
    r.les = null;
    r.help = opt.help;
    // 6.1 In practice we stop here.
    if (r.kind === 'prac') {
      r.end = b;
      r.cap = 'That is all of them';
      r.main = NEVER;
      return;
    }
    // 6.2 Otherwise the real song starts.
    markLearned(r);
    placeSong(r, nx + 4);
    r.cap = 'Here we go. No arrows now: watch and listen';
    r.sub = '';
    return;
  }
  // 7. Show the next lesson (or the same one again).
  startLesson(r, nx);
}
