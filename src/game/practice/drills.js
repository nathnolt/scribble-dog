/*
  Exercises: practise one thing (only half notes, only crossed legs, ...) on
  any song, at five difficulties, or several things together.
*/

// The five difficulties. The career uses the same names.
const STEP_NAMES = ['Very easy', 'Easy', 'Medium', 'Hard', 'Very hard'];

// The exercises: name, description, and for each difficulty a text and the recipe. mix = how many
// steps on the beat, on the half and in between; d = one double in so many beats; pg = time around a
// double; f = footwork; rep = same arrow so many times; cr = crossed legs; two = which pairs.
const DRILLS = {
  half: [
    'Half notes',
    'Every other beat, with time to walk',
    [
      ['One press in a bar', { mix: [0.25, 0, 0] }],
      ['Two in some bars', { mix: [0.375, 0, 0] }],
      ['Always two in a bar', { mix: [0.5, 0, 0] }],
      ['Always two, sometimes you turn sideways', { mix: [0.5, 0, 0], f: 1 }],
      ['Always two, with a double now and then', { mix: [0.5, 0, 0], f: 1, d: 8, pg: 0.5 }],
    ],
  ],
  quarter: [
    'Quarter notes',
    'On the beat',
    [
      ['Half of the beats', { mix: [0.5, 0, 0] }],
      ['Two beats out of three', { mix: [0.66, 0, 0] }],
      ['Most beats', { mix: [0.82, 0, 0] }],
      ['Every single beat', { mix: [1, 0, 0] }],
      ['Every beat, and you turn sideways', { mix: [1, 0, 0], f: 1 }],
    ],
  ],
  eighth: [
    'Eighth notes',
    'Twice as quick: also between the beats',
    [
      ['One every two bars', { mix: [0.75, 0.125, 0] }],
      ['One in every bar', { mix: [0.88, 0.25, 0] }],
      ['Two in every bar', { mix: [1, 0.5, 0] }],
      ['Three in every bar', { mix: [1, 0.75, 0] }],
      ['All of them, without a stop', { mix: [1, 1, 0] }],
    ],
  ],
  off: [
    'Off the beat',
    'Between the beats, when nothing is on the beat',
    [
      ['Now and then', { mix: [0.75, 0.2, 0], off: 1 }],
      ['Once in a bar', { mix: [0.7, 0.3, 0], off: 1 }],
      ['As much between as on the beat', { mix: [0.5, 0.5, 0], off: 1 }],
      ['Mostly between the beats', { mix: [0.25, 0.75, 0], off: 1 }],
      ['Only between the beats', { mix: [0, 1, 0], off: 1 }],
    ],
  ],
  sixteenth: [
    'Sixteenth notes',
    'Four in a beat. Pick a slow song first',
    [
      ['One every two bars', { mix: [1, 0.25, 0.125] }],
      ['One in every bar', { mix: [1, 0.4, 0.25] }],
      ['Two in every bar', { mix: [1, 0.6, 0.5] }],
      ['One in every beat', { mix: [1, 0.8, 1] }],
      ['All of them, without a stop', { mix: [1, 1, 2] }],
    ],
  ],
  double: [
    'Doubles',
    'Two arrows at the same time',
    [
      ['Every four bars, only ◀ ▶', { mix: [0.5, 0, 0], d: 16, pg: 0.7, two: [[L, R]] }],
      [
        'Every two bars, ◀ ▶ and ▲ ▼',
        {
          mix: [0.6, 0, 0],
          d: 8,
          pg: 0.55,
          two: [[L, R], [U, D]],
        },
      ],
      ['Every bar, all pairs', { mix: [0.75, 0, 0], d: 4, pg: 0.36 }],
      ['Every other beat', { mix: [0.75, 0, 0], d: 2, pg: 0.36 }],
      ['One after the other', { mix: [1, 0, 0], d: 1, pg: 0.24 }],
    ],
  ],
  after: [
    'After a double',
    'Where the next arrow comes',
    [
      ['Always under one of your feet', { mix: [0.75, 0, 0], d: 8, pg: 0.5, K: { a: 6 } }],
      ['Sometimes somewhere else', { mix: [0.75, 0, 0], d: 8, pg: 0.5, K: { a: 0.3 } }],
      ['Mostly somewhere else', { mix: [0.75, 0, 0], d: 8, pg: 0.45, K: { a: -1.2 } }],
      ['Mostly somewhere else, in every bar', { mix: [0.85, 0, 0], d: 4, pg: 0.36, K: { a: -2 } }],
      ['The same, with quicker notes', { mix: [1, 0.4, 0], d: 4, pg: 0.24, f: 1, K: { a: -2.4 } }],
    ],
  ],
  foot: [
    'Footing',
    'What your feet have to do',
    [
      ['They stay close to each other', { mix: [0.6, 0, 0] }],
      ['They stay close, with more presses', { mix: [0.8, 0, 0] }],
      ['You turn sideways', { mix: [0.85, 0, 0], f: 1, K: { t: -0.55, r: 0.5 } }],
      ['You turn sideways, a bit quicker', { mix: [1, 0.3, 0], f: 1, K: { t: -0.6, r: 0.4 } }],
      ['Crossed legs: ◀ ▼ ▶ with left, right, left', { mix: [1, 0.3, 0], f: 2, K: { r: 0.3 }, cr: 0.16 }],
    ],
  ],
  repeat: [
    'Repeated arrows',
    'The same arrow again and again',
    [
      ['Two times', { mix: [0.66, 0, 0], rep: [2, 2] }],
      ['Two or three times', { mix: [0.82, 0, 0], rep: [2, 3] }],
      ['Three or four times', { mix: [1, 0, 0], rep: [3, 4] }],
      ['Three or four times, with eighths', { mix: [1, 0.4, 0], rep: [3, 4] }],
      ['Up to six times, with more eighths', { mix: [1, 0.75, 0], rep: [4, 6] }],
    ],
  ],
};

