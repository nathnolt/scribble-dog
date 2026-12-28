/*
  The songs of the title screen. There are several, each with its own melody
  and its own way for the letters to come in.
*/

// The notes of the chords; the last one is for the bass.
const CHORDS = {
  F: [53, 57, 60, 41],
  Dm: [53, 57, 62, 38],
  Bb: [53, 58, 62, 46],
  C: [52, 55, 60, 36],
  Am: [52, 57, 60, 45],
  Gm: [55, 58, 62, 43],
  G: [55, 59, 62, 43],
  A: [52, 57, 61, 45],
};

// The openings: chords of the parts A, B and Q (quiet), kind of band, instrument on top, how the
// letters arrive, what the dog meets on the way (meet), and the melody (at = on which steps, tune =
// the notes of each line).
const OPENINGS = [
  {
    name: 'The pen',
    bpm: 128,
    k: 0,
    A: 'F F Dm Dm Bb C F C',
    B: 'Bb Am Gm C Bb Am Gm C',
    Q: 'F Dm Bb C F Dm Bb C',
    band: 'bounce',
    top: 'marim',
    arrive: 'pen',
    meet: 'R U D L R U D LR UD',
    at: [0, 3, 4, 8, 11, 12, 16, 19, 20, 24],
    tune: [
      [69, 69, 72, 69, 69, 67, 65, 67, 69, 72, 77], [65, 65, 69, 65, 65, 64, 62, 64, 65, 69, 74],
      [70, 70, 74, 74, 74, 72, 67, 69, 72, 74, 79], [72, 72, 77, 77, 76, 72, 69, 70, 72, 79, 72],
    ],
  },
  {
    name: 'The bees',
    bpm: 148,
    k: 0,
    A: 'Dm Dm Gm Gm C C F A',
    B: 'Bb F Gm A Bb F C A',
    Q: 'Dm Bb C A Dm Bb C A',
    band: 'ska',
    top: 'clar',
    arrive: 'bees',
    meet: 'L L UL R L DL U LR L',
    at: [0, 2, 4, 8, 10, 12, 16, 18, 20, 22, 24],
    tune: [
      [62, 65, 69, 69, 67, 65, 62, 65, 69, 67, 69, 74], [67, 70, 74, 74, 72, 70, 67, 70, 74, 72, 70, 74],
      [72, 72, 76, 76, 74, 72, 67, 72, 76, 74, 72, 79], [77, 76, 74, 72, 70, 69, 69, 73, 76, 74, 76, 81],
    ],
  },
  {
    name: 'The balloons',
    bpm: 98,
    k: 2,
    A: 'F Am Bb C F Dm Gm C',
    B: 'Dm Am Bb C Dm Am Gm C',
    Q: 'Bb C Am Dm Bb C F C',
    band: 'soft',
    top: 'bell',
    arrive: 'balloons',
    meet: 'R R UR R D DR R LR R',
    at: [0, 4, 8, 12, 16, 20, 24],
    tune: [
      [72, 69, 72, 77, 76, 72, 76, 81], [74, 70, 74, 77, 76, 72, 72, 76], [72, 77, 76, 72, 74, 69, 69, 74],
      [70, 74, 72, 70, 67, 70, 72, 76],
    ],
  },
  {
    name: 'The dig',
    bpm: 108,
    k: 0,
    A: 'Dm Dm G G Bb C Dm A',
    B: 'Gm Dm Gm A Bb C Bb A',
    Q: 'Dm G Dm G Bb C Bb A',
    band: 'funk',
    top: 'brass',
    arrive: 'dig',
    meet: 'D D UD R D DL D UD D',
    at: [0, 3, 6, 8, 11, 14, 16, 19, 22, 24],
    tune: [
      [62, 62, 65, 67, 65, 62, 69, 67, 65, 69, 74], [67, 67, 71, 74, 71, 67, 71, 69, 67, 71, 74],
      [70, 70, 74, 77, 74, 70, 72, 74, 76, 76, 79], [74, 72, 69, 67, 65, 62, 64, 69, 73, 76, 81],
    ],
  },
  {
    name: 'The parade',
    bpm: 116,
    k: -2,
    A: 'F C F C Bb F Gm C',
    B: 'Dm Am Bb F Gm Dm Gm C',
    Q: 'F Bb F C F Bb C C',
    band: 'march',
    top: 'flute',
    arrive: 'parade',
    meet: 'U U R U D U L UD U',
    at: [0, 4, 6, 8, 12, 16, 20, 22, 24],
    tune: [
      [72, 72, 69, 72, 77, 76, 74, 72, 72, 76], [77, 77, 76, 74, 72, 76, 74, 72, 72, 79],
      [74, 74, 70, 74, 77, 77, 76, 74, 72, 77], [74, 70, 72, 74, 70, 72, 74, 76, 72, 76],
    ],
  },
];

