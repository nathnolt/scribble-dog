/*
  Which foot goes where? This walks through a song in thought, with a left and
  a right foot, and finds the way that costs the least effort. That is used to
  choose arrows that your feet can do, and to say how hard a song is to walk.
*/

// Where the four arrows are on the pad, and how far they are from each other.
const PAD_X = [-1, 0, 0, 1];
const PAD_Y = [0, 1, -1, 0];
const PAD_DISTANCE = [0, 1, 2, 3].map((a) =>
  [0, 1, 2, 3].map((b) => Math.hypot(PAD_X[a] - PAD_X[b], PAD_Y[a] - PAD_Y[b])),
);

// How much hurry there is: 0 when there is time enough, 1 when there is hardly any.
const hurry = (dt, slow) => clamp((slow - dt) / (slow - 0.12));

// What can happen in a step. The code below counts these in a list q, in this order: the same foot
// twice, the same foot on the same arrow, the other foot on this arrow, crossed legs, one foot behind
// the other, a jump.
const MOVES = ['double', 'repeat', 'switch', 'cross', 'turn', 'jump'];

// How uncomfortable it is to stand with the left foot on l and the right foot on r.
function stance(l, r, q) {
  const lx = PAD_X[l];
  const rx = PAD_X[r];
  // 1. The left foot is further to the right: crossed legs.
  if (lx > rx) {
    q[3] = 1;
    return lx - rx > 1 ? 7 : 2.4;
  }
  // 2. One behind the other: you stand sideways.
  if (lx === rx && l !== r) {
    q[4] = 1;
    return l === U ? 0.35 : 0.45;
  }
  return 0;
}

// The effort of one step: foot f goes to arrow p, dt seconds after the last one.
function oneStep(l, r, last, f, p, dt, q) {
  // 1. Where does this foot come from, and where is the other?
  const from = f ? r : l;
  const other = f ? l : r;
  let c = 0;
  // 2. The same foot as last time?
  if (last === f) {
    if (from === p) {
      // 2.1.A On the same arrow: that is just tapping.
      q[1] = 1;
      c += 0.25 + 2.2 * hurry(dt, 0.42);
    } else {
      // 2.1.B To another arrow: that is hard when there is no time.
      q[0] = 1;
      c += 0.3 + 4.2 * hurry(dt, 0.62);
    }
  }
  // 3. After a jump both feet have to recover.
  if (last === 2) c += 0.9 * hurry(dt, 0.45);
  // 4. The other foot is standing there already.
  if (other === p) {
    q[2] = 1;
    c += 1.5 + 2.5 * hurry(dt, 0.5);
  }
  // 5. Far is harder than near.
  c += PAD_DISTANCE[from][p] * (0.06 + 0.5 * hurry(dt, 0.34));
  return c + stance(f ? l : p, f ? p : r, q) * (1 + 0.8 * hurry(dt, 0.5));
}

// The effort of landing on two arrows at once.
function jumpStep(l, r, last, a, b, dt, q) {
  q[5] = 1;
  return (
    0.35 +
    2 * hurry(dt, 0.55) +
    (PAD_DISTANCE[l][a] + PAD_DISTANCE[r][b]) * (0.05 + 0.25 * hurry(dt, 0.45)) +
    stance(a, b, q) * 0.8 +
    (a !== b && PAD_X[a] === PAD_X[b] ? 0.35 : 0)
  );
}

