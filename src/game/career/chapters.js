/*
  The career: chapters of five steps each. Every chapter teaches one new thing,
  and then gets a bit busier. The songs and the mix of notes for each step are
  worked out from the table below.
*/

// The four parts, and with which chapter they start.
const CAREER_PARTS = [[0, 'First walk'], [6, 'Two at once'], [11, 'Between the beats'], [17, 'Top dog']];

// The chapters: name, what it is about, which new arrows come in at each step, the tempo, presses per
// second for each step, and what is special (half = only every other beat, rep = same arrow again, m1
// and m2 = notes between the beats, d = doubles, a, t, f, cr = footwork).
const CHAPTERS = [
  [
    'Holes and balloons',
    'Two arrows, and lots of time',
    ['U R'],
    88,
    [0.36, 0.41, 0.46, 0.52, 0.58],
    { half: 1 },
  ],
  ['Digging', 'One more arrow: ▼', ['D'], 90, [0.38, 0.44, 0.5, 0.56, 0.64], { half: 1 }],
  ['Bees', 'One more arrow: ◀', ['L'], 92, [0.4, 0.46, 0.53, 0.6, 0.68], { half: 1 }],
  ['All four arrows', 'Nothing new, just a bit more', [], 98, [0.5, 0.57, 0.64, 0.72, 0.8], { half: 1 }],
  [
    'Same arrow again',
    'The same arrow two or three times',
    [],
    96,
    [0.55, 0.62, 0.7, 0.78, 0.88],
    {
      rep: [[2, 2], [2, 2], [2, 3], [2, 3], [3, 4]],
    },
  ],
  ['On the beat', 'Closer together, up to every beat', [], 98, [0.62, 0.72, 0.84, 1, 1.2], {}],
  [
    'Balloon and bee',
    'Your first double: ◀ ▶',
    ['LR'],
    98,
    [0.55, 0.63, 0.73, 0.85, 1],
    { d: [16, 16, 8, 8, 8] },
  ],
  [
    'Treasure in a pit',
    'A second double: ▲ ▼',
    ['UD'],
    100,
    [0.6, 0.69, 0.8, 0.92, 1.08],
    { d: [16, 16, 8, 8, 8] },
  ],
  [
    'Up in the air',
    'Doubles with ▲ in them',
    ['UR', 'UL'],
    102,
    [0.65, 0.75, 0.87, 1, 1.16],
    { d: [16, 16, 8, 8, 8] },
  ],
  [
    'Down in the sand',
    'Doubles with ▼ in them',
    ['DR', 'DL'],
    104,
    [0.7, 0.81, 0.94, 1.08, 1.24],
    { d: [16, 16, 8, 8, 8] },
  ],
  [
    'After a double',
    'Your feet have to move on',
    [],
    106,
    [0.78, 0.9, 1.04, 1.2, 1.36],
    { d: [16, 8, 8, 8, 4], a: [6, 1.1, 0.3, -0.6, -1.2] },
  ],
  [
    'Quick pairs',
    'Now and then an arrow between two beats',
    ['8'],
    100,
    [0.8, 0.92, 1.06, 1.22, 1.4],
    { m1: [0.09, 0.125, 0.17, 0.22, 0.28], d: [0, 0, 16, 16, 16] },
  ],
  [
    'A steady walk',
    'Every beat, and faster music',
    [],
    122,
    [1.05, 1.22, 1.4, 1.6, 1.85],
    { d: [0, 16, 16, 16, 8], m1: [0, 0, 0.03, 0.06, 0.08] },
  ],
  [
    'Turn sideways',
    'One foot on ▲ or ▼, your body turns',
    [],
    116,
    [1.1, 1.26, 1.45, 1.66, 1.9],
    { f: 1, t: [-0.2, -0.3, -0.38, -0.45, -0.55], m1: [0, 0, 0.06, 0.1, 0.15], d: [0, 0, 16, 16, 8] },
  ],
  [
    'More quick pairs',
    'Longer rows of quick arrows',
    [],
    110,
    [1.25, 1.45, 1.66, 1.9, 2.2],
    { m1: [0.2, 0.28, 0.36, 0.46, 0.6], d: [0, 16, 16, 16, 8] },
  ],
  [
    'Off the beat',
    'Between the beats, with nothing on the beat',
    [],
    108,
    [1.2, 1.4, 1.62, 1.86, 2.1],
    { m1: [0.18, 0.28, 0.4, 0.5, 0.62], off: 1, d: [0, 0, 16, 16, 16] },
  ],
  [
    'Quick and double',
    'Quick arrows and doubles together',
    [],
    118,
    [1.5, 1.72, 1.98, 2.28, 2.6],
    { m1: [0.2, 0.28, 0.38, 0.48, 0.6], d: [16, 8, 8, 4, 4], f: [0, 1, 1, 1, 1] },
  ],
  [
    'Four in a beat',
    'Very quick ones, in slow songs',
    [],
    90,
    [1.5, 1.75, 2, 2.3, 2.65],
    { m1: [0.35, 0.42, 0.5, 0.55, 0.6], m2: [0.09, 0.14, 0.22, 0.33, 0.46], d: [0, 16, 16, 16, 8] },
  ],
  [
    'Crossed legs',
    '◀ ▼ ▶ with left, right, left',
    [],
    122,
    [1.6, 1.85, 2.12, 2.45, 2.8],
    { f: 1, cr: [0.05, 0.08, 0.12, 0.16, 0.21], m1: [0.15, 0.22, 0.3, 0.4, 0.52], d: [0, 16, 16, 16, 8] },
  ],
  [
    'Everything',
    'All of it, step by step',
    [],
    132,
    [2, 2.35, 2.75, 3.25, 3.9],
    {
      m1: [0.25, 0.34, 0.44, 0.56, 0.7],
      m2: [0, 0.09, 0.12, 0.17, 0.26],
      d: [8, 8, 8, 4, 4],
      f: 1,
      cr: [0.04, 0.05, 0.06, 0.08, 0.1],
    },
  ],
];