// The exercises that are about rhythm.
const RHYTHM_DRILLS = ['half', 'quarter', 'eighth', 'off', 'sixteenth'];

// The exercise that is chosen right now, if any.
const currentDrill = () => {
  // 1. Look for it in the open menus.
  for (let i = menus.length; i--;) {
    if (menus[i].drill) return menus[i].drill;
  }
  return null;
};

// The difficulty now: 5 means "an exercise".
const currentDifficulty = () => (currentDrill() ? 5 : opt.diff);

// The name of an exercise, or of several together.
const drillName = (q) =>
  q.ids.length === 1
    ? DRILLS[q.ids[0]][0]
    : q.ids.map((k, i) => (i ? DRILLS[k][0].toLowerCase() : DRILLS[k][0])).join(', ');

// The descriptions that belong to it.
const drillTexts = (q) => q.ids.map((k) => DRILLS[k][2][q.i][0]);

// Makes one recipe out of the chosen exercises.
function drillRecipe(q) {
  if (!q) return null;
  // 1. The recipes, and the ones that are about rhythm.
  const R = q.ids.map((k) => [k, DRILLS[k][2][q.i][1]]);
  const rh = R.filter((x) => RHYTHM_DRILLS.includes(x[0]));
  const M = (rh.length ? rh : R).map((x) => x[1].mix);
  // 2. Take the most of each kind of note.
  const o = {
    mix: [0, 1, 2].map((i) => Math.max(...M.map((m) => m[i]))),
    f: 0,
    K: {},
    name: drillName(q),
    id: q.ids.join('+') + q.i,
  };
  const has = (k) => q.ids.includes(k);
  // 3. Half notes and off-beats only make sense when nothing else is in the way.
  o.half = has('half') && !has('quarter') && !has('off') && !has('sixteenth') ? 1 : 0;
  if (o.half) o.mix[0] = DRILLS.half[2][q.i][1].mix[0];
  if (has('off') && !has('quarter') && !has('sixteenth') && !has('half')) {
    o.off = 1;
    if (has('eighth')) {
      o.off = 0;
      o.mix[0] = DRILLS.eighth[2][q.i][1].mix[0];
    }
  }
  // 4. Add the doubles, pairs, repeats and footwork.
  for (const [, x] of R) {
    if (x.d) {
      o.d = min(o.d || 99, x.d);
      o.pg = min(o.pg || 9, x.pg);
    }
    if (x.two) o.two = x.two;
    if (x.rep) o.rep = x.rep;
    if (x.cr) o.cr = x.cr;
    o.f = max(o.f, x.f || 0);
    Object.assign(o.K, x.K);
  }
  return o;
}

