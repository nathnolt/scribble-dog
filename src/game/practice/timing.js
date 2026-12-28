/*
  "My timing": writes down how early or late every press was, and explains
  after the song what that means. Is it you, is it this song, or is it a delay
  of the screen or the speakers?
*/

// The timing of an earlier song, as it would be with the settings of today.
const pastTiming = (x) => x.m + x.v - opt.off - (songOffsets[x.id] || 0);

// Colours for Perfect, Great, Good and Miss.
const RESULT_COLOURS = ['#5fd068', '#3aa0e8', '#ffb12e', '#ff5b77'];

// What we know about earlier songs, and the correction for single songs.
const timingLog = load('tim', []);
const songOffsets = load('soff', {});

// The name under which a song is saved.
const songKey = (song, lv) => (song ? song.sid : 't' + lv);

// The correction for this run, in milliseconds: for all songs plus for this one.
const timingOffset = (r) => opt.off + (songOffsets[songKey(r.song, r.lv)] || 0);

// Remembers one press (or a missed step).
function logPress(r, n, ms, q) {
  // 1. Only real steps.
  if (!n.live || r.demo) return;
  // 2. When was it, how far off, which arrow, on the beat or between, how long after the last one, and
  // was that a double?
  const T = (b) => beatToSeconds(r, b) - beatToSeconds(r, r.main);
  const u = (((n.b - r.main) % 1) + 1) % 1;
  const p = r.tm[r.tm.length - 1];
  r.tm.push({
    t: T(n.b),
    ms,
    q,
    d: n.pair || [n.dir],
    k: u < 0.02 || u > 0.98 ? 0 : abs(u - 0.5) < 0.02 ? 1 : 2,
    g: p ? T(n.b) - p.t : 9,
    ad: p && p.d.length > 1 && !n.pair ? 1 : 0,
  });
}

// The middle value of a list: half is lower, half is higher.
const median = (v) => {
  if (!v.length) return 0;
  // 1. Sort, and take the middle.
  const s = [...v].sort((a, b) => a - b);
  const h = s.length >> 1;
  return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2;
};

// How far the values are spread around the average.
const spreadOf = (v) => {
  // 1. The usual formula.
  const m = v.reduce((a, b) => a + b, 0) / v.length;
  return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / max(1, v.length - 1));
};

// A number with + or − in front.
const signed = (v) => {
  const x = Math.round(v);
  return (x > 0 ? '+' : x < 0 ? '−' : '') + abs(x);
};

// "early" or "late".
const earlyOrLate = (v) => (v < 0 ? 'early' : 'late');

