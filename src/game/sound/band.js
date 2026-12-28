/*
  The band: it turns the list of notes of a built-in tune into real sound.
  Every drum, bass, chord and lead is calculated here from plain waves and
  noise; there are no recordings. This is heavy work, so it doesn't run while
  you play: a second thread makes the song ahead of time, in pieces of a bar,
  and the player (band_player.js) puts those pieces behind each other.
  BAND has to be one single function without anything from outside, because its
  text is sent to that second thread.
*/

// Makes a band that works at sample rate sr. It gives back one function: render.
function BAND(sr) {
  // 1. Short names for the maths.
  const PI = Math.PI;
  const TAU = 2 * PI;
  const abs = Math.abs;
  const min = Math.min;
  const max = Math.max;
  const exp = Math.exp;
  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
  const F32 = Float32Array;
  // 2. The frequency of a note number.
  const hz = (m) => 440 * 2 ** ((m - 69) / 12);
  // 3. Random numbers that are the same every time (see seededRandom in compose.js).
  let sd = 1;
  const rnd = () => {
    // 3.1 Shuffle the bits.
    sd = (sd + 0x6d2b79f5) | 0;
    let t = Math.imul(sd ^ (sd >>> 15), 1 | sd);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  // 4. A table with one sine wave; reading a table is much faster than calculating.
  const TS = 2048;
  const SIN = new F32(TS + 1);
  for (let i = 0; i <= TS; i++) {
    SIN[i] = Math.sin((TAU * i) / TS);
  }
  // 5. Makes tables for a wave with overtones. There are eleven, each with half as many overtones, so
  // that high notes don't sound harsh.
  const waves = (amp) => {
    const T = [];
    // 5.1 One table for each octave.
    for (let k = 0; k < 11; k++) {
      // 5.1.1 How many overtones fit.
      const H = max(1, 1024 >> k);
      const t = new F32(TS + 1);
      // 5.1.2 Add them up, the highest ones a bit softer.
      for (let h = 1; h <= H; h++) {
        const a = amp(h);
        if (!a) continue;
        const soft = a * (H > 8 ? 1 - (0.5 * h) / H : 1);
        for (let i = 0; i < TS; i++) {
          t[i] += soft * SIN[(i * h) & (TS - 1)];
        }
      }
      // 5.1.3 One extra value at the end, so that reading between two values always works.
      t[TS] = t[0];
      T.push(t);
    }
    return T;
  };
  // 6. The waves we have: saw, square, triangle, pulse and organ. They are made the first time they are
  // needed.
  const WV = {};
  const wave = (k) =>
    (WV[k] ||=
      k === 'sin'
        ? null
        : waves(
            {
              // A sound with all overtones: sharp.
              saw: (h) => 0.6 / h,
              // Only the odd overtones: hollow.
              sqr: (h) => (h & 1 ? 0.8 / h : 0),
              // Odd overtones that die out fast: soft.
              tri: (h) => (h & 1 ? (0.8 * (h & 2 ? -1 : 1)) / h / h : 0),
              // A thin, nasal sound.
              pul: (h) => (0.75 * Math.sin(PI * h * 0.25)) / h,
              // The pipes of an organ.
              org: (h) => [0, 0.5, 0.42, 0.3, 0.2, 0, 0.12, 0, 0.14][h] || 0,
            }[k],
          ));
  // 7. Which table fits this frequency?
  const table = (k, f) =>
    k === 'sin' ? SIN : wave(k)[clamp(Math.ceil(Math.log2((f * 2.3 * 1024) / sr)), 0, 10)];
  // 8. Adds a wave to the sound o: wave k, frequency f, volume e(time). p(time) can bend the pitch.
  function osc(o, k, f, e, { ph = rnd(), p = null, a = 1, from = 0 } = {}) {
    // 8.1 Get the table and see how big the steps through it are.
    const T = table(k, f);
    const n = o.length;
    let x = ph * TS;
    let st = (f * TS) / sr;
    let g = e(0) * a;
    // 8.2 Work in blocks of 32 samples; volume and pitch are looked up once per block.
    for (let i = from; i < n;) {
      // 8.2.1 The end of the block, and the volume there.
      const z = min(n, i + 32);
      const t = (z - from) / sr;
      const g2 = e(t) * a;
      const d = (g2 - g) / (z - i);
      // 8.2.2 Bend the pitch.
      if (p) st = (f * p(t) * TS) / sr;
      // 8.2.3 Add the samples, sliding from the old volume to the new one.
      for (; i < z; i++) {
        // 8.2.3.1 Read between two values of the table.
        const j = x | 0;
        o[i] += (T[j] + (T[j + 1] - T[j]) * (x - j)) * g;
        // 8.2.3.2 Move on, and go around at the end of the table.
        g += d;
        x += st;
        if (x >= TS) x -= TS;
      }
      g = g2;
    }
  }
  // 9. Filters a sound: "lp" keeps the low part, "hp" the high part, "bp" a band in between. c is the
  // frequency (a number, or a function of time).
  function filt(o, ty, c, q = 0.7) {
    let a = 0;
    let b = 0;
    const n = o.length;
    // 9.1 Again in blocks of 32 samples.
    for (let i = 0; i < n;) {
      const z = min(n, i + 32);
      // 9.1.1 The numbers of the filter for this frequency.
      const g = Math.tan(PI * min(0.45, (typeof c === 'number' ? c : c(i / sr)) / sr));
      const k = 1 / q;
      const a1 = 1 / (1 + g * (g + k));
      const a2 = g * a1;
      const a3 = g * a2;
      // 9.1.2 Send every sample through it.
      for (; i < z; i++) {
        const v = o[i] - b;
        const x = a1 * a + a2 * v;
        const y = b + a2 * a + a3 * v;
        a = 2 * x - a;
        b = 2 * y - b;
        // 9.1.2.1 Choose which part we keep.
        o[i] = ty === 'lp' ? y : ty === 'hp' ? o[i] - k * x - y : x * k;
      }
    }
    return o;
  }
  // 10. Adds noise with volume e(time).
  const noise = (o, e) => {
    for (let i = 0, n = o.length; i < n; i++) {
      o[i] += (rnd() * 2 - 1) * e(i / sr);
    }
    return o;
  };
  // 11. Distorts a sound: loud parts are pressed flat. That makes it fat.
  const drive = (o, g, v = 1) => {
    // 11.1 Correct the loudness, then bend every sample.
    const w = v / Math.tanh(max(0.4, g) * 0.8);
    for (let i = 0; i < o.length; i++) {
      o[i] = Math.tanh(o[i] * g) * w;
    }
    return o;
  };
  // 12. Changes the volume of a sound over time.
  const gain = (o, e) => {
    for (let i = 0, n = o.length; i < n; i++) {
      o[i] *= e(i / sr);
    }
    return o;
  };
  // 13. An empty sound of s seconds.
  const N = (s) => new F32(Math.ceil(s * sr));
  // 14. Volume of something that is hit or plucked: up at once, then dying out.
  const pluck =
    (d, at = 0.002) =>
    (t) =>
      (t < at ? t / at : 1) * exp((-max(0, t - at) * 4.6) / d);
  // 15. Volume of something that is held for d seconds and then let go.
  const held =
    (d, a = 0.01, r = 0.09, s = 0.75) =>
    (t) =>
      (t < a ? t / a : s + (1 - s) * exp(-(t - a) * 5)) * (t > d ? exp((-(t - d) * 4.6) / r) : 1);
  // 16. A light vibrato that only starts after a moment.
  const vib = (d, amt = 0.007, sp = 5.6) =>
    d < 0.24 ? null : (t) => 1 + amt * clamp((t - 0.14) * 5, 0, 1) * Math.sin(TAU * sp * t);
  // 17. Puts a left and a right side together, with how it should be mixed.
  const out = (l, r, x = {}) => ({ l, r: r || l, ...x });
  // 18. A wide sound: n copies of a wave, a little out of tune, spread from left to right.
  function wide(f, len, e, { n = 5, det = 13, w = 1, p = null, k = 'saw' } = {}) {
    // 18.1 Two empty sides.
    const l = N(len);
    const r = N(len);
    // 18.2 Go through the copies.
    for (let i = 0; i < n; i++) {
      // 18.2.1 How far left or right, and how much out of tune.
      const u = n > 1 ? (i / (n - 1)) * 2 - 1 : 0;
      const m = N(len);
      const fr = f * 2 ** ((u * abs(u) ** 0.4 * det) / 1200);
      const g = (i === n >> 1 ? 1 : 0.72) / Math.sqrt(n);
      // 18.2.2 Make the copy.
      osc(m, k, fr, () => g, { p });
      // 18.2.3 Add it to both sides.
      const a = ((u * w + 1) * PI) / 4;
      const gl = Math.cos(a) * 1.3;
      const gr = Math.sin(a) * 1.3;
      for (let j = 0; j < m.length; j++) {
        l[j] += m[j] * gl;
        r[j] += m[j] * gr;
      }
    }
    // 18.3 Give the whole thing its volume.
    gain(l, e);
    gain(r, e);
    return [l, r];
  }
  // 19. Does the same thing to both sides.
  const both = ([l, r], f) => {
    f(l);
    f(r);
    return [l, r];
  };
  // 20. A plucked string: nine overtones, where the high ones die out faster.
  function string(f, len, d, bright, at = 0.0015) {
    const o = N(len);
    // 20.1 Go through the overtones.
    for (let h = 1; h <= 9; h++) {
      // 20.1.1 In a real string they are a tiny bit too high.
      const fh = f * h * Math.sqrt(1 + 0.0004 * h * h);
      // 20.1.2 Stop at what can still be heard.
      if (fh > sr * 0.42) break;
      // 20.1.3 Add this one.
      osc(o, 'sin', fh, pluck(d / (1 + 0.32 * (h - 1)), at), {
        a: bright ** (h - 1) / (1 + 0.22 * h),
        ph: 0,
      });
    }
    return o;
  }
  // 21. The sound of metal: six waves that don't fit together, plus noise. For hi-hats and cymbals.
  const metal = (d, hp, v, n = 0.55) => {
    const o = N(d * 1.25);
    // 21.1 The six waves.
    for (const f of [2053, 3063, 3694, 4577, 5402, 8003]) {
      osc(o, 'sqr', f, pluck(d, 0.0008), { a: 0.13 });
    }
    // 21.2 The noise.
    noise(o, (t) => n * pluck(d, 0.0008)(t));
    // 21.3 Only keep the high part.
    filt(o, 'hp', hp, 0.8);
    filt(o, 'hp', hp * 0.8, 0.7);
    return gain(o, () => v);
  };
  // 22. The drums. Y is the kind of drum set: "big", "live" or "soft".
  const D = {
    // Kick: a wave that falls fast from high to low, with a click at the start.
    kick(Y) {
      // 1. Set it up for this kind of drum set.
      const big = Y === 'big';
      const soft = Y === 'soft';
      const o = N(big ? 0.42 : soft ? 0.3 : 0.3);
      const f0 = big ? 47 : soft ? 50 : 54;
      const sw = big ? 230 : soft ? 90 : 190;
      let ph = 0;
      // 2. Let the pitch fall while it dies out.
      for (let i = 0; i < o.length; i++) {
        const t = i / sr;
        ph += (f0 + sw * exp(-t / 0.011) + (big ? 85 : 45) * exp(-t / 0.045)) / sr;
        o[i] =
          Math.sin(TAU * ph) *
          (t < 0.0012 ? t / 0.0012 : 1) *
          exp(-max(0, t - (big ? 0.09 : 0.03)) * (big ? 13 : 17));
      }
      // 3. The click.
      noise(o, (t) => (soft ? 0.08 : 0.34) * exp(-t / 0.0022));
      // 4. Make it fatter and take off the sharp edge.
      if (!soft) drive(o, big ? 2.1 : 1.7, 0.86);
      filt(o, 'lp', soft ? 3200 : 9000);
      return out(o, 0, { g: soft ? 0.72 : big ? 0.76 : 0.88 });
    },
    // Snare: noise for the wires, two waves for the drum itself.
    snare(Y) {
      const soft = Y === 'soft';
      const o = N(0.34);
      const b = N(0.34);
      // 1. The noise.
      noise(o, (t) => (soft ? 0.5 : 0.85) * (exp(-t / (soft ? 0.035 : 0.055)) + 0.12 * exp(-t / 0.13)));
      filt(o, 'hp', soft ? 1500 : 1050, 0.8);
      filt(o, 'lp', 9800);
      // 2. The drum.
      osc(b, 'sin', soft ? 205 : 188, pluck(0.15, 0.0008), {
        a: 0.75,
        ph: 0,
        p: (t) => 1 + 0.55 * exp(-t / 0.011),
      });
      osc(b, 'tri', 333, pluck(0.09, 0.0008), { a: 0.34, ph: 0 });
      // 3. Put them together.
      for (let i = 0; i < o.length; i++) {
        o[i] = o[i] * 0.62 + b[i];
      }
      if (!soft) drive(o, 1.7, 0.8);
      return out(o, 0, { g: soft ? 0.42 : 0.62, rv: 0.16 });
    },
    // A snare in a big room that stops all at once, as in the eighties.
    gate() {
      const o = N(0.5);
      // 1. Noise that stays, then stops.
      noise(o, (t) => 0.9 * (t < 0.17 ? 0.85 + 0.15 * exp(-t / 0.02) : exp(-(t - 0.17) / 0.03)));
      filt(o, 'hp', 650);
      filt(o, 'lp', 7200);
      // 2. The drum under it.
      const b = N(0.5);
      osc(b, 'sin', 172, pluck(0.24, 0.0008), { a: 0.9, ph: 0, p: (t) => 1 + 0.6 * exp(-t / 0.014) });
      // 3. Put them together.
      for (let i = 0; i < o.length; i++) {
        o[i] = o[i] * 0.6 + b[i];
      }
      drive(o, 1.9, 0.8);
      return out(o, 0, { g: 0.66, rv: 0.34 });
    },
    // Hand clap: three quick bursts of noise and a tail.
    clap() {
      // 1. One side; left and right are made apart, so that it sounds wide.
      const m = () => {
        // 1.1 Room for it.
        const o = N(0.4);
        // 1.2 The three bursts and the tail.
        noise(o, (t) => {
          let v = 0;
          for (const q of [0, 0.0095, 0.021]) {
            if (t >= q) v += exp(-(t - q) / 0.0045);
          }
          return 0.8 * (v + (t > 0.029 ? 0.75 * exp(-(t - 0.029) / 0.062) : 0));
        });
        // 1.3 Make it sound like hands.
        filt(o, 'bp', 1350, 0.75);
        filt(o, 'hp', 620);
        return drive(o, 2.4, 0.75);
      };
      return out(m(), m(), { g: 0.6, rv: 0.2 });
    },
    // Closed hi-hat.
    hat(Y) {
      return out(metal(Y === 'soft' ? 0.045 : 0.05, 7600, 1), 0, { g: 0.3, pan: 0.28 });
    },
    // Open hi-hat.
    ohat() {
      return out(metal(0.26, 7000, 1), metal(0.26, 7100, 1), { g: 0.27 });
    },
    // Ride cymbal.
    ride() {
      return out(metal(0.5, 5200, 1, 0.2), metal(0.5, 5300, 1, 0.2), { g: 0.13 });
    },
    // Shaker.
    shk() {
      // 1. A short breath of noise, high up.
      const o = N(0.09);
      noise(o, (t) => (t < 0.014 ? t / 0.014 : exp(-(t - 0.014) / 0.02)));
      filt(o, 'bp', 6300, 0.9);
      return out(o, 0, { g: 0.3, pan: -0.42 });
    },
    // Rim: a dry tick on the edge of the snare.
    rim() {
      // 1. Two short waves and a bit of noise.
      const o = N(0.09);
      osc(o, 'tri', 1720, pluck(0.05, 0.0004), { a: 0.8, ph: 0 });
      osc(o, 'sin', 820, pluck(0.035, 0.0004), { a: 0.5, ph: 0 });
      noise(o, (t) => 0.35 * exp(-t / 0.004));
      filt(o, 'hp', 500);
      return out(o, 0, { g: 0.42, pan: 0.12, rv: 0.16 });
    },
    // Cowbell.
    cow() {
      // 1. Two square waves through a filter.
      const o = N(0.3);
      osc(o, 'sqr', 562, pluck(0.2, 0.0008), { a: 0.4 });
      osc(o, 'sqr', 845, pluck(0.16, 0.0008), { a: 0.35 });
      filt(o, 'bp', 1300, 0.8);
      return out(o, 0, { g: 0.24, pan: 0.35, rv: 0.08 });
    },
    // High conga.
    cgh() {
      // 1. A wave that falls a little, and the slap of the hand.
      const o = N(0.26);
      osc(o, 'sin', 335, pluck(0.17, 0.001), { ph: 0, p: (t) => 1 + 0.12 * exp(-t / 0.02) });
      noise(o, (t) => 0.22 * exp(-t / 0.004));
      return out(o, 0, { g: 0.42, pan: 0.36, rv: 0.12 });
    },
    // Low conga.
    cgl() {
      // 1. The same, but lower.
      const o = N(0.36);
      osc(o, 'sin', 214, pluck(0.26, 0.001), { ph: 0, p: (t) => 1 + 0.14 * exp(-t / 0.025) });
      noise(o, (t) => 0.18 * exp(-t / 0.005));
      return out(o, 0, { g: 0.48, pan: 0.2, rv: 0.12 });
    },
    // Tom. f is how high it is; high ones are more to the left.
    tom(Y, f) {
      // 1. A wave that falls, a tick, and a bit of dirt.
      const o = N(0.5);
      osc(o, 'sin', f * 0.62, pluck(0.42, 0.001), { ph: 0, p: (t) => 1 + 0.75 * exp(-t / 0.05) });
      noise(o, (t) => 0.25 * exp(-t / 0.007));
      drive(o, 1.6, 0.9);
      return out(o, 0, { g: 0.6, pan: clamp((f - 190) / 110, -0.7, 0.7), rv: 0.16 });
    },
    // Crash cymbal.
    crash() {
      // 1. One side: six waves out of tune and a lot of noise.
      const m = () => {
        // 1.1 The six waves.
        const o = N(2.3);
        for (const f of [2411, 3203, 4120, 5333, 6777, 8841]) {
          osc(o, 'sqr', f * (1 + 0.03 * rnd()), (t) => 0.05 * exp(-t / 0.5));
        }
        // 1.2 The noise, and only the high part of it.
        noise(o, (t) => 0.62 * exp(-t / 0.42) + 0.3 * exp(-t / 0.05));
        return filt(o, 'hp', 3600);
      };
      return out(m(), m(), { g: 0.27, rv: 0.1 });
    },
    // Boom: a very deep hit at the start of a big part.
    boom() {
      // 1. Fall from high to very low.
      const o = N(1.5);
      let ph = 0;
      for (let i = 0; i < o.length; i++) {
        const t = i / sr;
        ph += (33 + 95 * exp(-t / 0.13)) / sr;
        o[i] = Math.sin(TAU * ph) * exp(-t / 0.42);
      }
      // 2. Make it fatter.
      drive(o, 1.6, 0.9);
      return out(o, 0, { g: 0.36 });
    },
  };
  // 23. A sound that rises for d seconds: something is about to happen.
  function rise(d) {
    // 23.1 One side: noise through a filter that opens, and a wave that goes up.
    const m = (s) => {
      // 23.1.1 Room for it, and the noise that gets louder.
      const o = N(d + 0.03);
      noise(o, (t) => 0.8 * (t / d) ** 2.2 * (t > d ? 0 : 1));
      filt(o, 'bp', (t) => 380 * (9500 / 380) ** (t / d), 1.1);
      // 23.1.2 The wave that goes up.
      osc(o, 'saw', s, (t) => (t > d ? 0 : 0.13 * (t / d) ** 2), { p: (t) => 2 ** (2 * min(1, t / d)) });
      return filt(o, 'hp', 300);
    };
    return out(m(110), m(110.9), { g: 0.34, rv: 0.25 });
  }
  // 24. The basses. Each one makes a note of frequency f that is d seconds long.
  const BASS = {
    // Sub: round and deep.
    sub(f, d) {
      // 1. The deep wave, with two soft overtones at the start.
      const o = N(d + 0.12);
      osc(o, 'sin', f, held(d, 0.005, 0.09, 0.85), { ph: 0 });
      osc(o, 'tri', f * 2, pluck(0.22, 0.003), { a: 0.3, ph: 0 });
      osc(o, 'sin', f * 3, pluck(0.1, 0.002), { a: 0.12, ph: 0 });
      return drive(o, 1.35, 0.72);
    },
    // Acid: a filter that closes like a "wow".
    acid(f, d) {
      // 1. The wave and the filter.
      const o = N(d + 0.08);
      osc(o, 'saw', f, held(d, 0.002, 0.05, 0.8), { a: 1 });
      filt(o, 'lp', (t) => 210 + 2500 * exp(-t / 0.085), 4.2);
      // 2. Make it dirty, and put a clean low note under it.
      drive(o, 2.3, 0.62);
      osc(o, 'sin', f, held(d, 0.003, 0.06, 0.85), { a: 0.46, ph: 0 });
      return o;
    },
    // Saw: two sharp waves a little out of tune.
    saw(f, d) {
      // 1. The two waves.
      const o = N(d + 0.1);
      osc(o, 'saw', f * 1.003, held(d, 0.003, 0.07, 0.8), { a: 0.6 });
      osc(o, 'saw', f * 0.997, held(d, 0.003, 0.07, 0.8), { a: 0.6 });
      // 2. The filter closes after the start.
      filt(o, 'lp', (t) => 420 + 2100 * exp(-t / 0.11), 1.3);
      drive(o, 1.6, 0.62);
      osc(o, 'sin', f, held(d, 0.003, 0.07, 0.85), { a: 0.45, ph: 0 });
      return o;
    },
    // Bass guitar.
    gtr(f, d) {
      // 1. A string that is stopped at the end, with the tick of the pick.
      const o = string(f, d + 0.12, 1.5, 0.72);
      gain(o, (t) => (t > d ? exp(-(t - d) / 0.018) : 1));
      noise(o, (t) => 0.05 * exp(-t / 0.006));
      // 2. A bit of a sharp wave, for more body.
      osc(o, 'saw', f, held(d, 0.002, 0.05, 0.5), { a: 0.22 });
      filt(o, 'lp', (t) => 900 + 1700 * exp(-t / 0.09), 0.9);
      return drive(o, 1.8, 0.75);
    },
    // Slap bass: a bass guitar that is hit.
    slap(f, d) {
      // 1. A string plus a square wave.
      const o = string(f, d + 0.1, 1.1, 0.86);
      osc(o, 'sqr', f, held(d, 0.001, 0.04, 0.5), { a: 0.3 });
      gain(o, (t) => (t > d ? exp(-(t - d) / 0.012) : 1));
      // 2. The filter that makes the slap.
      filt(o, 'lp', (t) => 650 + 4600 * exp(-t / 0.05), 2.2);
      drive(o, 2, 0.7);
      osc(o, 'sin', f, held(d, 0.002, 0.05, 0.8), { a: 0.32, ph: 0 });
      return o;
    },
    // Reese: four waves that slowly move against each other.
    reese(f, d) {
      // 1. The four waves.
      const o = N(d + 0.14);
      for (const q of [-19, -6, 7, 20]) {
        osc(o, 'saw', f * 2 ** (q / 1200), held(d, 0.008, 0.11, 0.95), { a: 0.42 });
      }
      // 2. A filter that waves up and down.
      filt(o, 'lp', (t) => 430 + 260 * Math.sin(TAU * 0.55 * t) + 900 * exp(-t / 0.09), 1.8);
      drive(o, 2, 0.62);
      osc(o, 'sin', f, held(d, 0.006, 0.1, 0.95), { a: 0.42, ph: 0 });
      return o;
    },
    // The bass of an old game computer.
    chip(f, d) {
      // 1. A triangle with a bit of pulse.
      const o = N(d + 0.05);
      osc(o, 'tri', f, held(d, 0.001, 0.02, 1), { a: 1.1 });
      osc(o, 'pul', f, held(d, 0.001, 0.02, 0.8), { a: 0.18 });
      return drive(o, 1.2, 0.75);
    },
  };
  // 25. The chord instruments. They give back: left, right, how much room, how much echo, how loud.
  const CHO = {
    // Electric piano.
    ep(f, d) {
      // 1. How long it rings, and one side of it.
      const L = max(0.7, d + 0.5);
      const mk = (pan) => {
        // 1.1 Room for it, and the volume.
        const o = N(L);
        // 1.2 Volume, and the three waves that shape each other.
        const e = pluck(max(1.3, d * 2), 0.002);
        let a = 0;
        let b = 0;
        let c = 0;
        // 1.3 Calculate every sample.
        for (let i = 0; i < o.length; i++) {
          // 1.3.1 The time, and how far the note was let go.
          const t = i / sr;
          const rl = t > d ? exp(-(t - d) * 5) : 1;
          // 1.3.2 Move the waves on.
          a += f / sr;
          b += (f * 1.0007) / sr;
          c += (f * 14) / sr;
          // 1.3.3 Now and then look up the volume; it sways between left and right.
          if (!(i & 15)) o.q = e(t) * rl * (1 + 0.22 * pan * Math.sin(TAU * 4.7 * t));
          // 1.3.4 One wave bends the other: that gives the bell-like sound.
          o[i] =
            o.q *
            (Math.sin(TAU * a + (1.35 * exp(-t / 0.32) + 0.12) * Math.sin(TAU * b)) +
              0.16 * exp(-t / 0.06) * Math.sin(TAU * c));
        }
        return o;
      };
      return [mk(1), mk(-1), 0.24, 0.1, 0.3];
    },
    // Piano.
    piano(f, d) {
      // 1. One side: a string with the knock of the hammer.
      const L = max(0.5, d + 0.35);
      const mk = (q) => {
        const o = string(f * q, L, 2.4 * (261 / f) ** 0.4, 0.66);
        noise(o, (t) => 0.05 * exp(-t / 0.004));
        return gain(
          filt(o, 'lp', (t) => 1700 + 5200 * exp(-t / 0.2), 0.6),
          (t) => (t > d ? exp(-(t - d) * 9) : 1),
        );
      };
      return [mk(1.0006), mk(0.9994), 0.2, 0.03, 0.4];
    },
    // Clavinet: a short, snappy string.
    clav(f, d) {
      // 1. String, wave, filter, a bit of dirt.
      const o = string(f, 0.32, 0.42, 0.9, 0.0005);
      osc(o, 'pul', f, pluck(0.12, 0.001), { a: 0.4 });
      filt(o, 'bp', (t) => 900 + 2600 * exp(-t / 0.05), 1.1);
      drive(o, 1.6, 0.7);
      return [o, o, 0.08, 0.08, 0.44];
    },
    // Organ.
    organ(f, d) {
      // 1. One side: the organ wave with a light vibrato and a click.
      const L = d + 0.1;
      const mk = (s) => {
        // 1.1 The wave and the click.
        const o = N(L);
        osc(o, 'org', f, held(d, 0.004, 0.04, 1), { p: (t) => 1 + 0.0035 * Math.sin(TAU * 6.4 * t + s) });
        noise(o, (t) => 0.12 * exp(-t / 0.003));
        return o;
      };
      return [mk(0), mk(PI), 0.2, 0.04, 0.24];
    },
    // Electric guitar: a note, its fifth and its octave through a loud amplifier.
    gtr(f, d) {
      // 1. One side: the three strings.
      const mk = (q) => {
        const o = N(d + 0.08);
        for (const k of [0.5, 0.7492, 1]) {
          osc(o, 'saw', f * k * q, held(d, 0.003, 0.05, 0.9), { a: 0.5 });
        }
        // 1.1 The amplifier and its speaker.
        filt(o, 'hp', 110);
        drive(o, 5.2, 0.55);
        filt(o, 'lp', 3900, 0.8);
        return filt(o, 'lp', 5200, 0.6);
      };
      return [mk(1.0025), mk(0.9975), 0.1, 0, 0.32];
    },
    // Short stab of a synthesizer.
    sq(f, d) {
      // 1. A wide wave with a filter that closes fast.
      const [l, r] = both(wide(f, min(d, 0.17) + 0.14, pluck(0.24, 0.002), { n: 5, det: 16 }), (o) =>
        filt(o, 'lp', (t) => 900 + 5200 * exp(-t / 0.07), 1.2),
      );
      return [l, r, 0.24, 0.16, 0.27];
    },
    // Pad: long and soft.
    pad(f, d) {
      // 1. A wide wave with a slow filter.
      const [l, r] = both(wide(f, d + 0.5, held(d, min(0.22, d * 0.4), 0.45, 0.95), { n: 5, det: 15 }), (o) =>
        filt(o, 'lp', (t) => 1100 + 900 * Math.sin(PI * min(1, t / max(0.1, d))), 0.7),
      );
      return [l, r, 0.42, 0, 0.17];
    },
    // Strings.
    str2(f, d) {
      // 1. A wide wave with a bit of vibrato; the lows are left to the bass.
      const [l, r] = both(
        wide(f, d + 0.35, held(d, min(0.09, d * 0.4), 0.3, 0.95), {
          n: 5,
          det: 11,
          p: (t) => 1 + 0.0022 * Math.sin(TAU * 5.1 * t),
        }),
        (o) => {
          filt(o, 'lp', 3300, 0.6);
          filt(o, 'hp', 240);
        },
      );
      return [l, r, 0.42, 0, 0.17];
    },
  };
  // 26. The lead instruments, for the melody.
  const LEAD = {
    // Saw: big and wide.
    saw(f, d) {
      // 1. A wide wave of seven copies.
      const p = vib(d);
      const [l, r] = both(wide(f, d + 0.22, held(d * 0.94, 0.006, 0.13, 0.85), { n: 7, det: 17, p }), (o) =>
        filt(o, 'lp', (t) => 2600 + 5200 * exp(-t / 0.16), 0.9),
      );
      // 2. With a square wave one octave lower in the middle.
      const lo = N(d + 0.22);
      osc(lo, 'sqr', f / 2, held(d * 0.94, 0.006, 0.1, 0.8), { a: 0.2, p });
      for (let i = 0; i < lo.length; i++) {
        l[i] += lo[i];
        r[i] += lo[i];
      }
      return [l, r, 0.26, 0.22, 0.42];
    },
    // Brass: the pitch comes from below and the filter opens after the start.
    brass(f, d) {
      // 1. The pitch.
      const p = (t) => (1 - 0.05 * exp(-t / 0.018)) * (vib(d, 0.006, 5.2)?.(t) ?? 1);
      // 2. The waves, the filter and a bit of dirt.
      const [l, r] = both(wide(f, d + 0.13, held(d * 0.9, 0.016, 0.075, 0.8), { n: 4, det: 9, p }), (o) => {
        filt(
          o,
          'lp',
          (t) => 700 + 4300 * (t < 0.045 ? t / 0.045 : 0.45 + 0.55 * exp(-(t - 0.045) / 0.13)),
          1,
        );
        drive(o, 1.5, 0.8);
      });
      return [l, r, 0.24, 0.08, 0.52];
    },
    // Flute.
    flute(f, d) {
      // 1. Volume and vibrato.
      const o = N(d + 0.14);
      const p = vib(d, 0.008, 5.1);
      const e = held(d * 0.95, 0.035, 0.1, 0.92);
      // 2. Three pure waves.
      osc(o, 'sin', f, e, { p, ph: 0 });
      osc(o, 'sin', f * 2, e, { a: 0.2, p, ph: 0 });
      osc(o, 'sin', f * 3, e, { a: 0.07, p, ph: 0 });
      // 3. The breath.
      const n = N(d + 0.14);
      noise(n, (t) => 0.22 * exp(-t / 0.03) + 0.035 * e(t));
      filt(n, 'bp', min(9000, f * 2), 1.4);
      // 4. Put them together.
      for (let i = 0; i < o.length; i++) {
        o[i] += n[i];
      }
      return [o, o, 0.36, 0.18, 0.42];
    },
    // Bell: overtones that don't fit, each with its own length.
    bell(f, d) {
      // 1. Add the overtones one by one.
      const L = max(1.1, d + 0.6);
      const o = N(L);
      for (const [k, a, t] of [
        [1, 1, 1.5], [2.003, 0.45, 1], [3.01, 0.26, 0.6], [5.42, 0.2, 0.28], [8.9, 0.1, 0.12],
      ]) {
        if (f * k < sr * 0.42) osc(o, 'sin', f * k, pluck(t, 0.0015), { a, ph: 0 });
      }
      // 2. Let it sway between left and right.
      const r = o.slice();
      gain(o, (t) => 1 + 0.18 * Math.sin(TAU * 3.3 * t));
      gain(r, (t) => 1 - 0.18 * Math.sin(TAU * 3.3 * t));
      return [o, r, 0.36, 0.24, 0.3];
    },
    // Marimba.
    marim(f) {
      // 1. Three waves and the knock of the mallet.
      const o = N(0.65);
      osc(o, 'sin', f, pluck(0.6, 0.001), { ph: 0 });
      osc(o, 'sin', f * 3.93, pluck(0.14, 0.0008), { a: 0.42, ph: 0 });
      osc(o, 'sin', f * 9.2, pluck(0.04, 0.0006), { a: 0.2, ph: 0 });
      noise(o, (t) => 0.12 * exp(-t / 0.003));
      return [o, o, 0.26, 0.14, 0.52];
    },
    // Clarinet.
    clar(f, d) {
      // 1. A square wave (hollow, like the real thing) with a bit of saw.
      const o = N(d + 0.1);
      const p = vib(d, 0.005, 5);
      osc(o, 'sqr', f, held(d * 0.92, 0.018, 0.07, 0.88), { a: 0.75, p });
      osc(o, 'saw', f, held(d * 0.92, 0.03, 0.07, 0.88), { a: 0.1, p });
      // 2. The filter opens after the start.
      filt(o, 'lp', (t) => f * (2.4 + 2.4 * min(1, t / 0.05)), 0.8);
      return [o, o, 0.26, 0.12, 0.42];
    },
    // Lead guitar.
    gtr(f, d) {
      // 1. One side: two waves through a loud amplifier.
      const p = vib(d, 0.009, 5.4);
      const mk = (q) => {
        // 1.1 The two waves.
        const o = N(d + 0.16);
        osc(o, 'saw', f * q, held(d * 0.97, 0.003, 0.1, 0.95), { a: 0.9, p });
        osc(o, 'sqr', f * q * 1.002, held(d * 0.97, 0.003, 0.1, 0.95), { a: 0.4, p });
        filt(o, 'hp', 180);
        // 1.2 Through the amplifier.
        drive(o, 4.6, 0.55);
        filt(o, 'lp', 4300, 1.1);
        return o;
      };
      return [mk(1.0018), mk(0.9982), 0.2, 0.26, 0.4];
    },
    // Old game computer.
    chip(f, d) {
      // 1. The note, with a tick an octave higher.
      const o = N(d * 0.85 + 0.05);
      const p = vib(d, 0.008, 6.5);
      osc(o, 'pul', f, held(d * 0.82, 0.001, 0.025, 0.8), { a: 1, p });
      osc(o, 'sqr', f * 2, pluck(0.05, 0.001), { a: 0.3 });
      // 2. The right side is a tiny bit out of tune, so that it sounds wide.
      const r = N(d * 0.85 + 0.05);
      osc(r, 'pul', f * 1.004, held(d * 0.82, 0.001, 0.025, 0.8), { a: 1, p });
      return [o, r, 0.08, 0.2, 0.62];
    },
  };
  // 27. One note of the fast broken chords.
  function arp(f, k) {
    // 27.1 Old game computer: a short pulse.
    if (k === 'chip') {
      const o = N(0.11);
      osc(o, 'pul', f, pluck(0.09, 0.0008));
      return [o, o, 0.05, 0.14, 0.24];
    }
    // 27.2 Others: a wide wave with a filter that closes fast.
    const [l, r] = both(wide(f, 0.34, pluck(0.24, 0.0015), { n: 3, det: 12 }), (o) =>
      filt(o, 'lp', (t) => 650 + 4600 * exp(-t / 0.055), 2),
    );
    return [l, r, 0.24, 0.3, 0.26];
  }
  // 28. A voice that sings one sound. v is the vowel; it starts at f and slides to `to`; c is how it
  // starts (0 = s, 1 = b).
  function sing(f, d, v, to, c) {
    // 28.1 The two tones that make a vowel sound like that vowel.
    const Z = {
      i: [430, 2300],
      u: [520, 1150],
      o: [620, 980],
      a: [880, 1450],
      m: [330, 820],
      w: [480, 1000],
    }[v];
    const n = N(d + 0.2);
    const w = v === 'w';
    // 28.2 The pitch: a slide, with some vibrato.
    const p = (t) => {
      const vb = 1 + 0.018 * clamp(t / min(0.35, d), 0, 1) * Math.sin(TAU * 5.8 * t);
      return (
        vb *
        (w
          ? t < d * 0.32
            ? (to / f) ** (t / (d * 0.32))
            : t < d * 0.7
              ? to / f
              : (to / f) * 2 ** ((-4 / 12) * clamp((t - d * 0.7) / (d * 0.3), 0, 1))
          : 0.93 + 0.07 * min(1, t / 0.05))
      );
    };
    // 28.3 The voice itself: a sharp wave with a soft one under it.
    const e = held(d, 0.02, 0.08, 0.8);
    osc(n, 'saw', f, () => 1, { p });
    const a = n.slice();
    const b = n.slice();
    const lo = N(d + 0.2);
    osc(lo, 'tri', f, () => 0.55, { p });
    // 28.4 Two filters shape the vowel.
    filt(a, 'bp', w ? (t) => 850 * (520 / 850) ** clamp(t / (d * 0.4), 0, 1) : Z[0], 3.2);
    filt(b, 'bp', w ? (t) => 1500 * (950 / 1500) ** clamp(t / (d * 0.4), 0, 1) : Z[1], 7);
    // 28.5 Put them together.
    for (let i = 0; i < n.length; i++) {
      n[i] = (a[i] + b[i] * 0.9 + lo[i]) * e(i / sr);
    }
    // 28.6 The consonant at the start: a hiss or a pop.
    if (c === 0 || c === 1) {
      const h = N(0.12);
      noise(h, (t) => (c ? 0.5 : 0.3) * exp(-t / (c ? 0.007 : 0.02)));
      filt(h, c ? 'lp' : 'hp', c ? 500 : 5200);
      for (let i = 0; i < h.length && i < n.length; i++) {
        n[i] += h[i];
      }
    }
    return [n, n, 0.3, 0.14, v === 'm' ? 0.85 : 1.2];
  }
  // 29. Makes a whole song (or, with q.loop, a loop for the lessons) and gives it to part() in pieces of
  // one bar. stop() tells if it is no longer needed; nap() lets other work go first.
  async function render(q, part, stop, nap) {
    // 29.1 The same song has to sound the same every time.
    sd = 7;
    // 29.2 u = length of a step, W = steps to make for a loop (twice, so that echoes of the end are in the
    // start), TOT = all samples.
    const u = q.spb / 4;
    const S = q.ev.length;
    const loop = !!q.loop;
    const W = loop ? q.steps * 2 : 0;
    const total = loop ? W * u : S * u + (q.tail ?? 2.2);
    const TOT = Math.ceil(total * sr);
    // 29.3 A piece is one bar (CH); after it there is room for sounds that ring on (TL).
    const TL = Math.ceil(5.2 * sr);
    const CH = Math.ceil(16 * u * sr);
    const LAT = 64;
    // 29.4 The tracks: drums (dl, dr), melody and chords (ml, mr), bass (bs), what goes to the room (rl,
    // rr) and to the echo (el).
    const A = () => new F32(CH + TL);
    const dl = A();
    const dr = A();
    const ml = A();
    const mr = A();
    const bs = A();
    const rl = A();
    const rr = A();
    const el = A();
    // 29.5 How far the music goes down for the kick, per sample.
    const duck = new F32(CH + TL).fill(1);
    // 29.6 Notes that were made before, so that the same note is only calculated once.
    const note = new Map();
    // 29.7 mix() puts a sound in the tracks, at a place between left (-1) and right (1).
    const mix = (o, at, v, pan, L, R, sl, srr, dly) => {
      // 29.7.1 How loud on each side.
      const p = ((pan + 1) * PI) / 4;
      const gl = v * Math.cos(p) * 1.4142;
      const gr = v * Math.sin(p) * 1.4142;
      // 29.7.2 As much of the sound as fits.
      const a = o.l;
      const b = o.r;
      const n = min(a.length, L.length - at);
      // 29.7.3 Add it.
      for (let i = 0, j = at; i < n; i++, j++) {
        L[j] += a[i] * gl;
        R[j] += b[i] * gr;
      }
      // 29.7.4 Send some of it to the room.
      if (sl) {
        for (let i = 0, j = at; i < n; i++, j++) {
          rl[j] += a[i] * gl * sl;
          rr[j] += b[i] * gr * sl;
        }
      }
      // 29.7.5 And some to the echo.
      if (dly) {
        for (let i = 0, j = at; i < n; i++, j++) {
          el[j] += (a[i] + b[i]) * 0.5 * v * dly;
        }
      }
    };
    // 29.8 get() gives a note that was made before, or makes it.
    const get = (k, f) => {
      let o = note.get(k);
      if (!o) {
        o = f();
        note.set(k, o);
      }
      return o;
    };
    const Y = q.set || 'live';
    const R3 = (x) => Math.round(x * 1000) / 1000;
    // 29.9 play() plays one thing from the list at sample `at`.
    function play(a, at) {
      // 29.9.1 What is it?
      const f = a[0];
      // 29.9.2 Bass: straight into its own track.
      if (f === 'bass') {
        // 29.9.2.1 Get the note.
        const d = R3(a[2] * u);
        const o = get(f + a[1] + a[3] + d, () => ({ l: BASS[a[3]](hz(a[1]), d) }));
        // 29.9.2.2 Add it.
        const x = o.l;
        const n = min(x.length, bs.length - at);
        const v = 0.43 * (a[4] ?? 1);
        for (let i = 0; i < n; i++) {
          bs[at + i] += x[i] * v;
        }
        return;
      }
      // 29.9.3 Chords, leads, broken chords and voices.
      if (f === 'chord' || f === 'lead' || f === 'arp' || f === 'sing') {
        // 29.9.3.1 Which notes, which instrument, how loud, how long?
        const ms = f === 'chord' ? (a[3] === 'gtr' ? [a[1][0]] : a[1]) : [a[1]];
        const K = f === 'arp' ? a[2] : a[3];
        const v = (f === 'arp' ? a[3] : f === 'sing' ? 1 : a[4]) ?? 1;
        const d = R3(f === 'arp' ? 0.1 : f === 'sing' ? a[2] : a[2] * u);
        // 29.9.3.2 Get each note and mix it in; the notes of a chord are spread out.
        ms.forEach((m, i) => {
          const o = get(f + m + K + d, () => {
            const [l, r, rv, dd, g] =
              f === 'sing'
                ? sing(hz(m), d, K[0], hz(K[1] || m), K[2])
                : f === 'arp'
                  ? arp(hz(m), K)
                  : (f === 'chord' ? CHO : LEAD)[K](hz(m), d);
            return { l, r, rv, dd, g };
          });
          mix(
            o,
            at,
            v * o.g * (f === 'chord' ? 0.62 : f === 'sing' ? 0.5 : 0.6),
            f === 'chord' && ms.length > 1
              ? (i / (ms.length - 1) - 0.5) * 0.5
              : f === 'arp'
                ? ((m % 3) - 1) * 0.5
                : 0,
            ml,
            mr,
            o.rv,
            o.dd,
          );
        });
        return;
      }
      // 29.9.4 A rising sound.
      if (f === 'rise') {
        mix(
          get('rise' + a[1], () => rise(a[1] * u)),
          at,
          1,
          0,
          dl,
          dr,
          0.2,
          0,
        );
        return;
      }
      // 29.9.5 Everything else is a drum.
      const o = get(f + (f === 'tom' ? a[1] : ''), () => D[f](Y, a[1]));
      const v = (f === 'tom' ? a[2] : a[1]) ?? 1;
      mix(o, at, v * o.g, o.pan || 0, dl, dr, o.rv, 0);
      // 29.9.6 Every kick pushes the music down for a moment. That gives electronic music its pump.
      if (f === 'kick' && q.duck) {
        const h = Math.round(0.02 * sr);
        const e = min(duck.length, at + Math.round(min(0.34, q.spb * 0.85) * sr));
        const dp = q.duck * min(1, v);
        // 29.9.6.1 Down at once, then slowly back up; the deepest value counts.
        for (let i = at; i < e; i++) {
          const t = (i - at) / (e - at);
          const g = 1 - dp * (1 - t) ** 1.6 * min(1, (i - at) / (h * 0.15) + 0.2);
          if (g < duck[i]) duck[i] = g;
        }
      }
    }
    // 29.10 The room: eight delays of different lengths that feed each other. PRE is the short moment
    // before the room answers.
    const RL = [1423, 1777, 2137, 2531, 2927, 3313, 3767, 4177].map((n) => ({
      b: new F32(Math.round((n * sr) / 44100)),
      i: 0,
      z: 0,
    }));
    const PRE = new F32(Math.round(0.018 * sr) * 2);
    let pi = 0;
    // 29.11 The echo: three quarters of a beat, from left to right and back.
    const EN = Math.round(q.spb * 0.75 * sr);
    const E1 = new F32(EN);
    const E2 = new F32(EN);
    let ei = 0;
    // 29.12 Values that the filters below remember from one sample to the next.
    let z1 = 0;
    let z2 = 0;
    let hp1 = 0;
    let hp2 = 0;
    let ar1 = 0;
    let ar2 = 0;
    let f1 = [0, 0];
    let f2 = [0, 0];
    let lg = 1;
    // 29.13 How fast each delay of the room dies out.
    const RT = [...RL.map((l) => 10 ** ((-3 * l.b.length) / sr / (q.room || 1.5)))];
    // 29.14 For the brighter sound at the end.
    const AC = 1 - exp((-TAU * 4200) / sr);
    // 29.15 The last bit of the piece before, for the limiter.
    const HL = new F32(LAT);
    const HR = new F32(LAT);
    // 29.16 done = samples ready, s = the next step to play.
    let done = 0;
    let s = 0;
    const outs = [];
    // 29.17 Go through the song, bar by bar.
    for (let c = 0; done < TOT; c++) {
      // 29.17.1 Where this bar starts.
      const c0 = c * CH;
      // 29.17.2 Play all steps of this bar.
      for (;;) {
        // 29.17.2.1 The time of the step; every second step comes a bit late when the style swings.
        const at = s * u + (s % 2 ? q.sw * u : 0);
        const i = Math.round(at * sr) - c0;
        // 29.17.2.2 Stop at the end of the bar or the song.
        if (i >= CH || (loop ? s >= W : s >= S)) break;
        // 29.17.2.3 The notes of the step, and the extra ones.
        const l = q.ev[loop ? s % q.steps : s];
        const x = q.xt?.[loop ? s % q.steps : s];
        if (l) {
          for (const a of l) {
            play(a, max(0, i));
          }
        }
        if (x) {
          for (const a of x) {
            play(a, max(0, i));
          }
        }
        // 29.17.2.4 On to the next step.
        s++;
      }
      // 29.17.3 How long is this piece? Make room for the result.
      const n = min(CH, TOT - done);
      const L = new F32(n);
      const R = new F32(n);
      // 29.17.4 Loudness, and for how many bars the start sounds as if it is behind a door.
      const V = q.v || 1;
      const sw = q.sweep || 0;
      const B = 32;
      // 29.17.5 Mix it all, in blocks of 32 samples.
      for (let i = 0; i < n;) {
        // 29.17.5.1 The numbers for the "door" filter, which opens slowly.
        const z = min(n, i + B);
        let g = 0;
        let on = 0;
        if (sw) {
          const t = (c0 + i) / sr / (16 * u * sw);
          if (t < 1) {
            on = 1;
            g = Math.tan(PI * min(0.45, (500 * 30 ** t) / sr));
          }
        }
        const a1 = 1 / (1 + g * (g + 1.25));
        const a2 = g * a1;
        const a3 = g * a2;
        // 29.17.5.2 Go through the samples.
        for (; i < z; i++) {
          // 29.17.5.2.1 Start with melody and chords.
          let x = ml[i];
          let y = mr[i];
          // 29.17.5.2.2 The echo: read what comes back, make it duller, and feed it to the other side.
          const o1 = E1[ei];
          const o2 = E2[ei];
          z1 += (o1 - z1) * 0.42;
          z2 += (o2 - z2) * 0.42;
          E1[ei] = el[i] + z2 * 0.44;
          E2[ei] = z1 * 0.72;
          if (++ei >= EN) ei = 0;
          // 29.17.5.2.3 Add it to the sound, and a bit of it to the room.
          x += z1 * 0.62;
          y += z2 * 0.62;
          rl[i] += z1 * 0.12;
          rr[i] += z2 * 0.12;
          // 29.17.5.2.4 The room, after its short wait.
          const p1 = PRE[pi];
          const p2 = PRE[pi + 1];
          PRE[pi] = rl[i];
          PRE[pi + 1] = rr[i];
          pi += 2;
          if (pi >= PRE.length) pi = 0;
          // 29.17.5.2.5 Read all eight delays.
          let sum = 0;
          let w1 = 0;
          let w2 = 0;
          const D8 = RL;
          for (let k = 0; k < 8; k++) {
            const q8 = D8[k];
            q8.o = q8.b[q8.i];
            sum += q8.o;
            if (k & 1) {
              w2 += k & 2 ? -q8.o : q8.o;
            } else {
              w1 += k & 2 ? -q8.o : q8.o;
            }
          }
          // 29.17.5.2.6 Mix them with each other and send them around again, a little softer and duller.
          sum *= 0.25;
          for (let k = 0; k < 8; k++) {
            const q8 = D8[k];
            const v = (q8.o - sum) * RT[k] + (k & 1 ? p2 : p1) * 0.5;
            q8.z += (v - q8.z) * 0.62;
            q8.b[q8.i] = q8.z + 1e-20;
            if (++q8.i >= q8.b.length) q8.i = 0;
          }
          // 29.17.5.2.7 Add the room.
          x += w1 * 0.52;
          y += w2 * 0.52;
          // 29.17.5.2.8 Behind the door: filter left and right.
          if (on) {
            // 29.17.5.2.8.1 Left.
            let v = x - f1[1];
            let a = a1 * f1[0] + a2 * v;
            let b = f1[1] + a2 * f1[0] + a3 * v;
            f1[0] = 2 * a - f1[0];
            f1[1] = 2 * b - f1[1];
            x = b;
            // 29.17.5.2.8.2 Right.
            v = y - f2[1];
            a = a1 * f2[0] + a2 * v;
            b = f2[1] + a2 * f2[0] + a3 * v;
            f2[0] = 2 * a - f2[0];
            f2[1] = 2 * b - f2[1];
            y = b;
          }
          // 29.17.5.2.9 Push the music down for the kick, then add bass and drums.
          const dk = duck[i];
          const bb = bs[i] * (1 - (1 - dk) * 0.85);
          x = (x * dk + bb + dl[i] * 1.12) * V;
          y = (y * dk + bb + dr[i] * 1.12) * V;
          // 29.17.5.2.10 Make it a bit brighter.
          ar1 += (x - ar1) * AC;
          ar2 += (y - ar2) * AC;
          x += (x - ar1) * 0.75;
          y += (y - ar2) * 0.75;
          // 29.17.5.2.11 Take out anything lower than you can hear.
          hp1 += (x - hp1) * 0.0022;
          hp2 += (y - hp2) * 0.0022;
          x -= hp1;
          y -= hp2;
          // 29.17.5.2.12 Bend the highest peaks, so that they don't crackle.
          L[i] = x > 1.2 || x < -1.2 ? Math.sign(x) * (1.2 + Math.tanh(abs(x) - 1.2)) : x;
          R[i] = y > 1.2 || y < -1.2 ? Math.sign(y) * (1.2 + Math.tanh(abs(y) - 1.2)) : y;
        }
      }
      // 29.17.6 The limiter: it looks a little ahead and turns the volume down just before a peak.
      const oL = new F32(n);
      const oR = new F32(n);
      // 29.17.7 The sound of 64 samples ago.
      const src = (X, H, i) => (i < LAT ? H[i] : X[i - LAT]);
      // 29.17.8 In blocks of 32 again.
      for (let i = 0; i < n;) {
        const z = min(n, i + B);
        // 29.17.8.1 The highest peak that is coming.
        let pk = 0.0001;
        for (let j = i; j < min(n, z + B); j++) {
          const a = abs(L[j]);
          const b = abs(R[j]);
          if (a > pk) pk = a;
          if (b > pk) pk = b;
        }
        // 29.17.8.2 And the highest one right now.
        for (let j = i; j < z; j++) {
          const a = abs(src(L, HL, j));
          const b = abs(src(R, HR, j));
          if (a > pk) pk = a;
          if (b > pk) pk = b;
        }
        // 29.17.8.3 Turn down fast, turn up slowly.
        const w = min(1, 0.93 / pk);
        const g = w < lg ? w : min(w, lg + (1 - lg) * 0.012 + 0.0004);
        const st = (g - lg) / (z - i);
        let k = lg;
        // 29.17.8.4 Slide to the new volume and cut off whatever is still too loud.
        for (; i < z; i++) {
          k += st;
          oL[i] = clamp(src(L, HL, i) * k, -0.97, 0.97);
          oR[i] = clamp(src(R, HR, i) * k, -0.97, 0.97);
        }
        lg = g;
      }
      // 29.17.9 Keep the end for the next piece.
      if (n >= LAT) {
        HL.set(L.subarray(n - LAT));
        HR.set(R.subarray(n - LAT));
      }
      if (loop) {
        // 29.17.10.A For a loop: keep the piece, we glue them together later.
        outs.push([oL, oR]);
      } else {
        // 29.17.10.B For a song: it is ready, send it away.
        part(oL, oR, done / sr, done + n >= TOT);
      }
      // 29.17.11 Move everything one bar on: what rings on after this bar is the start of the next.
      done += n;
      for (const x of [dl, dr, ml, mr, bs, rl, rr, el]) {
        x.copyWithin(0, CH);
        x.fill(0, TL);
      }
      duck.copyWithin(0, CH);
      duck.fill(1, TL);
      // 29.17.12 Let other work go first, and stop when nobody wants this song any more.
      if (nap) await nap();
      if (stop && stop()) return;
    }
    // 29.18 For a loop: glue the pieces together and keep the second time around.
    if (loop) {
      const h = Math.round((W / 2) * u * sr);
      const l = new F32(h);
      const r = new F32(h);
      let o = 0;
      // 29.18.1 Go through the pieces and copy that half.
      for (const [a, b] of outs) {
        for (let i = 0; i < a.length; i++) {
          const j = o + i - h;
          if (j >= 0 && j < h) {
            l[j] = a[i];
            r[j] = b[i];
          }
        }
        o += a.length;
      }
      const m = Math.min(256, h);
      // 29.18.2 Send the loop away.
      part(l, r, 0, true);
    }
  }
  return { render };
}
