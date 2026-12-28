/*
  A "run" is one song that is being played, from the first beat until the end.
  newRun() makes it, and most other files read or change it. The names of its
  fields are short because they are used everywhere:

    g, lv, df      the game, which built-in tune, and the difficulty (0 to 5)
    kind           "demo" or "prev" (the dog plays by himself in the menu),
                   "stat" (only to count notes), "prac" (lessons), or undefined
    demo           nobody is playing: no score and no sounds
    cs, car        the step of the career, and its number
    own            the player's own mix or an exercise
    song, mus      an opened song file, or the built-in tune
    t0, spb        when beat 0 is, and how many seconds a beat takes
    main, end      the beat on which the song starts, and its last beat
    notes          all steps: b = beat, dir = arrow, pair = two arrows at once,
                   hit = the result (2 perfect, 1 great, 0.5 good, -1 missed),
                   live = it counts for the score
    cues           sounds that have to be played on a certain beat
    p, gt, o, m    how many times perfect, great, good, missed
    errs, tm       how early or late each press was
    streak, bestS  the combo now, and the best one
    life, heat     how full the bar is, and how wild the page looks (0 to 1)
    les, li, ph    the lessons, which one, and which half (with or without arrows)
    s              what the drawing code remembers about this run
*/

// The steps of songs that were shown in the menu not long ago, so that going back to one is instant.
const CHARTS = new Map();

// When the song lab looks at a song, it puts a list here and the code below writes down why each note
// was kept or left out.
let LAB = null;