// Finds out what the presses of a run tell us.
function analyseTiming(r) {
  // 1. All hits, their middle and their spread.
  const hit = r.tm.filter((x) => x.q > 0);
  const v = hit.map((x) => x.ms);
  const n = v.length;
  const m = median(v);
  const sd = n > 1 ? spreadOf(v) : 0;
  // 2. se() says how sure we can be of the middle.
  const se = (x) => (1.25 * max(8, spreadOf(x))) / Math.sqrt(x.length);
  const len = r.tm.length ? r.tm[r.tm.length - 1].t : 1;
  // 3. Make groups, to see if it depends on something.
  const G = [];
  // 4. grp() adds one group.
  const grp = (set, h, f) => {
    const a = r.tm.filter(f);
    const b = a.filter((x) => x.q > 0).map((x) => x.ms);
    if (a.length) G.push({ set, h, v: b, m: median(b), n: b.length, miss: a.length - b.length });
  };
  // 5. By arrow.
  [
    [L, '◀ left'], [D, '▼ down'], [U, '▲ up'], [R, '▶ right'],
  ].forEach(([d, h]) => grp('arrow', h, (x) => x.d.length === 1 && x.d[0] === d));
  grp('arrow', 'Doubles', (x) => x.d.length > 1);
  // 6. By kind of note.
  ['On the beat', 'Eighths', 'Sixteenths'].forEach((h, k) => grp('kind', h, (x) => x.k === k));
  grp('kind', 'Right after a double', (x) => x.ad);
  grp('kind', 'Quick notes', (x) => x.g < 0.35);
  grp('kind', 'After a rest, over 1.2 s', (x) => x.g > 1.2 && x.g < 9);
  // 7. By part of the song.
  for (let i = 0; i < 4; i++) {
    grp(
      'song',
      ['First quarter', 'Second quarter', 'Third quarter', 'Last quarter'][i],
      (x) => min(3, Math.floor((x.t / len) * 4)) === i,
    );
  }
  // 8. Is there one group that is really different from the rest?
  let odd = null;
  for (const g of G) {
    // 8.1 Too few to say anything.
    if (g.n < 8 || n - g.n < 8 || g.set === 'song') continue;
    // 8.2 Compare it with all other presses. It has to be a big and a sure difference.
    const rest = [...v];
    for (const x of g.v) {
      rest.splice(rest.indexOf(x), 1);
    }
    const d = g.m - median(rest);
    const z = (abs(d) / Math.hypot(se(g.v), se(rest))) * (abs(g.m) < abs(median(rest)) ? 0.5 : 1);
    if (abs(d) >= 12 && z > (abs(g.m) < abs(median(rest)) ? 1.5 : 3) && (!odd || z > odd.z))
      odd = { h: g.h, d, z, m: g.m, rest: median(rest) };
  }
  // 9. Does it drift: do you get earlier or later during the song?
  let drift = 0;
  if (n >= 24) {
    // 9.1 Draw the best straight line through all presses.
    const mt = hit.reduce((a, x) => a + x.t, 0) / n;
    const mv = v.reduce((a, b) => a + b, 0) / n;
    let a = 0;
    let b = 0;
    for (const x of hit) {
      a += (x.t - mt) * (x.ms - mv);
      b += (x.t - mt) ** 2;
    }
    const s = a / max(1e-9, b);
    const e = sd / Math.sqrt(max(1e-9, b));
    // 9.2 Only when it is steep and sure.
    if (abs(s * len) >= 18 && abs(s / e) > 3.5) drift = s * len;
  }
  // 10. How was it in other songs?
  const id = songKey(r.song, r.lv);
  const others = timingLog.filter((x) => x.id !== id).slice(-12);
  const usual = others.length >= 3 ? median(others.map(pastTiming)) : null;
  // 11. The shift that would help, in steps of 5 ms.
  const shift = n >= 12 && abs(m) >= 10 && abs(m) > 2.5 * se(v) ? Math.round(m / 5) * 5 : 0;
  // 12. Why were steps missed? Look for a press nearby.
  const lost = { early: 0, late: 0, wrong: 0, none: 0 };
  for (const x of r.tm) {
    if (x.q <= 0) {
      const c = r.st.filter((s) => abs(s.t - x.t) < 0.32).sort((a, b) => abs(a.t - x.t) - abs(b.t - x.t));
      const s = c.find((s) => x.d.includes(s.d));
      if (s) {
        // 12.1.A The right arrow, too early or too late.
        const e = (s.t - x.t) * 1000;
        lost[e < 0 ? 'early' : 'late']++;
      } else {
        // 12.1.B Another arrow, or nothing at all.
        lost[c.length ? 'wrong' : 'none']++;
      }
    }
  }
  // 13. Is it only this song?
  const only = shift && usual !== null && abs(m - usual) >= 14;
  return {
    n,
    m,
    sd,
    avg: n ? v.reduce((a, b) => a + b, 0) / n : 0,
    err: n ? v.reduce((a, b) => a + abs(b), 0) / n : 0,
    early: v.filter((x) => x < 0).length,
    v,
    G,
    odd,
    drift,
    shift,
    only,
    usual,
    lost,
    id,
    len,
    hit,
    all: r.tm,
    win: timingWindow().map((x) => x * 1000),
    name: r.song ? r.song.name : r.g.lv[r.lv][0],
  };
}

