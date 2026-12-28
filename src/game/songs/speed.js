/*
  Playing slower or faster. Just playing a recording faster would also make it
  higher, so the sound is cut into small pieces that are put closer together or
  further apart.
*/

// The games. There is one now; the rules would also work for others.
const GAMES = [ribbon];

// The speed that the player chose (1 = normal).
const chosenRate = () => (opt.rate || 100) / 100;

// Does something as if the speed was normal.
const fullSpeed = (f) => {
  // 1. Change it for a moment and put it back.
  const k = opt.rate;
  opt.rate = 100;
  const r = f();
  opt.rate = k;
  return r;
};

// Gives the same song at the chosen speed: all times are different, the sound comes later.
function atSpeed(t) {
  // 1. Always start from the original.
  t = t?.src0 || t;
  const k = chosenRate();
  // 2. Normal speed.
  if (!t || k === 1) return t;
  // 3. We have it already.
  if (t.fast?.src0 === t && t.fast.rate === k) return t.fast;
  // 4. Change all times.
  return (t.fast = {
    ...t,
    fast: null,
    src0: t,
    rate: k,
    bpm: t.bpm * k,
    bt: t.bt.map((x) => x / k),
    hits: t.hits ? t.hits.map((h) => [h[0] / k, ...h.slice(1)]) : t.hits,
    buf: null,
  });
}

// Makes the sound longer or shorter without changing how high it is. off() tells if it is no longer
// needed.
async function stretchSound(buf, k, off) {
  // 1. The pieces are 2048 samples long and overlap half.
  const n = buf.length;
  const sr = buf.sampleRate;
  const W = 2048;
  const hop = W / 2;
  const out = Math.ceil(n / k) + W;
  // 2. The sound, both sides, and mixed into one for comparing.
  const ch = [...Array(buf.numberOfChannels)].map((_, i) => buf.getChannelData(i));
  const o = ch.map(() => new Float32Array(out));
  const mono = ch.length > 1 ? ch[0].map((v, i) => v + ch[1][i]) : ch[0];
  // 3. A soft start and end for each piece.
  const w = new Float32Array(W).map((_, i) => 0.5 - 0.5 * cos((2 * PI * i) / W));
  // 4. How far a piece may move to fit better.
  const R = Math.round(sr * 0.0085);
  let at = 0;
  // 5. fit() says how well two pieces look alike.
  const fit = (want, c) => {
    // 5.1 Multiply them: what goes up and down together gives a high number.
    let s = 0;
    for (let j = 0; j < 1024; j += 8) {
      s += mono[want + j] * mono[c + j];
    }
    // 5.2 Correct for loudness.
    let e = 1e-4;
    for (let j = 0; j < 1024; j += 32) {
      e += mono[c + j] ** 2;
    }
    return s / Math.sqrt(e);
  };
  // 6. Piece by piece.
  for (let f = 0, p = 0; p < out - W; f++, p += hop) {
    // 6.1 Where should it come from?
    let c = max(0, Math.round((p + hop) * k - hop));
    // 6.2 Look around that place for the part that continues the last piece the best. Then you don't hear
    // the cut.
    if (f) {
      const want = at + hop;
      if (c + W + R >= n || want + W >= n) break;
      // 6.2.1 First with big steps.
      let best = -1e9;
      let b = c;
      for (let d = -R; d <= R; d += 5) {
        if (c + d < 0) continue;
        const s = fit(want, c + d);
        if (s > best) {
          best = s;
          b = c + d;
        }
      }
      // 6.2.2 Then precisely.
      let b2 = b;
      for (let d = -4; d <= 4; d++) {
        if (b + d < 0) continue;
        const s = fit(want, b + d);
        if (s > best) {
          best = s;
          b2 = b + d;
        }
      }
      c = b2;
    }
    at = c;
    // 6.3 Add it, on both sides.
    for (let q = 0; q < ch.length; q++) {
      const a = ch[q];
      const z = o[q];
      for (let j = 0; j < W; j++) {
        z[p + j] += a[c + j] * (f || j >= hop ? w[j] : 1);
      }
    }
    // 6.4 Let other work go first, now and then.
    if (f % 150 === 149) {
      await new Promise((r) => setTimeout(r));
      if (off?.()) return null;
    }
  }
  // 7. Put it in a buffer that can be played.
  const b = ac.createBuffer(ch.length, out, sr);
  o.forEach((z, i) => b.copyToChannel(z, i));
  return b;
}
