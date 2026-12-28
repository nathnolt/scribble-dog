/*
  Finds the beat in a recording, just by listening:

    1. cut the sound in pieces of 1/100 second and see which tones are in them
    2. see where a tone gets suddenly stronger: there a note begins
    3. try all tempos, and see which one fits those moments the best
    4. for each good tempo try where the beat falls
    5. choose between them with points that were learned from many songs
    6. put the beats in place; when the tempo wanders, follow it
*/

// How much each kind of point counts (step 5). Learned from songs of which the beat is known.
const POINT_WEIGHTS = [
  0.424, 0.126, -0.108, 0.794, 1.127, 0.052, 0.008, -0.464, 0.685, 0.2, -0.034, 0.053, 0.333, 0.051, 0.094,
];

// x is the sound (one side), sr the sample rate.
function findBeat(x, sr) {
  // 1. Work with half the samples when there are more than we need. Pieces are 1024 samples, 100 per
  // second.
  const PI = Math.PI;
  const dec = sr > 32000 ? 2 : 1;
  const fs = sr / dec;
  const W = 1024;
  const hop = Math.round(fs / 100);
  const fps = fs / hop;
  const len = Math.min(x.length, sr * 300);
  const N = Math.floor((len / dec - W) / hop);
  // 2. Too short.
  if (N < 800) return null;
  // 3. Make it smaller.
  const y = new Float32Array(Math.floor(len / dec));
  for (let i = 0; i < y.length; i++) {
    y[i] = dec === 2 ? (x[2 * i] + x[2 * i + 1]) / 2 : x[i];
  }
  // 4. Tables for the Fourier transform, which tells which tones are in a piece.
  const win = new Float32Array(W);
  const cs = new Float32Array(W / 2);
  const sn = new Float32Array(W / 2);
  const rev = new Uint16Array(W);
  for (let i = 0; i < W; i++) {
    win[i] = 0.5 - 0.5 * Math.cos((2 * PI * i) / W);
    let r = 0;
    for (let b = 0; b < 10; b++) {
      r |= ((i >> b) & 1) << (9 - b);
    }
    rev[i] = r;
  }
  for (let i = 0; i < W / 2; i++) {
    cs[i] = Math.cos((2 * PI * i) / W);
    sn[i] = Math.sin((2 * PI * i) / W);
  }
  // 5. The ear hears tones in bands: 40 of them, from low to high.
  const NB = 40;
  const ed = [];
  for (let i = 0; i <= NB + 1; i++) {
    ed.push((40 * Math.pow(10000 / 40, i / (NB + 1)) * W) / fs);
  }
  // 6. Room for the results: strength per band, loudness, and which notes of the scale there are.
  const re = new Float32Array(W);
  const im = new Float32Array(W);
  const mg = new Float32Array(W / 2);
  const S = new Float32Array(N * NB);
  const lev = new Float32Array(N);
  const chroma = new Float64Array(12);
  const CH = [];
  for (let k = 16; k < 120; k++) {
    CH.push([k, ((Math.round(69 + 12 * Math.log2((k * fs) / W / 440)) % 12) + 12) % 12]);
  }
  const B = [];
  for (let b = 0; b < NB; b++) {
    const l = ed[b];
    const c = Math.max(ed[b + 1], l + 1);
    const h = Math.max(ed[b + 2], c + 1);
    const w = [];
    for (let k = Math.max(1, Math.floor(l)); k <= Math.min(W / 2 - 1, Math.ceil(h)); k++) {
      const v = k <= c ? (k - l) / (c - l) : (h - k) / (h - c);
      if (v > 0) w.push([k, v]);
    }
    B.push(w);
  }
  // 7. Step 1: go through the pieces.
  for (let t = 0; t < N; t++) {
    const o = t * hop;
    // 7.1 Take one, with soft edges.
    for (let i = 0; i < W; i++) {
      re[rev[i]] = y[o + i] * win[i];
    }
    im.fill(0);
    // 7.2 The Fourier transform.
    for (let s = 2; s <= W; s *= 2) {
      const h = s / 2;
      const st = W / s;
      for (let i = 0; i < W; i += s) {
        for (let j = 0, k = 0; j < h; j++, k += st) {
          const a = i + j;
          const b = a + h;
          const tr = re[b] * cs[k] + im[b] * sn[k];
          const ti = im[b] * cs[k] - re[b] * sn[k];
          re[b] = re[a] - tr;
          im[b] = im[a] - ti;
          re[a] += tr;
          im[a] += ti;
        }
      }
    }
    // 7.3 How strong is each tone?
    for (let k = 0; k < W / 2; k++) {
      mg[k] = Math.sqrt(re[k] * re[k] + im[k] * im[k]);
    }
    // 7.4 The loudness.
    let e = 0;
    for (let k = 1; k < W / 2; k++) {
      e += mg[k];
    }
    lev[t] = Math.sqrt(e / W);
    // 7.5 The notes of the scale.
    for (const [k, c] of CH) {
      chroma[c] += mg[k] / (e + 1);
    }
    // 7.6 The bands.
    for (let b = 0; b < NB; b++) {
      let v = 0;
      for (const [k, w] of B[b]) {
        v += mg[k] * w;
      }
      S[t * NB + b] = Math.log10(1 + v * 10);
    }
  }
  // 8. Step 2: see what gets stronger, for everything together and for five parts from low to high.
  const all = new Float32Array(N);
  const low = new Float32Array(N);
  const mid = new Float32Array(N);
  const lag = 2;
  const GB = [7, 13, 23, 34, NB];
  const gr = GB.map(() => new Float32Array(N));
  // 9. Compare each piece with the one two earlier.
  for (let t = lag; t < N; t++) {
    let a = 0;
    let g = 0;
    // 9.1 The next band. Also look at its neighbours, so that a voice that slides doesn't count.
    for (let b = 0; b < NB; b++) {
      while (b >= GB[g]) {
        g++;
      }
      const p = (t - lag) * NB + b;
      const q = Math.max(S[p], b ? S[p - 1] : 0, b < NB - 1 ? S[p + 1] : 0);
      const d = S[t * NB + b] - q;
      if (d > 0) {
        a += d;
        gr[g][t] += d;
      }
    }
    all[t] = a;
    low[t] = gr[0][t];
    mid[t] = gr[3][t];
  }
  // 10. norm() takes away what is always there, so that quiet parts count too.
  const norm = (e) => {
    // 10.1 The average of the second around it.
    const w = Math.round(fps * 0.5);
    const c = new Float64Array(N + 1);
    for (let i = 0; i < N; i++) {
      c[i + 1] = c[i] + e[i];
    }
    const o = new Float32Array(N);
    let s = 0;
    for (let i = 0; i < N; i++) {
      const a = Math.max(0, i - w);
      const b = Math.min(N, i + w + 1);
      o[i] = Math.max(0, e[i] - (c[b] - c[a]) / (b - a));
      s += o[i] * o[i];
    }
    // 10.2 Make it equally strong for all songs.
    s = Math.sqrt(s / N) || 1;
    for (let i = 0; i < N; i++) {
      o[i] = Math.min(6, o[i] / s);
    }
    return o;
  };
  // 11. The results; low notes count extra.
  const A = norm(all);
  const Lw = norm(low);
  const M = norm(mid);
  const mix = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    mix[i] = A[i] + 0.6 * Lw[i];
  }
  // 12. sm() makes it smoother.
  const sm = (e) => {
    const o = new Float32Array(N);
    for (let i = 2; i < N - 2; i++) {
      o[i] = ((e[i - 2] + 2 * e[i - 1] + 3 * e[i] + 2 * e[i + 1] + e[i + 2]) / 9) * 1.8;
    }
    return o;
  };
  const F = sm(mix);
  const FL = sm(Lw);
  const FM = sm(M);
  const E = gr.map((e) => sm(norm(e)));
  // 13. Step 3: how much does the sound look like itself, k pieces later?
  const mx = Math.min(N - 1, Math.ceil(fps * 8.2));
  const r = new Float32Array(mx + 2);
  let mean = 0;
  for (const v of F) {
    mean += v;
  }
  mean /= N;
  for (let k = 0; k <= mx; k++) {
    let z = 0;
    for (let i = k; i < N; i++) {
      z += (F[i] - mean) * (F[i - k] - mean);
    }
    r[k] = z / (N - k);
  }
  // 14. at() reads a value between two pieces.
  const at = (e, q) => {
    const i = Math.floor(q);
    return i < 0 || i >= e.length - 1 ? 0 : e[i] + (e[i + 1] - e[i]) * (q - i);
  };
  // 15. sal() gives points to a tempo: it should fit after 1, 2, 4 and 8 beats, and not in between.
  const r0 = r[0] || 1;
  const sal = (b) => {
    // 15.1 Add up how well it fits.
    const p = (60 * fps) / b;
    let s = 0;
    [[1, 1], [2, 1], [3, 0.3], [4, 1], [8, 0.5]].forEach(([m, w]) => {
      if (m * p < mx) s += (w * at(r, m * p)) / r0;
    });
    // 15.2 Take away points when it also fits in between.
    s -=
      (0.5 * (at(r, p * 1.5) + at(r, p * 2.5) + at(r, p * 3.5) + at(r, p * 0.75) + at(r, p * 1.25))) /
      r0 /
      2.5;
    return s * Math.exp(-0.5 * (Math.log2(b / 125) / 0.8) ** 2);
  };
  // 16. Try all tempos, and keep the eight best.
  const T = [];
  for (let b = 60; b <= 190; b += 0.5) {
    T.push([b, sal(b)]);
  }
  const cand = T.filter(([b, s], i) => s > (T[i - 1]?.[1] ?? -9) && s >= (T[i + 1]?.[1] ?? -9))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
  if (!cand.length) cand.push([120, 0]);
  // 17. power() is another test: how well does a wave of this tempo fit?
  const HM = [1, 2, 4];
  const power = (b) => {
    let s = 0;
    for (const h of HM) {
      const w = (2 * PI * b * h) / 60 / fps;
      let a = 0;
      let c = 0;
      const cw = Math.cos(w);
      const sw = Math.sin(w);
      let p = 1;
      let q = 0;
      for (let i = 0; i < N; i++) {
        a += F[i] * p;
        c += F[i] * q;
        const z = p * cw - q * sw;
        q = p * sw + q * cw;
        p = z;
      }
      s += Math.sqrt(a * a + c * c) / (h === 1 ? 1 : 1.2);
    }
    return s / N;
  };
  // 18. fit() looks closer around a tempo, until it is very precise.
  const fit = (b0) => {
    // 18.1 Three rounds, each more precise.
    let b = b0;
    let bs = power(b0);
    for (const [rg, st] of [[1, 0.1], [0.1, 0.02], [0.02, 0.004]]) {
      const c = b;
      for (let q = c - rg; q <= c + rg + 1e-9; q += st) {
        const v = power(q);
        if (v > bs) {
          bs = v;
          b = q;
        }
      }
    }
    return b;
  };
  // 19. comb() is how strong the sound is on all beats, with tempo p, starting at o.
  const comb = (e, p, o, i0 = 0, i1 = N) => {
    // 19.1 Add up all beats between i0 and i1.
    let s = 0;
    let n = 0;
    for (let q = o + Math.ceil((i0 - o) / p) * p; q < i1 - 1; q += p) {
      if (q < 0) continue;
      s += at(e, q);
      n++;
    }
    // 19.2 The average.
    return n ? s / n : 0;
  };
  // 20. Step 4: for the six best tempos.
  const best = [];
  for (const [b0, s0] of cand.slice(0, 6)) {
    // 20.1 The precise tempo.
    const b = fit(b0);
    const p = (60 * fps) / b;
    // 20.2 Fold the song: put every two beats on top of each other, to see what a beat looks like.
    const K = 48;
    const pr = [F, ...E].map((e) => {
      const c = Array.from({ length: K * 2 }, (_, k) => comb(e, 2 * p, (k / K) * p));
      const m = c.reduce((x, y) => x + y) / c.length || 1;
      return c.map((v) => v / m);
    });
    // 20.3 Where are the peaks?
    let k0 = 0;
    let kv = -1;
    for (let k = 0; k < K / 4; k++) {
      let v = 0;
      for (let j = 0; j < 8; j++) {
        v += pr[0][(k + (j * K) / 4) % (2 * K)] ** 1.5;
      }
      if (v > kv) {
        kv = v;
        k0 = k;
      }
    }
    // 20.4 Try four places for the beat.
    for (let j = 0; j < 4; j++) {
      // 20.4.1 Find the exact place.
      let o = ((k0 + (j * K) / 4) / K) * p;
      let fv = -1;
      let fo = o;
      for (let q = o - p / 24; q <= o + p / 24; q += 0.1) {
        const v = comb(F, p, q);
        if (v > fv) {
          fv = v;
          fo = q;
        }
      }
      // 20.4.2 What do we know? How strong it is on the beat, halfway, and which drums take turns.
      const k = Math.round((fo / p) * K);
      const g = (e, d) => pr[e][(((k + d) % (2 * K)) + 2 * K) % (2 * K)];
      const on = (e) => (g(e, 0) + g(e, K)) / 2;
      const hf = (e) => (g(e, K / 2) + g(e, K * 1.5)) / 2;
      const bk = (e) => Math.abs(g(e, 0) - g(e, K));
      const bh = (e) => Math.abs(g(e, K / 2) - g(e, K * 1.5));
      const l = Math.log2(b / 120);
      // 20.4.3 Step 5: count the points.
      const f = [
        s0,
        l,
        l * l,
        on(0),
        hf(0),
        ...[1, 2, 3, 4, 5].map((e) => on(e) - hf(e)),
        bk(4) - bh(4),
        bk(1) - bh(1),
        bk(5) - bh(5),
        bk(3) - bh(3),
        Math.min(4, on(1)),
      ].map((v) => Math.max(-4, Math.min(4, v)));
      let z = 0;
      for (let i = 0; i < f.length; i++) {
        z += f[i] * POINT_WEIGHTS[i];
      }
      best.push({ b, p, o: fo, f, score: z, on: on(0), of: hf(0) });
    }
  }
  // 21. The best one first.
  best.sort((a, b) => b.score - a.score);
  // 22. The middle of a piece is later than its start.
  const shift0 = W / 2 / fs + -0.005;
  // 23. The key of the song: compare its notes with what songs in each key usually have.
  const KM = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
  const Km = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
  let key = { root: 0, minor: false };
  let kb = -1e9;
  // 24. Try all twelve, major and minor.
  for (let r = 0; r < 12; r++) {
    for (const [pf, mi] of [[KM, false], [Km, true]]) {
      const mp = pf.reduce((a, b) => a + b) / 12;
      const mc = chroma.reduce((a, b) => a + b) / 12;
      let a = 0;
      let b = 0;
      for (let i = 0; i < 12; i++) {
        a += (pf[i] - mp) * (chroma[(i + r) % 12] - mc);
        b += (pf[i] - mp) ** 2;
      }
      a /= Math.sqrt(b);
      if (a > kb) {
        kb = a;
        key = { root: r, minor: mi };
      }
    }
  }
  // 25. loud() says how loud it is at second t.
  const loud = (t) => {
    // 25.1 The two seconds after t.
    const a = Math.max(0, Math.round((t - shift0) * fps));
    const e = Math.min(N, a + Math.round(2 * fps));
    let s = 0;
    for (let i = a; i < e; i++) {
      s += lev[i];
    }
    // 25.2 The average.
    return s / Math.max(1, e - a);
  };
  // 26. finish() makes the answer out of a list of beats.
  const finish = (bt, steady, G) => {
    // 26.1 Which of the four beats is the first of the bar? The one with the most bass.
    let bar = 0;
    let bm = -1;
    for (let k = 0; k < 4; k++) {
      let s = 0;
      let n = 0;
      for (let i = k; i < bt.length; i += 4) {
        s += at(FL, bt[i]) + 0.5 * at(F, bt[i]) - 0.4 * at(FM, bt[i]);
        n++;
      }
      if (n && s / n > bm) {
        bm = s / n;
        bar = k;
      }
    }
    // 26.2 pk() is the strongest moment around a place.
    const pk = (q) => {
      let m = 0;
      for (let i = Math.max(0, Math.round(q) - 3); i <= Math.min(N - 1, Math.round(q) + 3); i++) {
        m = Math.max(m, F[i]);
      }
      return m;
    };
    // 26.3 How sure are we? Compare with the other candidates.
    const shift = shift0;
    const conf = G.tap ? 1 : 1 / best.reduce((z, c) => z + Math.exp(3 * (c.score - best[0].score)), 0);
    // 26.4 For each beat: how strong is it on the beat, halfway, and on the quarters?
    const make = (q) => {
      const g = [];
      for (let i = 0; i < bt.length - 1; i++) {
        g.push(bt[i] + ((bt[i + 1] - bt[i]) * q) / 4);
      }
      return {
        bt: g.map((i) => i / fps + shift),
        on: g.map(pk),
        half: g.map((i, k) => (k + 1 < g.length ? pk((i + g[k + 1]) / 2) : 0)),
        q1: g.map((i, k) => (k + 1 < g.length ? pk(i + (g[k + 1] - i) / 4) : 0)),
        q3: g.map((i, k) => (k + 1 < g.length ? pk(i + (g[k + 1] - i) * 0.75) : 0)),
        bpm: (60 * fps * (g.length - 1)) / (g[g.length - 1] - g[0]),
        steady,
        bar,
        conf,
        q,
        make,
      };
    };
    return bt.length < 16 ? null : { ...make(0), key, loud, retap, grid, hit };
  };
  // 27. hit() says how well a list of beats fits the sound.
  const hit = (bt) => {
    // 27.1 The strength on the beats, minus what is in between them.
    const v = bt.map((t) => (t - shift0) * fps).filter((q) => q >= 0 && q < N - 1);
    const m = (e, l) => l.reduce((s, q) => s + at(e, q), 0) / (l.length || 1);
    const h = v.slice(1).map((q, i) => (q + v[i]) / 2);
    return m(F, v) + 0.7 * m(FL, v) - 0.5 * m(F, h) - 0.35 * m(FL, h);
  };
  const grid = (bt) => build({ bt, tap: 1 });
  // 28. build() is step 6: puts the beats in place.
  const build = (G) => {
    // 28.1 Does the song keep its tempo? See if the beat is at the same place all the time.
    const wn = Math.round(12 * fps);
    const dv = [];
    for (let i0 = 0; i0 + wn <= N; i0 += wn >> 1) {
      let m = 0;
      let mo = 0;
      let av = 0;
      let c = 0;
      for (let o = -G.p / 8; o < G.p / 8; o += 1) {
        const v = comb(F, G.p, G.o + o, i0, i0 + wn);
        av += v;
        c++;
        if (v > m) {
          m = v;
          mo = o;
        }
      }
      if (m > (1.25 * av) / c) dv.push(mo / fps);
    }
    const offs = dv.map(Math.abs).sort((a, b) => a - b);
    const steady = !dv.length || offs[Math.floor(offs.length * 0.7)] < 0.035;
    // 28.2 The beats are known already (from a file).
    if (G.bt) {
      const v = G.bt.map((t) => (t - shift0) * fps).filter((q) => q >= 0 && q < N - 1);
      return finish(v, true, G);
    }
    // 28.3 Too fast or too slow to walk on: take twice or half the tempo.
    let bt = [];
    let P = G.p;
    if (P * 2 < (fps * 60) / 75 && (60 * fps) / P > 150) P *= 2;
    if (!G.tap && (60 * fps) / P < 80) P /= 2;
    if (steady) {
      // 28.4.A It keeps its tempo: the same distance everywhere.
      let o = G.o;
      if (
        P > G.p * 1.5 &&
        comb(FL, P, o + G.p) + 0.5 * comb(F, P, o + G.p) > comb(FL, P, o) + 0.5 * comb(F, P, o)
      )
        o += G.p;
      while (o - P >= 0) {
        o -= P;
      }
      for (let q = o; q < N; q += P) {
        bt.push(q);
      }
    } else {
      // 28.4.B It wanders: look for the tempo around each second.
      const per = new Float32Array(N);
      const win2 = Math.round(8 * fps);
      const stp = Math.round(fps);
      let prev = P;
      const loc = [];
      for (let c = 0; c < N; c += stp) {
        const a = Math.max(0, c - win2 / 2);
        const e = Math.min(N, c + win2 / 2);
        let bp = prev;
        let bv = -1;
        // 28.4.B.1 Try tempos close to the one before.
        for (let q = P * 0.75; q <= P * 1.34; q *= 1.006) {
          let z = 0;
          for (const m of [1, 2, 4]) {
            const k = Math.round(q * m);
            let s = 0;
            for (let i = a + k; i < e; i++) {
              s += F[i] * F[i - k];
            }
            z += s / Math.max(1, e - a - k);
          }
          z *= Math.exp(-0.5 * (Math.log2(q / prev) / 0.12) ** 2);
          if (z > bv) {
            bv = z;
            bp = q;
          }
        }
        loc.push(bp);
        prev = prev * 0.5 + bp * 0.5;
      }
      // 28.4.B.2 The tempo at every moment.
      for (let i = 0; i < N; i++) {
        per[i] = loc[Math.min(loc.length - 1, Math.round(i / stp))];
      }
      // 28.4.B.3 Now find the best road from beat to beat: strong moments, at about the right distance.
      const D = new Float32Array(N);
      const bk = new Int32Array(N).fill(-1);
      const U = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        U[i] = F[i] + 0.9 * FL[i];
      }
      // 28.4.B.4 For each moment: which one was the beat before it?
      for (let i = 0; i < N; i++) {
        const p = per[i];
        let m = -1e9;
        let mj = -1;
        for (let j = Math.max(0, Math.floor(i - 1.8 * p)); j <= i - p * 0.55; j++) {
          const g = D[j] - 300 * Math.log((i - j) / p) ** 2;
          if (g > m) {
            m = g;
            mj = j;
          }
        }
        D[i] = U[i] + (m > 0 ? m : 0);
        bk[i] = m > 0 ? mj : -1;
      }
      // 28.4.B.5 Start at the best end, and walk back.
      let e = N - 1;
      for (let i = Math.max(0, N - Math.round(P)); i < N; i++) {
        if (D[i] > D[e]) e = i;
      }
      while (e >= 0) {
        bt.push(e);
        e = bk[e];
      }
      bt.reverse();
    }
    return finish(bt, steady, G);
  };
  // 29. retap(): the player has pressed along with the beat.
  const retap = (taps) => {
    // 29.1 His tempo, without the odd ones.
    const d = taps
      .slice(1)
      .map((t, i) => t - taps[i])
      .sort((a, b) => a - b);
    const m = d[d.length >> 1];
    let b = 60 / d.filter((v) => Math.abs(v / m - 1) < 0.25).reduce((a, v, i, z) => a + v / z.length, 0);
    // 29.2 Not too slow or too fast.
    while (b < 60) {
      b *= 2;
    }
    while (b > 190) {
      b /= 2;
    }
    // 29.3 Look closer around it.
    let f = b;
    let fv = -1;
    for (let q = b * 0.94; q <= b * 1.06; q += 0.05) {
      const v = power(q);
      if (v > fv) {
        fv = v;
        f = q;
      }
    }
    // 29.4 When does he press, on average?
    const p = (60 * fps) / f;
    let c = 0;
    let s2 = 0;
    for (const t of taps) {
      const a = 2 * PI * ((((t - shift0) * fps) / p) % 1);
      c += Math.cos(a);
      s2 += Math.sin(a);
    }
    const o0 = ((Math.atan2(s2, c) / 2 / PI + 1) % 1) * p;
    // 29.5 The strongest place close to that.
    let o = o0;
    let ov = -1;
    for (let q = o0 - p * 0.12; q <= o0 + p * 0.12; q += 0.1) {
      const v = comb(F, p, q) * Math.exp(-(((q - o0) / p / 0.1) ** 2) * 0.5);
      if (v > ov) {
        ov = v;
        o = q;
      }
    }
    return build({ b: f, p, o, on: comb(F, p, o), of: 0, score: 9, tap: 1 });
  };
  return build(best[0]);
}

// Uses the exact notes of a file to say where steps can be.
function withNotes(a, hits) {
  // 1. There are none.
  if (!hits) return a;
  // 2. Do most of them fit the beat? Then use them.
  const G = notesOnBeats(a.bt, hits);
  return G.fit < 0.6
    ? { ...a, hits, fit: G.fit }
    : { ...a, on: G.on, half: G.half, q1: G.q1, q3: G.q3, qtr: G.qtr, notes: 1, fit: G.fit, hits };
}