// Words for the spread.
const steady = (s) => (s < 18 ? 'Very steady' : s < 30 ? 'Steady' : s < 45 ? 'A bit uneven' : 'Uneven');

// Explains it in a few sentences.
function explainTiming(T) {
  // 1. Not enough presses.
  if (T.n < 12) return ['Too few presses to say much about your timing.'];
  const o = [];
  // 2. Early, late or right.
  if (!T.shift) {
    o.push('You are right on the beat.');
  } else {
    o.push(
      `You press about ${abs(Math.round(T.m))} ms ${earlyOrLate(T.m)}. ${Math.round((100 * (T.m < 0 ? T.early : T.n - T.early)) / T.n)}% of your presses are ${earlyOrLate(T.m)}.`,
    );
  }
  if (T.odd) {
    // 3.A It depends on something.
    o.push(
      `It depends on: ${T.odd.h.toLowerCase()}. There you are at ${signed(T.odd.m)} ms, everywhere else at ${signed(T.odd.rest)} ms.` +
        (T.shift ? ' So shifting the timing would only move the problem.' : ''),
    );
  } else if (T.drift) {
    // 3.B You drift.
    o.push(
      `You drift: from start to end you get ${abs(Math.round(T.drift))} ms ${T.drift < 0 ? 'earlier' : 'later'}.` +
        (T.shift ? ' That can be you getting tired, or the beat that moves away.' : ''),
    );
  } else if (T.shift) {
    // 3.C It is the same everywhere, so shifting helps.
    o.push(
      T.only
        ? `In your other songs you are at ${signed(T.usual)} ms, so it is this song. Shift only this song.`
        : T.usual !== null
          ? 'It is the same in your other songs, and for every arrow. So shifting the timing helps.'
          : 'It is about the same for every arrow and every kind of note, so shifting the timing should help.',
    );
  }
  // 4. Very uneven.
  if (T.sd >= 45) o.push('Your presses are spread wide, so practise first. A shift matters less.');
  return o;
}

// A picture of how often you were how far off. `small` is for in a list.
function timingCurve(v, W, hits, h = 150, small = 0) {
  // 1. The size, and how smooth.
  const w = 600;
  const X = (x) => w / 2 + (x / W[2]) * (w / 2 - 6);
  const s = v.length > 1 ? clamp(spreadOf(v) * 0.55 * v.length ** -0.2, 3, 14) : 5;
  const y = [];
  let top = 0;
  // 2. For each place: how many presses are around here?
  for (let x = -W[2]; x <= W[2]; x += 2) {
    let a = 0;
    for (const q of v) {
      const u = (q - x) / s;
      if (abs(u) < 4) a += Math.exp((-u * u) / 2);
    }
    y.push([x, a]);
    top = max(top, a);
  }
  // 3. Helpers for the places in the picture.
  const base = h - (small ? 2 : 22);
  const H = base - (small ? 3 : 16);
  const Y = (a) => base - (a / (top || 1)) * H;
  // 4. Each timing window has its own colour.
  const reg = [[-W[2], -W[1], 2], [-W[1], -W[0], 1], [-W[0], W[0], 0], [W[0], W[1], 1], [W[1], W[2], 2]];
  let o = '';
  for (const [a, b, c] of reg) {
    const p = y.filter((q) => q[0] >= a - 2 && q[0] <= b + 2);
    if (p.length)
      o +=
        `<rect x="${X(a)}" y="${base - H}" width="${X(b) - X(a)}" height="${H}" fill="${RESULT_COLOURS[c]}" opacity=".13"/>` +
        (top
          ? `<polygon fill="${RESULT_COLOURS[c]}" points="${X(max(a, p[0][0]))},${base} ${p.map((q) => X(clamp(q[0], a, b)).toFixed(1) + ',' + Y(q[1]).toFixed(1)).join(' ')} ${X(min(b, p[p.length - 1][0]))},${base}"/>`
          : '');
  }
  // 5. A line at zero and one at your middle.
  const m = median(v);
  o += `<line x1="${w / 2}" x2="${w / 2}" y1="${base - H - 3}" y2="${base}" stroke="#27408b" stroke-width="2.5"/>`;
  if (v.length)
    o += `<line x1="${X(m)}" x2="${X(m)}" y1="${base - H - (small ? 2 : 4)}" y2="${base}" stroke="#d2264a" stroke-width="3" stroke-dasharray="6 4"/>`;
  // 6. The texts.
  if (!small)
    o +=
      `<text x="4" y="12">Early</text><text x="${w - 4}" y="12" text-anchor="end">Late</text>` +
      (v.length
        ? `<text x="${clamp(X(m), 60, w - 60) + (m < 0 ? -8 : 8)}" y="12" text-anchor="${m < 0 ? 'end' : 'start'}" fill="#d2264a">middle ${signed(m)} ms</text>`
        : '') +
      [-W[2], -W[1], -W[0], 0, W[0], W[1], W[2]]
        .map(
          (x, i) =>
            `<text x="${clamp(X(x), 14, w - 14)}" y="${h - 5}" text-anchor="middle">${x ? signed(x) : '0'}</text>`,
        )
        .join('');
  return `<svg class="tm" viewBox="0 0 ${w} ${h}" role="img" aria-label="How often you were how far off"${small ? ' preserveAspectRatio="none" style="height:34px"' : ''}>${o}</svg>`;
}