// Short names for the pairs and the arrows, in the order of PAIRS and of the lessons.
const PAIR_KEYS = ['UR', 'DL', 'UL', 'DR', 'LR', 'UD'];
const ARROW_LESSON = { U: 0, D: 1, R: 2, L: 3 };

// What each arrow is in the game.
const MOVE_NAMES = {
  U: 'holes ▲',
  D: 'digging ▼',
  R: 'balloons ▶',
  L: 'bees ◀',
  DR: 'a balloon on the ground ▼ ▶',
  UR: 'a balloon up high ▲ ▶',
  UD: 'treasure in a pit ▲ ▼',
  LR: 'a balloon and a bee ◀ ▶',
  DL: 'a bee in the sand ▼ ◀',
  UL: 'a hornet from the top ▲ ◀',
  8: 'quick pairs',
};

// Steps in a chapter, how many you need to open the next chapter, and the score for two stars.
const TIERS = 5;
const PASS_STEP = 2;
const TWO_STARS = 85;

// All steps of all chapters, worked out from the table.
const CAREER = (() => {
  // 1. The steps, how often each tune was used, and what the player has learned so far.
  const o = [];
  const use = Array(24).fill(0);
  const last = Array(24).fill(-99);
  const tunes = ribbon.lv;
  const one = [];
  const two = [];
  // 2. Styles with swing are harder when there are quick notes.
  const sw = { swing: 0.3, lofi: 0.28, reggae: 0.22, funk: 0.14, brk: 0.1 };
  // 3. Go through the chapters and their five steps.
  CHAPTERS.forEach(([name, what, nw, bpm, rate, x], ch) => {
    for (let t = 0; t < TIERS; t++) {
      // 3.1 at() reads a value that can be one for all steps, or a list.
      const i = o.length;
      const at = (v, n = 0) => (Array.isArray(v) ? (v[t] ?? n) : (v ?? n));
      // 3.2 What is new here, and how fast do we want it?
      const nu = (nw[t] || '').split(' ').filter(Boolean);
      const want = bpm * (1 + 0.02 * (t - 1));
      // 3.3 Add it to what the player knows.
      for (const m of nu) {
        if (m.length === 2) {
          two.push(m);
        } else if (m !== '8') {
          one.push(m);
        }
      }
      // 3.4 Everything that is new in this chapter.
      const fresh = nw
        .slice(0, t + 1)
        .join(' ')
        .split(' ')
        .filter((m) => m && m !== '8');
      // 3.5 Look for the tune that fits best: the right tempo, and not used too often or too recently.
      let lv = 0;
      let best = 1e9;
      tunes.forEach((l, k) => {
        const d = abs(Math.log(l[4] / want));
        const c =
          d * 9 +
          max(0, d - 0.14) * 60 +
          use[k] * 0.45 +
          max(0, 9 - (i - last[k])) * 1.2 +
          (x.m2 ? (sw[l[1]] || 0) * 20 : 0) +
          (i === 0 && k ? 9 : 0);
        if (c < best) {
          best = c;
          lv = k;
        }
      });
      // 3.6 Remember that we used it.
      use[lv]++;
      last[lv] = i;
      // 3.7 Play it a bit faster or slower to get the exact tempo.
      const tempo = clamp(want / tunes[lv][4], 0.84, 1.14);
      const b = tunes[lv][4] * tempo;
      // 3.8 How many steps on the beat, on the half beat and in between.
      const m1 = at(x.m1);
      const m2 = at(x.m2);
      const half = x.half && (rate[t] * 60) / b <= 0.5 ? 1 : 0;
      const m0 = clamp((rate[t] * 60) / b - m1 - m2, x.off ? 0.2 : 0.12, 1);
      // 3.9 Which pairs? The new ones come more often.
      const P = (k) => PAIRS[PAIR_KEYS.indexOf(k)];
      const fd = fresh.filter((m) => m.length === 2);
      const bag = !two.length
        ? []
        : t === 0 && fd.length
          ? fd.map(P)
          : t === 1 && fd.length
            ? [...fd, ...fd, ...two.filter((m) => !fd.includes(m)).slice(-2)].map(P)
            : two.map(P);
      const D3 = { U, D, L, R };
      // 3.10 The recipe for the steps.
      const rec = {
        mix: [m0, m1, m2],
        half,
        off: x.off && t > 1 ? 1 : 0,
        d: two.length ? at(x.d) : 0,
        pg: clamp(0.75 - 0.02 * ch - 0.03 * t, 0.3, 0.75),
        f: at(x.f),
        K: { ...(x.a ? { a: at(x.a) } : {}), ...(x.t ? { t: at(x.t), r: 0.4 } : {}) },
        cr: at(x.cr),
        rep: x.rep ? at(x.rep) : 0,
        name,
        id: 'c' + i,
      };
      // 3.11 All there is to know about this step.
      o.push({
        i,
        ch,
        t,
        name,
        what,
        lv,
        tempo,
        nw: nu,
        learn: nw
          .slice(0, t + 1)
          .join(' ')
          .split(' ')
          .filter(Boolean),
        one: one.map((m) => D3[m]),
        two: two.map(P),
        bag,
        fresh: fresh.filter((m) => m.length === 1).map((m) => D3[m]),
        push: [0.4, 0.2, 0, 0, 0][t],
        rec,
        df: ch < 4 ? 0 : ch < 12 ? 1 : ch < 17 ? 2 : 3,
        hurt: 0.034 + 0.0022 * ch + 0.003 * t,
        safe: t === 0,
      });
    }
  });
  return o;
})();