// Makes a run and puts all the steps in it.
function newRun(g, lv, df, kind, song, car1) {
  // 1. A step of the career decides the tune and the difficulty by itself.
  const cs = car1 === undefined ? null : CAREER[car1];
  if (cs) {
    lv = cs.lv;
    df = cs.df;
  }
  // 2. The line of the built-in tune, and the mix of notes if there is a special one.
  const L0 = g.lv[lv] || g.lv[0];
  const own = cs
    ? { ...cs.rec, d: opt.dbl ? cs.rec.d : 0 }
    : df === 5
      ? drillRecipe(currentDrill())
      : df === 4
        ? ownMix(ownKey(song, lv))
        : null;
  // 3. The speed.
  const rate = song ? song.rate || 1 : chosenRate();
  const bpm = song ? song.bpm : Math.round(L0[4] * (cs ? cs.tempo : TEMPO[df])) * rate;
  // 4. The run itself. See the list at the top of this file.
  const r = {
    g,
    lv,
    df,
    kind,
    demo: kind === 'demo' || kind === 'prev' || kind === 'stat',
    seed: lv * 97 + df * 13 + g.id.length * 7 + 5,
    spb: 60 / bpm,
    notes: [],
    cues: [],
    ci: 0,
    main: NEVER,
    end: NEVER,
    s: {},
    p: 0,
    o: 0,
    gt: 0,
    m: 0,
    errs: [],
    tm: [],
    st: [],
    streak: 0,
    bestS: 0,
    score: 0,
    pop: [],
    step: 0,
    t0: now(),
    song,
    car: car1,
    cs,
    own,
    oid: own && !cs ? JSON.stringify(own) : '',
    dk: opt.dmix + '.' + opt.dset,
    ft: own ? own.f || 0 : opt.foot ? opt.foot - 1 : [0, 0, 1, 2][df] || 0,
    rate,
    mus: song
      ? {
          ...composeTune(g.id + lv, L0),
          root: 48 + (song.key.root + (song.key.root > 8 ? -12 : 0)),
          pent: PENTATONIC[song.key.minor ? 'min' : 'maj'],
          sw: 0,
        }
      : composeTune(g.id + lv, L0),
    sky: [L0[7], L0[8]],
    R: seededRandom(lv * 97 + df * 13 + g.id.length * 7 + 5),
    help: opt.help,
    cap: '',
    sub: '',
    foot: 0,
    last: -1,
    life: 0.5,
    lh: [],
    fx2: [],
    rings: [],
    total: 0,
  };
  // 5. Helpers: r.n() adds a step, r.cue() a sound on a beat, r.snd() plays something now.
  r.n = (b, dir, x = {}) => {
    const n = { b, dir, ...x };
    r.notes.push(n);
    return n;
  };
  r.cue = (b, f) => r.cues.push([b, f]);
  r.snd = (f) => {
    if (!r.demo) f(ac.currentTime);
  };
  // 6. r.pc(i) is the i-th note that sounds good in this song.
  const pt = r.mus.pent;
  r.pc = (i, o = 0) => r.mus.root + 12 + 12 * (o + Math.floor(i / 5)) + pt[((i % 5) + 5) % 5];
  // 7. r.dir() chooses the next arrow for a lesson: left foot, right foot, and sometimes up or down.
  r.dir = (ud) => {
    // 7.1 The other foot than last time.
    r.foot ^= 1;
    // 7.2 What can it do? Not the same arrow twice.
    const o = (r.foot ? [R] : [L]).concat(r.R() < (r.lud ?? ud) ? [U, D] : []).filter((d) => d !== r.last);
    r.last = o.length ? o[Math.floor(r.R() * o.length)] : r.foot ? R : L;
    return r.last;
  };
  // 8. Let the game itself set up what it needs.
  if (g.init) g.init(r);
  if (r.demo) {
    // 9.A Nobody plays: put in the steps, or take them from last time.
    // 9.A.1 A name for this exact choice of song and settings.
    const ck = LAB
      ? 0
      : [
          g.id,
          song ? song.sid + '.' + song.bpm : lv,
          df,
          opt.gap,
          opt.dbl,
          +opt.jump,
          car1,
          r.ft,
          r.dk,
          opt.spd,
          r.oid,
          rate,
        ].join('|');
    const m = ck && CHARTS.get(ck);
    if (m) {
      // 9.A.2.A We made it before: copy it.
      Object.assign(r, m.r);
      r.notes = m.notes.map((n) => ({ ...n }));
      r.s.px = m.px;
      r.s.apx = m.apx;
      r.cues = [];
    } else {
      // 9.A.2.B Make it now.
      placeSong(r, 4);
      // 9.A.2.B.1 And remember it. Keep twelve at most.
      if (ck) {
        CHARTS.set(ck, {
          r: { main: r.main, end: r.end, total: r.total, help: r.help },
          notes: r.notes.map((n) => ({ ...n })),
          px: r.s.px,
          apx: r.s.apx,
        });
        if (CHARTS.size > 12) CHARTS.delete(CHARTS.keys().next().value);
      }
    }
    // 9.A.3 Start three beats before the first beat.
    r.t0 = now() - 3 * r.spb;
  } else {
    // 9.B Somebody plays.
    // 9.B.1 Which lessons go first? Only new things in the career, or everything in practice.
    const no = (i) => (g.skip && g.skip(i, lv)) || (df === 0 && i === 2 && kind !== 'prac');
    const all = cs
      ? opt.noex
        ? []
        : lessonsFor(g, cs)
      : kind !== 'prac'
        ? []
        : g.les.slice(0, lv + 1).flatMap((l, i) => (no(i) ? [] : l));
    if (all.length) {
      // 9.B.2.A Start with the first lesson.
      r.les = all;
      r.li = 0;
      r.ph = 0;
      r.try = 0;
      startLesson(r, 4);
    } else {
      // 9.B.2.B No lessons: start the song.
      placeSong(r, 6);
    }
  }
  return r;
}

// Puts notes and sounds in order of time. Sounds that were already played are dropped.
function tidy(r) {
  // 1. The notes.
  r.notes.sort((a, b) => a.b - b.b);
  // 2. The sounds.
  r.cues = r.cues.slice(r.ci).sort((a, b) => a[0] - b[0]);
  r.ci = 0;
}