// A picture of the whole song: every press is a dot.
function timingDots(T, h = 132) {
  // 1. Helpers for the places in the picture.
  const w = 600;
  const W = T.win[2];
  const X = (t) => 4 + (t / max(1, T.len)) * (w - 8);
  const Y = (x) => 8 + ((x + W) / (2 * W)) * (h - 16);
  let o = '';
  // 2. The windows in the back.
  for (const [a, c] of [[T.win[2], 2], [T.win[1], 1], [T.win[0], 0]]) {
    o += `<rect x="0" width="${w}" y="${Y(-a)}" height="${Y(a) - Y(-a)}" fill="${c === 2 ? '#fdfdf9' : 'none'}"/><rect x="0" width="${w}" y="${Y(-a)}" height="${Y(a) - Y(-a)}" fill="${RESULT_COLOURS[c]}" opacity=".12"/>`;
  }
  // 3. Lines for misses.
  for (const x of T.all) {
    if (x.q <= 0)
      o += `<rect x="${X(x.t) - 0.8}" y="0" width="1.6" height="${h}" fill="${RESULT_COLOURS[3]}" opacity=".7"/>`;
  }
  // 4. The line of the beat, and the dots.
  o += `<line x1="0" x2="${w}" y1="${Y(0)}" y2="${Y(0)}" stroke="#27408b" stroke-width="1.5"/>`;
  const r = T.hit.length > 300 ? 2 : 2.8;
  for (const x of T.hit) {
    o += `<circle cx="${X(x.t).toFixed(1)}" cy="${Y(clamp(x.ms, -W, W)).toFixed(1)}" r="${r}" fill="${x.q === 2 ? '#2f9e3a' : x.q === 1 ? '#1f7fc4' : '#dd8a00'}"/>`;
  }
  // 5. A line through the middle of the dots.
  const p = [];
  for (let i = 0; i <= 40; i++) {
    const t = (i / 40) * T.len;
    const q = T.hit.filter((x) => abs(x.t - t) < max(6, T.len * 0.06)).map((x) => x.ms);
    if (q.length > 3) p.push(X(t).toFixed(1) + ',' + Y(median(q)).toFixed(1));
  }
  return `<svg class="tm" viewBox="0 0 ${w} ${h}" role="img" aria-label="Every press along the song">${o}<polyline points="${p.join(' ')}" fill="none" stroke="#d2264a" stroke-width="2.5"/><text x="5" y="14">Early</text><text x="5" y="${h - 5}">Late</text></svg>`;
}