// Chooses the steps for a recipe out of all moments in the song.
function drillNotes(r, l, m) {
  // 1. The recipe, and what is a normal bass in this song.
  const o = r.own;
  const pg = o.mix[1] > 0.3 ? min(o.pg || 9, max(0.15, r.spb * r.rate * 0.48)) : o.pg;
  const at = new Set(l.map((n) => n.b.toFixed(2)));
  const s = r.song;
  const lm = s ? [...s.lo].sort((a, b) => a - b)[s.lo.length >> 1] || 1 : 1;
  const n = Math.floor(r.end - m);
  const sw = r.mus.sw || 0;
  // 2. Add moments that the song doesn't have a note on, so that there are always enough to choose from.
  for (let i = s ? 4 : 0; i < n - (s ? 2 : 0); i++) {
    // 2.1 Not in silence.
    if (s && s.lo[i] < lm * 0.2) continue;
    const g = s ? (i - s.bar + 8) % 4 : i % 4;
    for (const [u, k] of [[0, g], [0.5, 5], [0.25 + sw / 4, 9], [0.75 + sw / 4, 9]]) {
      // 2.1.1 Only when there is nothing there yet.
      if (!at.has((m + i + u).toFixed(2))) l.push({ b: m + i + u, e: 0.02, g: k });
    }
  }
  // 3. Helpers: which kind of note, and in which beat. RK is a fair order to fill eight beats.
  const kind = (n) => (n.g < 4 ? 0 : n.g === 5 ? 1 : 2);
  const beat = (n) => Math.floor(n.b - m + 0.001);
  const RK = [0, 6, 3, 5, 1, 7, 2, 4];
  const keep = [];
  const cnt = [new Map(), new Map(), new Map()];
  // 4. Give each moment its time, kind, beat, and how much we want it.
  for (const n of l) {
    n.t = beatToSeconds(r, n.b) * r.rate;
    n.k = kind(n);
    n.u = beat(n);
    n.o = n.e + (n.k === 0 ? [1.2, 0, 0.7, 0.2][n.g] * (o.half ? 3 : 1) : 0) - RK[n.u % 8] * 0.02;
  }
  // 5. Make some of them doubles.
  if (o.d) {
    const down = [...new Set(l.filter((n) => n.g === 0).map((n) => n.b))].sort((a, b) => a - b);
    for (const n of l) {
      if (
        n.k === 0 &&
        (o.d >= 4
          ? n.g === 0 && down.indexOf(n.b) % (o.d / 4) === ((o.d / 8) | 0)
          : o.d === 2
            ? n.g % 2 === 0
            : 1)
      ) {
        n.pair = 1;
        n.o += 9;
      }
    }
  }
  // 6. sofar() tells how many of a kind we have around a beat.
  const sofar = (k, u, w) => {
    let c = 0;
    for (let i = u - w + 1; i < u + w; i++) {
      c += (cnt[k].get(i) || 0) * (1 - abs(i - u) / w);
    }
    return c;
  };
  // 7. The best ones first.
  l.sort((a, b) => b.o - a.o || a.b - b.b);
  for (const n of l) {
    // 7.1 Do we want this kind?
    const v = o.mix[n.k];
    if (!v || (o.half && n.k === 0 && n.g % 2)) continue;
    // 7.2 Is there enough of it here already?
    const full = n.k < 2 ? 1 : 2;
    const own = cnt[n.k].get(n.u) || 0;
    if (own >= full || (!n.pair && v < full && sofar(n.k, n.u, 8) + 0.55 > v * 8)) continue;
    // 7.3 Off-beats stay alone.
    if (o.off && !n.pair && keep.some((k) => k.k !== n.k && k.u === n.u)) continue;
    // 7.4 Too close to another one.
    if (keep.some((k) => abs(k.t - n.t) < (k.pair || n.pair ? pg || 0.3 : 0.085) - 0.012)) continue;
    // 7.5 Keep it.
    keep.push(n);
    cnt[n.k].set(n.u, own + 1);
  }
  return keep.sort((a, b) => a.b - b.b);
}

