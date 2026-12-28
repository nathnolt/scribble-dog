/*
  The title screen: the dog walks along and the letters of the name come in,
  dance and sing.
*/

// Makes a run for the title screen. `live` means with sound.
function newTitleRun(live) {
  // 1. Keep the same opening when only the sound was switched on.
  const same = run?.title && opening && (!opt.opn || OPENINGS[opt.opn - 1] === opening);
  if (!same) pickOpening();
  // 2. A normal run, but with our own song.
  const r = fullSpeed(() => newRun(GAMES[cur], 1, 1, live ? 'prev' : 'demo'));
  r.title = 1;
  r.main = 8;
  r.spb = opening.spb;
  r.end = 8 + 128 * 60;
  // 3. The music.
  r.mus = {
    id: 'open ' + opening.name,
    ev: opening.ev,
    pr: [],
    bk: {
      set: { soft: 'soft', ska: 'live', march: 'live' }[opening.band] || 'big',
      duck: 0.16,
      sweep: 0,
      room: opening.band === 'soft' ? 2 : 1.4,
      v: opening.v || 0.54,
      tail: 1.8,
    },
    root: 53 + opening.k,
    pent: PENTATONIC.maj,
    sw: 0.3,
  };
  // 4. No steps, but things that the dog meets.
  r.notes = [];
  r.cues = [];
  r.ci = 0;
  r.heat = 0;
  r.s.px = chosenSpeed() || 470;
  const KEY = { U, D, L, R };
  // 5. Read the list of the opening: at which beats, and what.
  const W = opening.meet
    .split(' ')
    .map((d, i) => [[34, 38, 42, 46, 50, 52, 54, 58, 62][i], [...d].map((c) => KEY[c])]);
  W.push([127, [U]]);
  // 6. The same again for each round of the song.
  for (let k = 0; k < 60; k++) {
    W.forEach(([b, d], i) =>
      r.n(8 + k * 128 + b, d[0], { c: (i + k) % 5, ...(d[1] !== undefined ? { pair: d } : {}) }),
    );
  }
  if (live) {
    // 7.A With sound: start the clock of the music.
    newMusicOutput(0.8);
    clockOffset = null;
    frozen = ac.currentTime;
    r.t0 = ac.currentTime + 0.15 - 8 * r.spb;
    r.step = 32;
    r.from0 = 8;
  } else {
    // 7.B Without: just the clock of the computer.
    r.t0 = now() - 8 * r.spb;
  }
  // 8. When did the letters start to come in?
  r.born = same ? run.born : now();
  r.fresh = !same;
  return r;
}

// The letters, as lines on a field of 60 by 90.
const LETTERS = {
  S: [[54, 14], [30, 0], [6, 16], [12, 38], [46, 50], [54, 72], [30, 90], [4, 76]],
  C: [[56, 18], [34, 0], [8, 18], [2, 46], [10, 76], [34, 90], [57, 74]],
  R: [[6, 90], [6, 2], [40, 4], [54, 24], [40, 44], [8, 48], [56, 90]],
  I: [[8, 0], [8, 90]],
  B: [[6, 48], [40, 45], [50, 22], [36, 2], [6, 2], [6, 90], [44, 88], [58, 68], [40, 46]],
  L: [[6, 0], [6, 90], [48, 86]],
  E: [[50, 2], [6, 4], [6, 46], [42, 44], [6, 46], [6, 90], [52, 86]],
  D: [[6, 90], [6, 2], [36, 6], [56, 30], [54, 62], [34, 86], [6, 90]],
  O: [[30, 0], [6, 20], [2, 52], [16, 84], [40, 88], [58, 60], [54, 22], [30, 0]],
  G: [[56, 16], [32, 0], [8, 18], [2, 50], [14, 82], [40, 88], [56, 70], [56, 50], [34, 50]],
};

// The name of the game: for every letter its line, its width, how long the line is, and its place.
const TITLE = (() => {
  // 1. Put them next to each other.
  let x = 0;
  const a = [];
  [...'SCRIBBLE DOG'].forEach((c, i) => {
    if (c === ' ') {
      x += 36;
      return;
    }
    // 1.1 The line of this letter.
    const p = LETTERS[c];
    const w = max(...p.map((q) => q[0])) + 2;
    // 1.2 How long is it? That is for the pen that writes it.
    let l = 0;
    p.forEach((q, j) => {
      if (j) l += Math.hypot(q[0] - p[j - 1][0], q[1] - p[j - 1][1]);
    });
    a.push({ p, w, l, x: x + w / 2, g: i < 5 ? 0 : i < 8 ? 1 : 2 });
    x += w + 33;
  });
  // 2. Put the whole word in the middle.
  a.forEach((q) => (q.x -= (x - 33) / 2));
  return a;
})();

// Called for every picture: who sings now, and how does the dog dance?
function updateTitle(r, b) {
  // 1. Where are we in the song?
  const s = r.s;
  const m = (((b - 8) % 128) + 128) % 128;
  const sec = b < 8 ? 0 : m >> 5;
  const at = topMenu();
  r.m = m;
  // 2. Which voices do we hear?
  r.vox = b < 8 || choosing() ? [] : opening.vox.filter((v) => m >= v.b - 0.02 && m < v.b + v.d + 1.6);
  const n = r.vox.filter((v) => m < v.b + v.d).pop();
  // 3. The dog dances, howls and sings along.
  if (!s.pz) s.px = chosenSpeed() || 470;
  s.h = 8;
  s.dance = choosing() ? 0 : sec === 1 ? 1 : n?.how ? 2 : 1;
  s.sing = n && !n.hum ? now() + 0.05 : 0;
  // 4. The sound was switched on: start again with music.
  if (r.kind === 'demo' && titleMusic() && mode === 'levels') preview();
}