// Finds the easiest way through all steps. For each step there can be several choices of arrows (e.o).
// `lively` makes it more fun by not letting the feet stand still, and K gives points for or against
// some moves.
function walkFeet(ev, lively = 0, K) {
  // 1. There are 48 ways to stand: 4 places for each foot, and which one moved last. We start with one
  // foot on each side.
  const S = 48;
  const INF = 1e9;
  let cost = new Float64Array(S).fill(INF);
  cost[L * 4 + R + 32] = 0;
  const back = [];
  // 2. Go through the steps, and for each way to stand remember the cheapest road to it.
  ev.forEach((e, i) => {
    // 2.1 The time since the last step.
    const dt = i ? e.t - ev[i - 1].t : 2;
    const nx = new Float64Array(S).fill(INF);
    const bk = new Array(S);
    // 2.2 From each way we could be standing now ...
    for (let s = 0; s < S; s++) {
      const c0 = cost[s];
      if (c0 >= INF) continue;
      // 2.2.1 ... (which is hidden in the number) ...
      const last = s >> 4;
      const l = (s >> 2) & 3;
      const r = s & 3;
      // 2.2.2 ... try each choice of arrows.
      for (const o of e.o) {
        // 2.2.2.1 go() keeps this road if it is cheaper than what we had.
        const go = (nl, nr, f, c, q) => {
          const n = nl * 4 + nr + f * 16;
          const t =
            c0 +
            c +
            o.w +
            (lively && f < 2 && last !== f && nl === l && nr === r ? lively : 0) +
            (K
              ? q[3] * K.x +
                q[2] * K.s +
                q[4] * K.t +
                q[1] * K.r +
                q[0] * K.d +
                (last === 2 && f < 2 && (f ? nr : nl) !== l && (f ? nr : nl) !== r ? K.a : 0)
              : 0);
          if (t < nx[n]) {
            nx[n] = t;
            bk[n] = { s, o, f, c, q };
          }
        };
        if (o.d.length === 1) {
          // 2.2.2.2.A One arrow: with the left or with the right foot.
          for (const f of [0, 1]) {
            const q = [0, 0, 0, 0, 0, 0];
            const p = o.d[0];
            const c = oneStep(l, r, last, f, p, dt, q);
            go(f ? l : p, f ? p : r, f, c, q);
          }
        } else {
          // 2.2.2.2.B Two arrows: one foot on each, in both orders.
          for (const [a, b] of [[o.d[0], o.d[1]], [o.d[1], o.d[0]]]) {
            const q = [0, 0, 0, 0, 0, 0];
            go(a, b, 2, jumpStep(l, r, last, a, b, dt, q), q);
          }
        }
      }
    }
    cost = nx;
    back.push(bk);
  });
  // 3. The cheapest end.
  let s = 0;
  for (let i = 1; i < S; i++) {
    if (cost[i] < cost[s]) s = i;
  }
  // 4. Walk back from there to the beginning.
  const out = new Array(ev.length);
  for (let i = ev.length - 1; i >= 0; i--) {
    const b = back[i][s];
    out[i] = { d: b.o.d, f: b.f, c: b.c, q: b.q };
    s = b.s;
  }
  return out;
}

// How comfortable is a finished song? Gives a number, a name, and how often each kind of move happens.
function footing(notes) {
  // 1. Nothing to walk.
  if (!notes.length) return null;
  // 2. Walk through it.
  const w = walkFeet(notes.map((n) => ({ t: n.t, o: [{ d: n.pair || [n.dir], w: 0 }] })));
  // 3. Count the moves.
  const sum = [0, 0, 0, 0, 0, 0];
  w.forEach((x) => x.q.forEach((v, i) => (sum[i] += v)));
  // 4. The hardest tenth, and the average.
  const worst = w
    .map((x) => x.c)
    .sort((a, b) => b - a)
    .slice(0, Math.ceil(w.length * 0.1));
  const avg = w.reduce((a, x) => a + x.c, 0) / w.length;
  const top = worst.reduce((a, b) => a + b, 0) / worst.length;
  // 5. Make one number out of that, and a name.
  const lvl = clamp((avg * 1.7 + top * 0.55) / 0.42, 0, 10);
  return {
    lvl,
    avg,
    top,
    n: Object.fromEntries(MOVES.map((k, i) => [k, sum[i]])),
    feet: w.map((x) => x.f),
    name:
      lvl < 2
        ? 'Very comfortable'
        : lvl < 3.6
          ? 'Comfortable'
          : lvl < 5.4
            ? 'Needs some care'
            : lvl < 7.4
              ? 'Tricky'
              : 'A knot in your legs',
  };
}

// The setting for footwork. Each has points for: crossed legs (x), the other foot on this arrow (s),
// sideways (t), tapping (r), the same foot twice (d), moving after a jump (a), chance (j) and standing
// still (l). Less than zero means: do it more often.
const FOOTWORK_NAMES = ['Easy', 'Normal', 'Tricky'];
const FOOTWORK_POINTS = [
  { x: 5, s: 4, t: 0.3, r: 0.05, d: 4, a: 1.1, j: 1.1, l: 0.2 },
  { x: -0.6, s: 3, t: -0.38, r: 0.05, d: 4, a: 0.4, j: 1.1, l: 0.4 },
  { x: -2.7, s: 2, t: -0.4, r: 0.05, d: 4, a: 0.6, j: 1.2, l: 0.5 },
];