// The exercises that are ticked under "Combinations".
const tickedDrills = load('combo', ['eighth', 'double']);

// The menu with all exercises.
const drillsMenu = () => ({
  t: 'Practice',
  sub: 'One thing at a time, to any song',
  L: () => [
    ...Object.entries(DRILLS).map(([k, [h, s]]) => ({ h, s, go: () => openMenu(drillDifficultyMenu([k])) })),
    { h: 'Combinations', s: 'Tick what you want together', go: () => openMenu(combinationsMenu()) },
  ],
});

// The menu where you tick what you want to practise together.
const combinationsMenu = () => ({
  t: 'Combinations',
  sub: 'Tick two or more, then Go',
  L: () => [
    ...Object.entries(DRILLS).map(([k, [h, s]]) => ({
      h,
      s,
      v: tickedDrills.includes(k) ? '☑' : '☐',
      act: 1,
      go: () => {
        // 1. Tick it or untick it.
        const i = tickedDrills.indexOf(k);
        if (i < 0) {
          tickedDrills.push(k);
        } else {
          tickedDrills.splice(i, 1);
        }
        // 2. Save, make a sound, and show it.
        save('combo', tickedDrills);
        menuSound(1);
        drawMenu();
      },
    })),
    {
      h: 'Go',
      s: tickedDrills.length ? drillName({ ids: tickedList() }) : 'Tick something first',
      go: () =>
        tickedDrills.length ? openMenu(drillDifficultyMenu(tickedList())) : toast('Tick something first'),
    },
  ],
});

// The ticked exercises.
const tickedList = () => Object.keys(DRILLS).filter((k) => tickedDrills.includes(k));

// The text next to the list of difficulties.
const drillCard = (q) =>
  `<h2>${STEP_NAMES[q.i]}</h2>${q.ids.map((k) => `<p>${q.ids.length > 1 ? `<b>${DRILLS[k][0]}:</b> ` : ''}${safeText(DRILLS[k][2][q.i][0])}</p>`).join('')}`;

// The menu with the five difficulties.
const drillDifficultyMenu = (ids) => ({
  t: 'How hard?',
  sub: drillName({ ids }),
  i: 0,
  card: () => drillCard({ ids, i: clamp(chosenIndex(), 0, 4) }),
  L: () =>
    STEP_NAMES.map((h, i) => ({
      h,
      s: drillTexts({ ids, i }).join('. '),
      go: () => openMenu({ ...musicMenu(), drill: { ids, i } }),
    })),
});

// The last menu before an exercise starts.
const drillReadyMenu = (d, lv, f) => ({
  t: 'Ready?',
  hard: 1,
  sub: (d ? d.t : GAMES[cur].lv[lv][0]) + ', ' + drillName(currentDrill()).toLowerCase(),
  d,
  lv: d ? undefined : lv,
  L: () => {
    // 1. Count the steps, for the text.
    const q = currentDrill();
    const st = statsOf(5, d ? undefined : lv, d);
    return [
      {
        h: 'Play',
        s: st
          ? `${levelText(st)}. ${st.presses} presses, up to ${st.peak} a second`
          : 'As soon as the song has loaded',
        go: f,
      },
      {
        h: 'Difficulty',
        s: drillTexts(q).join('. '),
        v: STEP_NAMES[q.i],
        go: () => {
          // 1. The next difficulty.
          q.i = wrap(q.i + 1, 5);
          menuSound(1);
          drawMenu();
        },
      },
      ...sliderItems({ d, lv: d ? undefined : lv }),
      { h: 'Another song', s: 'Same practice', go: goBack },
      {
        h: 'Practice something else',
        s: 'Back to the sections',
        go: () => {
          // 1. Back to the list of exercises.
          while (menus.length > 1 && topMenu().t !== 'Practice') {
            menus.pop();
          }
          menuSound(2);
          drawMenu();
        },
      },
    ];
  },
});