// A small picture for each group.
const timingGroups = (T, set) =>
  T.G.filter((g) => g.set === set)
    .map(
      (g) =>
        `<div class="tr"><span>${g.h}<small>${g.n} hit${g.miss ? ', ' + g.miss + ' missed' : ''}</small></span>${timingCurve(g.v, T.win, 0, 40, 1)}<b>${g.n ? signed(g.m) + ' ms' : ''}</b></div>`,
    )
    .join('');

// The menu "My timing" with all its pages.
function timingMenu(T, go1) {
  // 1. The pages.
  const H = (h, x) => `<h2>${h}</h2>${x}`;
  const V = [
    [
      'All presses',
      'How far off, and when',
      () =>
        H(
          'All presses',
          explainTiming(T)
            .map((x) => `<p>${safeText(x)}</p>`)
            .join('') +
            timingCurve(T.v, T.win) +
            timingDots(T) +
            `<dl><div><dt>Middle</dt><dd>${signed(T.m)}</dd></div><div><dt>Average miss-by</dt><dd>${Math.round(T.err)}</dd></div><div><dt>Spread</dt><dd>${Math.round(T.sd)}</dd></div><div><dt>${steady(T.sd)}</dt><dd>${T.n}</dd></div></dl>`
              .replace('Average miss-by', 'Off by, on average')
              .replace(
                /<dt>(Very steady|Steady|A bit uneven|Uneven)<\/dt><dd>(\d+)/,
                (m, a, b) => `<dt>Presses</dt><dd>${b}`,
              ) +
            `<p class="dim">In milliseconds. ${steady(T.sd)}: two out of three presses are within ${Math.round(T.sd)} ms of your own average.</p>`,
        ),
    ],
    [
      'By arrow',
      'Is it one foot, or one side?',
      () =>
        H(
          'By arrow',
          timingGroups(T, 'arrow') +
            '<p class="dim">The blue line is the beat, the red one is your middle. If only one arrow is off, it is the way to that arrow, not the timing.</p>',
        ),
    ],
    [
      'By kind of note',
      'Eighths, after a double, after a rest',
      () =>
        H(
          'By kind of note',
          timingGroups(T, 'kind') +
            '<p class="dim">Often early on quick notes: you rush. Late after a double: your feet need longer to get away.</p>',
        ),
    ],
    [
      'Through the song',
      'Do you drift?',
      () =>
        H(
          'Through the song',
          timingGroups(T, 'song') +
            timingDots(T) +
            `<p class="dim">${T.drift ? `From start to end you get ${abs(Math.round(T.drift))} ms ${T.drift < 0 ? 'earlier' : 'later'}.` : 'No clear drift.'} The red line is your middle at every moment.</p>`,
        ),
    ],
    [
      'Misses',
      'What happened there',
      () => {
        // 1.1 Misses: count the reasons.
        const l = T.lost;
        const n = l.early + l.late + l.wrong + l.none;
        return H(
          'Misses',
          n
            ? [
              ['Right arrow, but too early', l.early], ['Right arrow, but too late', l.late],
              ['Another arrow', l.wrong], ['Nothing pressed', l.none],
            ]
                .map(
                  ([h, v]) =>
                    `<div class="tr m"><span>${h}</span><i><u style="width:${(100 * v) / n}%"></u></i><b>${v}</b></div>`,
                )
                .join('') +
                '<p class="dim">Counted when there was a press within a third of a second. Nothing pressed can also mean that the mat did not notice your foot.</p>'
            : '<p>No misses at all.</p>',
        );
      },
    ],
    [
      'Last songs',
      'Is it you, or this song?',
      () =>
        H(
          'Last songs',
          timingLog
            .slice(-9)
            .reverse()
            .map(
              (x) =>
                `<div class="tr l"><span>${safeText(x.n)}<small>${x.e ? '' : 'beat found by listening, '}spread ${Math.round(x.s)}</small></span><i><u style="left:${50 + clamp((pastTiming(x) / T.win[2]) * 50, -50, 50)}%"></u></i><b>${signed(pastTiming(x))} ms</b></div>`,
            )
            .join('') +
            '<p class="dim">Your middle in each song, with the timing as it is set now. All on the same side: shift the timing. Only one: shift that song.</p>',
        ),
    ],
  ];
  // 2. The menu.
  return {
    t: 'My timing',
    sub: T.name,
    still: 1,
    wide: 1,
    card: () => V[clamp(chosenIndex(), 0, V.length - 1)][2](),
    L: () => [
      ...V.map(([h, s]) => ({
        h,
        s,
        go: () => {
          // 1. On to the next page.
          const s = topMenu();
          s.i = wrap(s.i + 1, V.length);
          drawMenu();
        },
        act: 1,
      })),
      ...shiftItems(T),
      ...(songOffsets[T.id]
        ? [
            {
              h: 'Undo the shift of this song',
              s: `It is ${signed(songOffsets[T.id])} ms now`,
              act: 1,
              go: () => {
                // 1. Forget the correction of this song.
                delete songOffsets[T.id];
                save('soff', songOffsets);
                T.done = 1;
                drawMenu();
                toast('This song is back to the timing of all songs');
              },
            },
          ]
        : []),
      { h: 'Back to the results', go: goBack },
    ],
  };
}

