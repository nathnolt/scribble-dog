/*
  Works with the exact times of notes (from tracker and MIDI files).
*/

// Says for each beat how many notes are on it, halfway, and on the quarters.
function notesOnBeats(bt, hits) {
  // 1. Empty lists.
  const n = bt.length;
  const A = () => Array(n).fill(0);
  const on = A();
  const half = A();
  const q1 = A();
  const q3 = A();
  const t3 = A();
  let k = 0;
  let all = 0;
  let good = 0;
  // 2. Go through the notes.
  for (const [t, w] of hits) {
    // 2.1 Outside of the song.
    if (t < bt[0] - 0.03 || t >= bt[n - 1]) continue;
    // 2.2 Which beat is just before it?
    while (k + 2 < n && bt[k + 1] <= t + 0.012) {
      k++;
    }
    while (k > 0 && bt[k] > t + 0.012) {
      k--;
    }
    // 2.3 Where between two beats is it?
    const L = bt[k + 1] - bt[k];
    const u = (t - bt[k]) / L;
    const near = (v) => abs(u - v) * L < 0.022;
    all++;
    // 2.4 Count it at the right place.
    if (near(0)) {
      on[k] += w;
    } else if (near(1)) {
      on[k + 1] += w;
    } else if (near(0.5)) {
      half[k] += w;
    } else if (near(0.25)) {
      q1[k] += w;
    } else if (near(0.75)) {
      q3[k] += w;
    } else if (near(1 / 3) || near(2 / 3) || near(1 / 6) || near(5 / 6)) {
      t3[k] += w;
    } else {
      continue;
    }
    good++;
  }
  return { on, half, q1, q3, qtr: q1.map((v, i) => v + q3[i]), t3, fit: all ? good / all : 0 };
}

// How strong a beat is: many notes on it, few in between.
const pulseOf = (g) => {
  // 1. Add them up.
  const s = (a) => a.reduce((x, y) => x + y, 0);
  const b = s(g.on);
  const h = s(g.half);
  return (b - 0.55 * h) / (b + h + s(g.qtr) + s(g.t3) + 1);
};

// Finds the beat from the notes alone. For MIDI files that were played by hand, where the beats in the
// file mean nothing.
function solveBeat(hits) {
  // 1. Not enough notes.
  const H = hits.filter((h) => h[0] >= 0 && h[0] < 300);
  if (H.length < 40) return null;
  const W = H.reduce((s, h) => s + h[1], 0);
  const end = H[H.length - 1][0];
  // 2. S() says how well all notes fit a tempo b (and m times that), and when the beat falls.
  const S = (b, m) => {
    // 2.1 Turn a pointer once per beat, and see where the notes push it.
    let x = 0;
    let y = 0;
    const w = (2 * PI * b * m) / 60;
    for (const [t, v] of H) {
      x += v * cos(w * t);
      y += v * sin(w * t);
    }
    // 2.2 How far it got, and in which direction.
    return [Math.hypot(x, y) / W, Math.atan2(y, x)];
  };
  // 3. Points for a tempo; common tempos get a bit more.
  const val = (b) => S(b, 4)[0] + 0.8 * S(b, 2)[0] + 0.7 * S(b, 1)[0];
  const pri = (b) => Math.exp(-0.5 * (Math.log2(b / 112) / 0.7) ** 2);
  // 4. Try all of them.
  const L = [];
  const st = max(0.02, min(0.08, 6 / end));
  for (let b = 66; b <= 168; b += st) {
    L.push([b, val(b) * pri(b)]);
  }
  L.sort((a, b) => b[1] - a[1]);
  // 5. Look closer around the best one.
  let b = L[0][0];
  let bv = val(b);
  for (let d = st / 2; d > 0.001; d /= 2) {
    for (const c of [b - d, b + d]) {
      const v = val(c);
      if (v > bv) {
        bv = v;
        b = c;
      }
    }
  }
  // 6. When is the first beat?
  const P = 60 / b;
  const o1 = ((S(b, 1)[1] / 2 / PI + 1) % 1) * P;
  const q = P / 4;
  const o4 = ((S(b, 4)[1] / 2 / PI + 1) % 1) * q;
  let o = o4 + Math.round((o1 - o4) / q) * q;
  while (o >= P) {
    o -= P;
  }
  while (o < 0) {
    o += P;
  }
  // 7. Make the beats.
  const bt = [];
  for (let t = o; t < end + P; t += P) {
    bt.push(t);
  }
  return { bt, b, G: notesOnBeats(bt, hits) };
}