// The pairs that the player allows in the settings (all of them when none are ticked).
const pairsOn = () => {
  const l = PAIRS.filter((_, i) => (opt.dset >> i) & 1);
  return l.length ? l : PAIRS;
};

// Gives pairs one by one, like taking them out of a bag. When it is empty all of them go back in, so
// none comes too often.
function bagOf(r, two) {
  let bag = [];
  let last = null;
  return () => {
    // 1. Fill the bag and shake it.
    if (!bag.length) {
      bag = [...two];
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(r.R() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
      // 1.1 Not the same one twice.
      if (bag.length > 1 && bag[bag.length - 1] === last) bag.reverse();
    }
    return (last = bag.pop());
  };
}

// Chooses the arrows for all steps in `keep`, so that your feet can do it. ft is the footwork setting.
function easyFeet(r, keep, ft = 0) {
  // 1. Which arrows and pairs may be used?
  const c = r.cs;
  const o = r.own || {};
  const K = { ...FOOTWORK_POINTS[ft], ...o.K };
  const one = c ? c.one : [L, D, U, R];
  const two = c ? c.two : o.two || (o.mix ? PAIRS : pairsOn());
  const draw = c
    ? c.bag.length
      ? bagOf(r, c.bag)
      : null
    : !o.two && (o.mix || !opt.dmix)
      ? bagOf(r, two)
      : null;
  const few = one.length < 3;
  // 2. flat() gives pairs that are harder to land on a small minus.
  const flat = (d) => (d.includes(L) && d.includes(R) ? 0 : d.includes(U) && d.includes(D) ? 0.35 : 0.75);
  // 3. An exercise with the same arrow several times: make groups, choose an arrow for each group.
  if (o.rep) {
    const G = [];
    for (const n of keep) {
      // 3.1 A new group, or one more in this one?
      const g = G[G.length - 1];
      if (!g || n.pair || g[0].pair || g.length >= g.m) {
        const q = [n];
        q.m = o.rep[0] + Math.floor(r.R() * (o.rep[1] - o.rep[0] + 1));
        G.push(q);
      } else {
        g.push(n);
      }
    }
    // 3.2 Choose for the groups, and give every step the arrow of its group.
    const h = easyFeet(
      { ...r, own: { ...o, rep: 0 } },
      G.map((g) => g[0]),
      ft,
    );
    return G.flatMap((g, i) => g.map(() => h[i]));
  }
  // 4. An exercise with crossed legs: put in left, up, right (or the other way around) now and then.
  const cross = new Map();
  let cw = 0.5;
  if (o.cr) {
    for (let i = 0; i < keep.length - 3; i++) {
      // 4.1 Only when there is time.
      const q = keep.slice(i, i + 3);
      if (q.some((n) => n.pair) || q[2].t - q[1].t > 0.75 || q[1].t - q[0].t > 0.75 || (cw += o.cr * 1.3) < 1)
        continue;
      cw -= 1;
      // 4.2 Which way?
      const s = r.R() < 0.5;
      const m = r.R() < 0.5 ? D : U;
      [s ? L : R, m, s ? R : L].forEach((d, k) => cross.set(q[k], d));
      i += 4;
    }
  }
  // 5. All other steps get every allowed arrow as a choice, with some chance. walkFeet() takes the
  // easiest way.
  const w = walkFeet(
    keep.map((n) => ({
      t: n.t,
      o: cross.has(n)
        ? [{ d: [cross.get(n)], w: 0 }]
        : n.pair
          ? draw
            ? [{ d: draw(), w: 0 }]
            : two.map((d) => ({
                d,
                w: r.R() * 1.3 + flat(d) * [1, 0.45, 0.2][ft] - (d.includes(U) && d.includes(D) ? 0.45 : 0),
              }))
          : one.map((d) => ({
              d: [d],
              w:
                r.R() * (few ? 1.6 : K.j) +
                (d === U || d === D ? 0 : 0.06) +
                (c && c.fresh.length && c.fresh.length < c.one.length && !c.fresh.includes(d) ? c.push : 0),
            })),
    })),
    few ? 0 : K.l,
    K,
  );
  return w.map((x) => x.d);
}