// The menu items that offer to correct the timing.
function shiftItems(T) {
  // 1. Nothing to correct.
  if (!T.shift || T.done) return [];
  const s = T.shift;
  // 2. done() makes the change and tells it.
  const done = (f) => () => {
    // 2.1 Change it.
    f();
    // 2.2 Tell it.
    T.done = 1;
    drawMenu();
    toast('Timing shifted. Play again to feel it.');
  };
  // 3. For all songs.
  const all = {
    h: `Shift the timing by ${abs(s)} ms`,
    s: `For every song. You land ${earlyOrLate(s)}`,
    act: 1,
    go: done(() => {
      opt.off = clamp(opt.off + s, -150, 250);
      saveSettings();
    }),
  };
  // 4. Only for this song.
  const one = {
    h: `Shift only this song by ${abs(s)} ms`,
    s: T.usual === null ? 'If other songs feel fine' : `Your other songs are at ${signed(T.usual)} ms`,
    act: 1,
    go: done(() => {
      songOffsets[T.id] = clamp((songOffsets[T.id] || 0) + s, -200, 200);
      save('soff', songOffsets);
    }),
  };
  // 5. The best one first.
  return T.only ? [one, all] : [all, one];
}

// Remembers the result, to compare with later.
function keepTiming(T, r) {
  // 1. Not enough presses.
  if (T.n < 12) return;
  // 2. One entry for each song.
  const i = timingLog.findIndex((x) => x.id === T.id);
  if (i >= 0) timingLog.splice(i, 1);
  timingLog.push({
    id: T.id,
    n: T.name.slice(0, 40),
    m: +T.m.toFixed(1),
    s: +T.sd.toFixed(1),
    v: timingOffset(r),
    e: r.song ? +!!r.song.exact : 1,
  });
  // 3. Thirty songs at most.
  if (timingLog.length > 30) timingLog.shift();
  save('tim', timingLog);
}

// What to show about the timing in the results.
const timingItems = (T) =>
  T && T.all.length
    ? [
        ...(T.odd || T.sd > 60 ? [] : shiftItems(T).slice(0, 1)),
        {
          h: 'My timing',
          s:
            T.n < 12
              ? 'Charts of your presses'
              : T.odd
                ? 'Off on: ' + T.odd.h.toLowerCase()
                : T.shift
                  ? `${abs(Math.round(T.m))} ms ${earlyOrLate(T.m)}. See why`
                  : 'Right on the beat. See the charts',
          go: () => openMenu(timingMenu(T)),
        },
      ]
    : [];