// Writes the notes of an opening. The letters and the dog sing, so it also makes a list of who sings
// when (vox).
function writeOpening(o) {
  // 1. Written before.
  if (o.ev) return o;
  // 2. 32 bars of 16 steps.
  const ev = (o.ev = Array.from({ length: 512 }, () => []));
  const vox = (o.vox = []);
  const u = (o.spb = 60 / o.bpm) / 4;
  const K = o.k;
  // 3. Helpers: add a note, and read a line of chords.
  const add = (s, ...a) => ev[s % 512].push(a);
  const ch = (t) => t.split(' ').map((n) => CHORDS[n].map((v) => v + K));
  // 4. The form: A, B, quiet, A.
  const bars = [...ch(o.A), ...ch(o.B), ...ch(o.Q), ...ch(o.A)];
  const SY = 'iuo';
  const n = o.at.length;
  const soft = o.band === 'soft';
  // 5. sing() lets the letters sing one line.
  const sing = (bar, p) =>
    o.at.forEach((s, i) => {
      // 5.1 Which step, how long, and which note?
      const at = bar * 16 + s;
      // 5.2 The last note of a line is a long howl of the dog.
      const how = i === n - 1;
      const len = how ? 7.4 : ((o.at[i + 1] || 24) - s) * 0.88;
      const m = p[i] + K;
      const la = i >= 6 || soft;
      vox.push({ b: at / 4, d: len / 4, g: how ? 4 : la ? 3 : i % 3, how });
      // 5.3 The voice, and later a bell with it.
      add(
        at,
        'sing',
        m - 12,
        len * u,
        how ? ['w', p[i + 1] + K - 12] : [la ? 'a' : SY[i % 3], 0, la ? 2 : i % 3],
      );
      if (bar >= 24 || soft) add(at, 'lead', how ? p[i + 1] + K : m, len, 'bell', 0.45);
    });
  // 6. The melody in the first and the last part.
  o.tune.forEach((p, i) => {
    sing(i * 2, p);
    sing(24 + i * 2, p);
  });
  // 7. The second part: an instrument plays around the chords.
  for (let b = 8; b < 16; b++) {
    const c = bars[b];
    const m = [c[2], c[1] + 12, c[2] + 12, c[1] + 12, c[0] + 12];
    (o.band === 'funk' ? [0, 3, 6, 11, 14] : soft ? [0, 4, 8, 12] : [0, 3, 6, 10, 12]).forEach((s, i) =>
      add(
        b * 16 + s,
        'lead',
        m[i] + 12 - (o.top === 'brass' ? 12 : 0),
        soft ? 3.6 : 2,
        o.top,
        o.top === 'marim' ? 1 : 0.8,
      ),
    );
  }
  // 8. The quiet part: humming.
  for (let b = 16; b < 24; b++) {
    const c = bars[b];
    [c[2], c[1], c[0], b % 2 ? c[2] : c[1]].forEach((v, j) => {
      const at = b * 16 + j * 4;
      add(at, 'sing', v, 3.7 * u, ['m', 0, 2]);
      vox.push({ b: at / 4, d: 0.8, g: 3, hum: 1 });
    });
  }
  // 9. The band, bar by bar.
  bars.forEach((c4, b) => {
    // 9.1 The chord, and in which part we are.
    const c = c4.slice(0, 3);
    const z = b * 16;
    const s = b >> 3;
    const q = s === 2;
    const full = s === 3;
    // 9.2 The bass note, not too high.
    const r = c4[3];
    const n = r > 42 + K ? r - 12 : r;
    const B = o.band;
    // 9.3 Helpers for bass and chords.
    const bass = (i, v, l) => add(z + i, 'bass', v, l, B === 'funk' ? 'slap' : soft ? 'sub' : 'gtr');
    const fifth = n + 7 < 43 + K ? n + 19 : n + 7;
    const cho = (L, k, l, v) => L.forEach((i) => add(z + i, 'chord', c, l, k, v));
    // 9.4 A bouncing beat.
    if (B === 'bounce') {
      bass(0, n + 12, 3);
      bass(8, fifth, 3);
      if (!q) bass(14, n + 12, 1.6);
      cho(q ? [4, 12] : [2, 6, 10, 14], 'piano', 1.6, q ? 0.7 : 0.95);
      if (!q || b % 8 > 3) {
        add(z, 'kick', q ? 0.55 : 0.9);
        add(z + 8, 'kick', q ? 0.5 : 0.85);
        if (!q) add(z + 11, 'kick', 0.45);
      }
    }
    // 9.5 Ska: the chords between the beats.
    if (B === 'ska') {
      [0, 4, 8, 12].forEach((i, k) => bass(i, k % 2 ? fifth : n + 12, 2.6));
      cho(q ? [4, 12] : [2, 6, 10, 14], 'organ', 1.2, q ? 0.8 : 1.3);
      if (!q) [0, 8].forEach((i) => add(z + i, 'kick', 0.85));
      if (full) cho([2, 10], 'clav', 1, 0.6);
    }
    // 9.6 Soft: long notes.
    if (soft) {
      bass(0, n + 12, 7);
      bass(8, fifth, 7);
      cho([0, 8], 'ep', 7, 0.8);
      if (!q) [4, 6, 12, 14].forEach((i, k) => add(z + i, 'arp', c[k % 3] + 12, 'saw', 0.45));
      if (full) add(z, 'kick', 0.5);
    }
    // 9.7 Funk.
    if (B === 'funk') {
      [
        [0, n + 12], [3, n + 12], [6, n + 24], [10, n + 12], [14, fifth],
      ].forEach(([i, v], k) => (!q || k < 2) && bass(i, v, 1.7));
      cho(q ? [4] : [2, 7, 10], 'clav', 1, 1);
      if (!q) [0, 6, 11].forEach((i, k) => add(z + i, 'kick', k ? 0.6 : 0.9));
    }
    // 9.8 A march.
    if (B === 'march') {
      [0, 8].forEach((i, k) => bass(i, k ? fifth : n + 12, 3));
      cho(q ? [4, 12] : [4, 6, 12, 14], 'piano', 1.4, 0.8);
      [0, 8].forEach((i) => add(z + i, 'kick', q ? 0.45 : 0.8));
      if (!q) [2, 3, 4, 6, 10, 11, 12, 14, 15].forEach((i) => add(z + i, 'snare', i % 4 ? 0.16 : 0.4));
    }
    // 9.9 A clap or a snare on 2 and 4.
    if (q || soft) {
      add(z + 4, 'rim', 0.9);
      add(z + 12, 'rim', 0.9);
    } else if (B !== 'march') {
      add(z + 4, full ? 'clap' : 'snare', 0.6);
      add(z + 12, full ? 'clap' : 'snare', 0.65);
    }
    // 9.10 A shaker.
    for (let i = 0; i < 16; i += soft ? 4 : 2) {
      add(z + i, 'shk', i % 4 ? 1 : 0.5);
    }
    // 9.11 Everything on in the last part.
    if (full && !soft) {
      for (let i = 2; i < 16; i += 4) {
        add(z + i, 'ohat', 0.5);
      }
      if (B !== 'funk') {
        for (let i = 0; i < 16; i += 2) {
          add(z + i, 'arp', c[(i / 2) % 3] + 24, 'saw', 0.7);
        }
      }
    }
    // 9.12 A fill at the end of a part, and a cymbal at the start.
    if (b % 8 === 7 && !soft)
      [8, 10, 12, 13, 14, 15].forEach((i, k) => add(z + i, 'tom', 210 - k * 17, 0.55));
    if (b % 8 === 0 && b) add(z, 'crash', soft ? 0.3 : 0.6);
  });
  // 10. In order of time.
  vox.sort((a, b) => a.b - b.b);
  return o;
}

// The opening that plays now.
let opening = null;

// Chooses one: the one from the settings, or a random one.
function pickOpening() {
  // 1. Is there a choice in the settings?
  const n = opt.opn || 0;
  let i = n - 1;
  // 2. A random one, but not the same as last time.
  if (!n) {
    const last = load('lastopen', {}).i;
    do {
      i = Math.floor(Math.random() * OPENINGS.length);
    } while (i === last);
    save('lastopen', { i });
  }
  return (opening = writeOpening(OPENINGS[i]));
}

// Is the player looking for a song? Then the title song would only be in the way.
const choosing = () => menus.length > 1 && ['Choose the music', 'Career', 'Practice'].includes(menus[1].t);

// Should the title song play?
const titleMusic = () => !choosing() && ac && ac.state === 'running' && opt.song !== 0;
