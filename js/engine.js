/* Scribble dog: reads MIDI and tracker songs, turns them into sound and finds the beat.
   loader part of game.js runs this function in a background thread, so it may not use anything from outside itself */
function ENGINE(res) {
  const PI = Math.PI,
    sin = Math.sin,
    cos = Math.cos,
    abs = Math.abs,
    min = Math.min,
    max = Math.max,
    $ = (i) => ({ textContent: res[i] });
  /* ---------- tracker modules (.mod .xm .it .s3m ...) and MIDI files: these carry their own beat, so nothing has to be guessed ---------- */
  let mptP = null;
  const nap = () => new Promise((r) => setTimeout(r));
  const mpt = () =>
    (mptP ||= (async () => {
      const w = await unz('mptw');
      let bad;
      const fail = new Promise((_, j) => (bad = j));
      return Promise.race([
        fail,
        libopenmpt({
          print() {},
          printErr() {},
          instantiateWasm: (info, ok) => {
            WebAssembly.instantiate(w, info).then((r) => ok(r.instance), bad);
          },
        }),
      ]);
    })().catch((e) => {
      mptP = null;
      throw e;
    }));
  async function renderMod(raw, sr, prog, stop, part) {
    let sent = 0,
      v0 = 0;
    const M = await mpt(),
      u = new Uint8Array(raw),
      f = M._malloc(u.length);
    M.HEAPU8.set(u, f);
    const m = M._openmpt_module_create_from_memory(f, u.length, 0, 0, 0);
    M._free(f);
    if (!m) throw 2;
    const n = 128,
      a = M._malloc(n * 4),
      b = M._malloc(n * 4),
      tag = (k) => {
        const p = M._malloc(k.length + 1);
        for (let i = 0; i <= k.length; i++) M.HEAPU8[p + i] = k.charCodeAt(i) || 0;
        const s = M.UTF8ToString(M._openmpt_module_get_metadata(m, p));
        M._free(p);
        return s.trim();
      };
    try {
      M._openmpt_module_set_repeat_count(m, 0);
      M._openmpt_module_set_render_param(m, 2, 70);
      const dur = min(300, M._openmpt_module_get_duration_seconds(m)),
        cap = Math.ceil((dur + 3) * sr),
        l = new Float32Array(cap),
        r = new Float32Array(cap),
        rows = [],
        hits = [],
        nt = new Map(),
        nc = M._openmpt_module_get_num_channels(m);
      let i = 0,
        last = '',
        c = 0;
      while (i + n <= cap) {
        const g = M._openmpt_module_read_float_stereo(m, sr, n, a, b);
        if (!g) break;
        const H = M.HEAPF32;
        l.set(H.subarray(a >> 2, (a >> 2) + g), i);
        r.set(H.subarray(b >> 2, (b >> 2) + g), i);
        const o = M._openmpt_module_get_current_order(m),
          w = M._openmpt_module_get_current_row(m),
          k = o + '.' + w;
        if (k !== last) {
          last = k;
          const pt = M._openmpt_module_get_current_pattern(m);
          rows.push([i / sr, w, pt]);
          const q = pt + '.' + w;
          let v = nt.get(q);
          if (v === undefined) {
            v = 0;
            for (let c = 0; c < nc; c++) {
              const no = M._openmpt_module_get_pattern_row_channel_command(m, pt, w, c, 0);
              if (no > 0 && no <= 128) v++;
            }
            nt.set(q, v);
          }
          if (v) hits.push([i / sr, v]);
        }
        i += g;
        if (part && i - sent >= sr * (sent ? 6 : 2)) {
          if (!v0) {
            let k0 = 0.05;
            for (let k = 0; k < i; k++) k0 = max(k0, abs(l[k]), abs(r[k]));
            v0 = min(1.2, 0.65 / k0);
          }
          part(
            l.slice(sent, i).map((v) => v * v0),
            r.slice(sent, i).map((v) => v * v0),
            sent / sr,
          );
          sent = i;
        }
        if (!(++c % 6000)) {
          prog?.(min(0.99, i / sr / dur));
          await nap();
          if (stop?.()) return null;
        }
      }
      if (i < sr * 12) throw 3;
      const fd = min(i, (sr * (dur >= 300 ? 4 : 0.05)) | 0);
      for (let k = 0; k < fd; k++) {
        const v = k / fd;
        l[i - 1 - k] *= v;
        r[i - 1 - k] *= v;
      }
      let pk = 0;
      for (let k = 0; k < i; k++) pk = max(pk, abs(l[k]), abs(r[k]));
      const v = 0.9 / (pk || 1);
      if (v < 1 || v > 1.3)
        for (let k = 0; k < i; k++) {
          l[k] *= v;
          r[k] *= v;
        }
      return { l: l.subarray(0, i), r: r.subarray(0, i), rows, hits, title: tag('title'), artist: tag('artist') };
    } finally {
      M._free(a);
      M._free(b);
      M._openmpt_module_destroy(m);
    }
  }
  /* which rows are the beat? every K-th one, counted from the top of each pattern */
  function rowBeats(rows, K, ph = 0) {
    const d = rows
        .slice(1)
        .map((r, i) => r[0] - rows[i][0])
        .sort((a, b) => a - b),
      p = d[d.length >> 1] * K,
      o = [];
    for (const [t, r] of rows) {
      if ((r - ph) % K) continue;
      const q = o[o.length - 1];
      if (o.length) {
        if (t - q < p * 0.45) continue;
        const n = Math.round((t - q) / p);
        if (n > 1 && n < 9) for (let j = 1; j < n; j++) o.push(q + ((t - q) * j) / n);
      }
      o.push(t);
    }
    return o;
  }
  /* MIDI: read the notes and play them on a small home-made band */
  function readMidi(raw) {
    const D = new DataView(raw);
    let p = 0;
    const u8 = () => D.getUint8(p++),
      vl = () => {
        let v = 0,
          c;
        do {
          c = u8();
          v = (v << 7) | (c & 127);
        } while (c & 128);
        return v;
      };
    if (D.getUint32(0) !== 0x4d546864) throw 2;
    const nt = D.getUint16(10),
      div = D.getUint16(12);
    if (div & 0x8000) throw 2;
    p = 8 + D.getUint32(4);
    const ev = [],
      bend0 = [],
      tp = [[0, 500000]];
    let name = '',
      ord = 0;
    for (let k = 0; k < nt && p + 8 <= D.byteLength; k++) {
      const id = D.getUint32(p),
        len = D.getUint32(p + 4);
      p += 8;
      const e = min(D.byteLength, p + len);
      if (id !== 0x4d54726b) {
        p = e;
        continue;
      }
      let t = 0,
        st = 0;
      while (p < e) {
        t += vl();
        let c = D.getUint8(p);
        if (c & 128) {
          p++;
          if (c < 240) st = c;
        } else c = st;
        if (c === 255) {
          const y = u8(),
            n = vl();
          if (y === 81) tp.push([t, (D.getUint8(p) << 16) | D.getUint16(p + 1)]);
          if (y === 3 && !name && k < 2) for (let i = 0; i < n; i++) name += String.fromCharCode(D.getUint8(p + i));
          p += n;
          if (y === 47) break;
        } else if (c === 240 || c === 247) p += vl();
        else {
          const h = c >> 4,
            ch = c & 15,
            x = u8(),
            y = h === 12 || h === 13 ? 0 : u8();
          if (h === 14) bend0.push([t, ch, x | (y << 7), ord++]);
          else ev.push([t, h === 9 && !y ? 8 : h, ch, x, y, ord++]);
        }
      }
      p = e;
    }
    tp.sort((a, b) => a[0] - b[0]);
    const seg = [];
    let s = 0;
    tp.forEach(([t, u], i) => {
      if (i) s += ((t - tp[i - 1][0]) * tp[i - 1][1]) / div / 1e6;
      seg.push([t, s, u]);
    });
    const sec = (t) => {
      let i = seg.length - 1;
      while (i && seg[i][0] > t) i--;
      return seg[i][1] + ((t - seg[i][0]) * seg[i][2]) / div / 1e6;
    };
    ev.sort((a, b) => a[0] - b[0] || a[5] - b[5]);
    const on = {},
      pr = Array(16).fill(0),
      vo = Array(16).fill(100),
      pan = Array(16).fill(64),
      su = Array(16).fill(false),
      notes = [],
      held = Array.from({ length: 16 }, () => []);
    let end = 0;
    const off = (n, t) => {
      if (n.e === undefined) n.e = t;
    };
    const ex = Array(16).fill(127);
    for (const [t, h, c, x, y] of ev) {
      const z = sec(t),
        k = c * 128 + x;
      end = max(end, t);
      if (h === 12) pr[c] = x;
      else if (h === 11) {
        if (x === 7) vo[c] = y;
        if (x === 10) pan[c] = y;
        if (x === 11) ex[c] = y;
        if (x === 64) {
          su[c] = y > 63;
          if (!su[c]) {
            held[c].forEach((n) => off(n, z));
            held[c] = [];
          }
        }
      } else if (h === 9) {
        if (on[k]) off(on[k], z);
        notes.push((on[k] = { t: z, c, n: x, v: ((((y / 127) * vo[c]) / 127) * ex[c]) / 127, p: pr[c], a: pan[c] / 127 }));
      } else if (h === 8 && on[k]) {
        su[c] ? held[c].push(on[k]) : off(on[k], z);
        delete on[k];
      }
    }
    const last = sec(end),
      bt = [];
    for (let q = 0; q <= end / div; q++) bt.push(sec(q * div));
    notes.forEach((n) => off(n, last));
    const bend = Array.from({ length: 16 }, () => []);
    for (const [t, c, v] of bend0.sort((a, b) => a[0] - b[0] || a[3] - b[3]))
      if (v !== 8192 || bend[c].length) bend[c].push([sec(t), (v - 8192) / 4096]);
    return { notes, bt, bend, end: last, title: name.replace(/[^\x20-\x7e]/g, '').trim() };
  }
  /* ---------- sampled instruments: a small General MIDI set cut from FluidR3 Mono ---------- */
  let gmP = null;
  const IMAS = [
      7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130,
      143, 157, 173, 190, 209, 230, 253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963, 1060, 1166, 1282,
      1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026, 4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630,
      9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794, 32767,
    ],
    IMAX = [-1, -1, -1, -1, 2, 4, 6, 8];
  const unz = async (id) => {
    const s = atob($(id).textContent.trim()),
      b = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  };
  const gm = () =>
    (gmP ||= (async () => {
      const b = await unz('gmb'),
        n = new DataView(b).getUint32(0, true),
        H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))),
        D = new Uint8Array(b, 4 + n);
      H.get = (i) => {
        const h = H.s[i];
        if (h.y) return h;
        const N = h[1],
          o = new Float32Array(N + 2);
        let p = 0,
          x = 20;
        for (let k = 0; k < N; k++) {
          const c = (D[h[0] + (k >> 1)] >> (k & 1 ? 4 : 0)) & 15,
            s = IMAS[x];
          let q = s >> 3;
          if (c & 4) q += s;
          if (c & 2) q += s >> 1;
          if (c & 1) q += s >> 2;
          p = max(-32768, min(32767, c & 8 ? p - q : p + q));
          x = max(0, min(88, x + IMAX[c & 7]));
          o[k] = p / 32768;
        }
        if (h[4]) {
          o[N] = o[h[3]];
          o[N + 1] = o[h[3] + 1];
        }
        h.y = o;
        return h;
      };
      return H;
    })().catch((e) => {
      gmP = null;
      throw e;
    }));
  async function renderMidi(raw, sr, prog, stop, part) {
    let sent = 0,
      v0 = 0;
    const m = readMidi(raw);
    if (m.notes.length < 16) throw 3;
    const G = await gm(),
      n0 = m.notes[0].t,
      lead = max(0, n0 - 1),
      dur = min(300, m.end - lead + 1.8),
      N = Math.ceil(dur * sr),
      l = new Float32Array(N),
      r = new Float32Array(N),
      wl = new Float32Array(N),
      BL = 64;
    let c = 0;
    for (const n of m.notes) {
      const up = min(N, Math.floor((n.t - lead) * sr));
      if (part && up - sent >= sr * (sent ? 6 : 2)) {
        if (!v0) {
          let q = 0;
          for (let i = 0; i < up; i += 7) q += l[i] * l[i];
          v0 = min(4, 0.16 / (Math.sqrt(q / (up / 7)) || 0.05));
        } // everything before this note is finished, so it can be heard already
        const f = (v) => Math.tanh(v * v0) * 0.95;
        part(l.slice(sent, up).map(f), r.slice(sent, up).map(f), sent / sr);
        sent = up;
        await nap();
        if (stop?.()) return null;
      }
      if (!(++c % 300)) {
        prog?.((0.9 * c) / m.notes.length);
        await nap();
        if (stop?.()) return null;
      }
      const s0 = Math.round((n.t - lead) * sr);
      if (s0 >= N || s0 < 0) continue;
      const dr = n.c === 9,
        Z = dr ? G.d.find((z) => z[1] === n.n) || G.d[0] : G.p[n.p].find((z) => n.n <= z[2]) || G.p[n.p][G.p[n.p].length - 1],
        S = G.get(Z[0]),
        y = S.y,
        hi = S[4],
        ll = hi - S[3],
        at = max(0.002, Z[5]),
        ho = Z[6],
        dc = max(0.01, Z[7]),
        su = Z[8],
        rel = max(0.03, min(1.2, Z[9])),
        f0 = (2 ** ((n.n - (dr ? n.n : Z[3])) / 12) * S[2]) / sr,
        vol = Z[4] * n.v * n.v * (dr ? 1.15 : 1),
        a = ((dr ? 0.5 + (n.a - 0.5) * 0.6 : n.a) * PI) / 2,
        gl = vol * cos(a),
        gr = vol * sin(a),
        wet = vol * (dr ? 0.1 : 0.22);
      const h = dr && !ll ? 9 : max(0.03, n.e - n.t),
        off = min(N, s0 + Math.round(h * sr)),
        bn = !dr && m.bend[n.c].length ? m.bend[n.c] : null,
        lnd = Math.log(0.0001) / dc,
        env = (u) => (u < at ? u / at : u < at + ho ? 1 : max(su, Math.exp((u - at - ho) * lnd * 0.75)));
      let bi = 0,
        ph = 0,
        e = 0,
        f = f0;
      for (let i = s0; i < N;) {
        const t = (i - s0) / sr,
          z = min(N, i + BL);
        let e2 = env((z - s0) / sr);
        if (i >= off) {
          if (Math.exp((-(i - off) / sr / rel) * 5) < 0.002) break;
          e2 *= Math.exp((-(z - off) / sr / rel) * 5);
        }
        if (e2 < 0.0004 && t > at + ho + 0.05 && su < 0.0005) break;
        if (bn) {
          const T = t + n.t;
          while (bi + 1 < bn.length && bn[bi + 1][0] <= T) bi++;
          f = bn[bi][0] <= T ? f0 * 2 ** (bn[bi][1] / 12) : f0;
        }
        const st = (e2 - e) / (z - i);
        let dead = 0;
        for (; i < z; i++) {
          const j = ph | 0;
          if (!ll && j >= S[1] - 1) {
            dead = 1;
            break;
          }
          const v = (y[j] + (y[j + 1] - y[j]) * (ph - j)) * e;
          l[i] += v * gl;
          r[i] += v * gr;
          wl[i] += v * wet;
          e += st;
          ph += f;
          if (ll) while (ph >= hi) ph -= ll;
        }
        if (dead) break;
      }
    }
    prog?.(0.95);
    await nap(); // a little room around the band
    const comb = [1116, 1188, 1277, 1356, 1422, 1491].map((k) => ({
        b: new Float32Array(Math.round((k * sr) / 44100)),
        i: 0,
        z: 0,
      })),
      ap = [556, 441].map((k) => ({ b: new Float32Array(Math.round((k * sr) / 44100)), i: 0 }));
    for (let i = 0; i < N; i++) {
      const x = wl[i] * 0.35;
      let a = 0,
        b = 0;
      for (let k = 0; k < 6; k++) {
        const q = comb[k],
          y = q.b[q.i];
        q.z = y * 0.75 + q.z * 0.25;
        q.b[q.i] = x + q.z * 0.76;
        if (++q.i >= q.b.length) q.i = 0;
        k & 1 ? (b += y) : (a += y);
      }
      for (let k = 0; k < 2; k++) {
        const q = ap[k],
          y = q.b[q.i],
          v = k ? b : a,
          o = y - v * 0.5;
        q.b[q.i] = v + y * 0.5;
        if (++q.i >= q.b.length) q.i = 0;
        k ? (b = o) : (a = o);
      }
      l[i] += a;
      r[i] += b;
    }
    let pk = 0,
      rm = 0;
    for (let i = 0; i < N; i++) pk = max(pk, abs(l[i]), abs(r[i]));
    for (let i = 0; i < N; i += 7) rm += l[i] * l[i];
    rm = Math.sqrt(rm / (N / 7)) || 1e-3;
    const v = min(3 / (pk || 1), 0.17 / rm);
    for (let i = 0; i < N; i++) {
      l[i] = Math.tanh(l[i] * v) * 0.95;
      r[i] = Math.tanh(r[i] * v) * 0.95;
    }
    return {
      l,
      r,
      bt: m.bt.map((t) => t - lead).filter((t) => t >= 0 && t < dur),
      hits: m.notes.map((n) => [
        n.t - lead,
        n.v *
          (n.c === 9
            ? n.n < 37
              ? 1.5
              : n.n < 41
                ? 1.3
                : n.n === 42 || n.n === 44
                  ? 0.45
                  : 0.8
            : n.p >= 32 && n.p < 40
              ? 1.1
              : 1),
      ]),
      title: m.title,
      artist: '',
    };
  }
  /* ---------- the file knows every note, so the steps are checked against it instead of against the sound ----------
   hits: [seconds, weight]. Gives the note strength on each beat, half and quarter, and how much of the music sits on that grid */
  function noteGrid(bt, hits) {
    const n = bt.length,
      A = () => Array(n).fill(0),
      on = A(),
      half = A(),
      q1 = A(),
      q3 = A(),
      t3 = A();
    let k = 0,
      all = 0,
      good = 0;
    for (const [t, w] of hits) {
      if (t < bt[0] - 0.03 || t >= bt[n - 1]) continue;
      while (k + 2 < n && bt[k + 1] <= t + 0.012) k++;
      while (k > 0 && bt[k] > t + 0.012) k--;
      const L = bt[k + 1] - bt[k],
        u = (t - bt[k]) / L,
        near = (v) => abs(u - v) * L < 0.022;
      all++;
      if (near(0)) on[k] += w;
      else if (near(1)) on[k + 1] += w;
      else if (near(0.5)) half[k] += w;
      else if (near(0.25)) q1[k] += w;
      else if (near(0.75)) q3[k] += w;
      else if (near(1 / 3) || near(2 / 3) || near(1 / 6) || near(5 / 6)) t3[k] += w;
      else continue;
      good++;
    }
    return { on, half, q1, q3, qtr: q1.map((v, i) => v + q3[i]), t3, fit: all ? good / all : 0 };
  }
  /* which pulse carries the music? weigh the notes on the beat against those next to it */
  const pulse = (g) => {
    const s = (a) => a.reduce((x, y) => x + y, 0),
      b = s(g.on),
      h = s(g.half);
    return (b - 0.55 * h) / (b + h + s(g.qtr) + s(g.t3) + 1);
  };
  function modBeat(a, rows, hits) {
    const d = rows
        .slice(1)
        .map((r, i) => r[0] - rows[i][0])
        .sort((x, y) => x - y),
      row = d[d.length >> 1];
    let bv = -1e9,
      best = null; // the ear picks which multiple of a row is the beat, the notes in the file check it
    for (const K of [2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32])
      for (const ph of K <= 16 && K % 2 === 0 ? [0, K >> 1] : [0]) {
        if (60 / row / K < 64 || 60 / row / K > 176) continue;
        const bt = rowBeats(rows, K, ph);
        if (bt.length < 24) continue;
        const g = bt
            .slice(1)
            .map((t, i) => t - bt[i])
            .sort((x, y) => x - y),
          b = 60 / g.slice(g.length >> 2, ((g.length * 3) >> 2) + 1).reduce((x, y, _, z) => x + y / z.length, 0),
          l = abs(Math.log2(b / a.bpm)),
          G = noteGrid(bt, hits);
        const v =
          a.hit(bt) * 0.25 +
          pulse(G) * 2.2 +
          G.fit * 1.5 +
          (l < 0.04 ? 4 * a.conf : abs(l - 1) < 0.04 ? 1 : 0) +
          (K % 5 && K % 3 ? 0.35 : 0) +
          (b >= 78 && b <= 152 ? 0.5 : 0) -
          (ph ? 2.4 : 0);
        if (v > bv) {
          bv = v;
          best = { bt, K, b, ph, G };
        }
      }
    return best;
  }
  function midiBeat(bt, hits) {
    const two = (o) => bt.filter((_, i) => i % 2 === o),
      fill = () => bt.flatMap((t, i) => (i + 1 < bt.length ? [t, (t + bt[i + 1]) / 2] : [t]));
    return [bt, two(0), two(1), fill()]
      .map((b, i) => {
        if (b.length < 24) return { v: -99 };
        const g = b
            .slice(1)
            .map((t, k) => t - b[k])
            .sort((x, y) => x - y),
          m = 60 / g[g.length >> 1],
          G = noteGrid(b, hits);
        return {
          bt: b,
          G,
          v: pulse(G) * 2 + G.fit * 2 + (m >= 78 && m <= 152 ? 0.9 : 0) - (m < 66 || m > 176 ? 3 : 0) - (i === 2 ? 0.8 : 0),
        };
      })
      .sort((x, y) => y.v - x.v)[0];
  }
  /* some MIDI files were played in freely and carry a made-up tempo: find the pulse from the note times themselves */
  function solveBeat(hits) {
    const H = hits.filter((h) => h[0] >= 0 && h[0] < 300);
    if (H.length < 40) return null;
    const W = H.reduce((s, h) => s + h[1], 0),
      end = H[H.length - 1][0];
    const S = (b, m) => {
      let x = 0,
        y = 0;
      const w = (2 * PI * b * m) / 60;
      for (const [t, v] of H) {
        x += v * cos(w * t);
        y += v * sin(w * t);
      }
      return [Math.hypot(x, y) / W, Math.atan2(y, x)];
    };
    const val = (b) => S(b, 4)[0] + 0.8 * S(b, 2)[0] + 0.7 * S(b, 1)[0],
      pri = (b) => Math.exp(-0.5 * (Math.log2(b / 112) / 0.7) ** 2),
      L = [],
      st = max(0.02, min(0.08, 6 / end));
    for (let b = 66; b <= 168; b += st) L.push([b, val(b) * pri(b)]);
    L.sort((a, b) => b[1] - a[1]);
    let b = L[0][0],
      bv = val(b);
    for (let d = st / 2; d > 0.001; d /= 2)
      for (const c of [b - d, b + d]) {
        const v = val(c);
        if (v > bv) {
          bv = v;
          b = c;
        }
      }
    const P = 60 / b,
      o1 = ((S(b, 1)[1] / 2 / PI + 1) % 1) * P,
      q = P / 4,
      o4 = ((S(b, 4)[1] / 2 / PI + 1) % 1) * q;
    let o = o4 + Math.round((o1 - o4) / q) * q;
    while (o >= P) o -= P;
    while (o < 0) o += P;
    const bt = [];
    for (let t = o; t < end + P; t += P) bt.push(t);
    return { bt, b, G: noteGrid(bt, hits) };
  }
  const WB = [0.424, 0.126, -0.108, 0.794, 1.127, 0.052, 0.008, -0.464, 0.685, 0.2, -0.034, 0.053, 0.333, 0.051, 0.094];
  function analyse(x, sr) {
    const PI = Math.PI,
      dec = sr > 32000 ? 2 : 1,
      fs = sr / dec,
      W = 1024,
      hop = Math.round(fs / 100),
      fps = fs / hop,
      len = Math.min(x.length, sr * 300),
      N = Math.floor((len / dec - W) / hop);
    if (N < 800) return null;
    const y = new Float32Array(Math.floor(len / dec));
    for (let i = 0; i < y.length; i++) y[i] = dec === 2 ? (x[2 * i] + x[2 * i + 1]) / 2 : x[i];
    // spectrum
    const win = new Float32Array(W),
      cs = new Float32Array(W / 2),
      sn = new Float32Array(W / 2),
      rev = new Uint16Array(W);
    for (let i = 0; i < W; i++) {
      win[i] = 0.5 - 0.5 * Math.cos((2 * PI * i) / W);
      let r = 0;
      for (let b = 0; b < 10; b++) r |= ((i >> b) & 1) << (9 - b);
      rev[i] = r;
    }
    for (let i = 0; i < W / 2; i++) {
      cs[i] = Math.cos((2 * PI * i) / W);
      sn[i] = Math.sin((2 * PI * i) / W);
    }
    const NB = 40,
      ed = [];
    for (let i = 0; i <= NB + 1; i++) ed.push((40 * Math.pow(10000 / 40, i / (NB + 1)) * W) / fs);
    const re = new Float32Array(W),
      im = new Float32Array(W),
      mg = new Float32Array(W / 2),
      S = new Float32Array(N * NB);
    const lev = new Float32Array(N),
      chroma = new Float64Array(12),
      CH = [];
    for (let k = 16; k < 120; k++) CH.push([k, ((Math.round(69 + 12 * Math.log2((k * fs) / W / 440)) % 12) + 12) % 12]);
    const B = [];
    for (let b = 0; b < NB; b++) {
      const l = ed[b],
        c = Math.max(ed[b + 1], l + 1),
        h = Math.max(ed[b + 2], c + 1),
        w = [];
      for (let k = Math.max(1, Math.floor(l)); k <= Math.min(W / 2 - 1, Math.ceil(h)); k++) {
        const v = k <= c ? (k - l) / (c - l) : (h - k) / (h - c);
        if (v > 0) w.push([k, v]);
      }
      B.push(w);
    }
    for (let t = 0; t < N; t++) {
      const o = t * hop;
      for (let i = 0; i < W; i++) {
        re[rev[i]] = y[o + i] * win[i];
      }
      im.fill(0);
      for (let s = 2; s <= W; s *= 2) {
        const h = s / 2,
          st = W / s;
        for (let i = 0; i < W; i += s)
          for (let j = 0, k = 0; j < h; j++, k += st) {
            const a = i + j,
              b = a + h,
              tr = re[b] * cs[k] + im[b] * sn[k],
              ti = im[b] * cs[k] - re[b] * sn[k];
            re[b] = re[a] - tr;
            im[b] = im[a] - ti;
            re[a] += tr;
            im[a] += ti;
          }
      }
      for (let k = 0; k < W / 2; k++) mg[k] = Math.sqrt(re[k] * re[k] + im[k] * im[k]);
      let e = 0;
      for (let k = 1; k < W / 2; k++) e += mg[k];
      lev[t] = Math.sqrt(e / W);
      for (const [k, c] of CH) chroma[c] += mg[k] / (e + 1);
      for (let b = 0; b < NB; b++) {
        let v = 0;
        for (const [k, w] of B[b]) v += mg[k] * w;
        S[t * NB + b] = Math.log10(1 + v * 10);
      }
    }
    // onset strength: all bands, and the bass-drum bands on their own
    const all = new Float32Array(N),
      low = new Float32Array(N),
      mid = new Float32Array(N),
      lag = 2,
      GB = [7, 13, 23, 34, NB],
      gr = GB.map(() => new Float32Array(N));
    for (let t = lag; t < N; t++) {
      let a = 0,
        g = 0;
      for (let b = 0; b < NB; b++) {
        while (b >= GB[g]) g++;
        const p = (t - lag) * NB + b,
          q = Math.max(S[p], b ? S[p - 1] : 0, b < NB - 1 ? S[p + 1] : 0),
          d = S[t * NB + b] - q;
        if (d > 0) {
          a += d;
          gr[g][t] += d;
        }
      }
      all[t] = a;
      low[t] = gr[0][t];
      mid[t] = gr[3][t];
    }
    const norm = (e) => {
      const w = Math.round(fps * 0.5),
        c = new Float64Array(N + 1);
      for (let i = 0; i < N; i++) c[i + 1] = c[i] + e[i];
      const o = new Float32Array(N);
      let s = 0;
      for (let i = 0; i < N; i++) {
        const a = Math.max(0, i - w),
          b = Math.min(N, i + w + 1);
        o[i] = Math.max(0, e[i] - (c[b] - c[a]) / (b - a));
        s += o[i] * o[i];
      }
      s = Math.sqrt(s / N) || 1;
      for (let i = 0; i < N; i++) o[i] = Math.min(6, o[i] / s);
      return o;
    };
    const A = norm(all),
      Lw = norm(low),
      M = norm(mid),
      mix = new Float32Array(N);
    for (let i = 0; i < N; i++) mix[i] = A[i] + 0.6 * Lw[i];
    const sm = (e) => {
      const o = new Float32Array(N);
      for (let i = 2; i < N - 2; i++) o[i] = ((e[i - 2] + 2 * e[i - 1] + 3 * e[i] + 2 * e[i + 1] + e[i + 2]) / 9) * 1.8;
      return o;
    };
    const F = sm(mix),
      FL = sm(Lw),
      FM = sm(M),
      E = gr.map((e) => sm(norm(e)));
    // tempo salience
    const mx = Math.min(N - 1, Math.ceil(fps * 8.2)),
      r = new Float32Array(mx + 2);
    let mean = 0;
    for (const v of F) mean += v;
    mean /= N;
    for (let k = 0; k <= mx; k++) {
      let z = 0;
      for (let i = k; i < N; i++) z += (F[i] - mean) * (F[i - k] - mean);
      r[k] = z / (N - k);
    }
    const at = (e, q) => {
        const i = Math.floor(q);
        return i < 0 || i >= e.length - 1 ? 0 : e[i] + (e[i + 1] - e[i]) * (q - i);
      },
      r0 = r[0] || 1;
    const sal = (b) => {
      const p = (60 * fps) / b;
      let s = 0;
      [
        [1, 1],
        [2, 1],
        [3, 0.3],
        [4, 1],
        [8, 0.5],
      ].forEach(([m, w]) => {
        if (m * p < mx) s += (w * at(r, m * p)) / r0;
      });
      s -= (0.5 * (at(r, p * 1.5) + at(r, p * 2.5) + at(r, p * 3.5) + at(r, p * 0.75) + at(r, p * 1.25))) / r0 / 2.5;
      return s * Math.exp(-0.5 * (Math.log2(b / 125) / 0.8) ** 2);
    };
    const T = [];
    for (let b = 60; b <= 190; b += 0.5) T.push([b, sal(b)]);
    const cand = T.filter(([b, s], i) => s > (T[i - 1]?.[1] ?? -9) && s >= (T[i + 1]?.[1] ?? -9))
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
    if (!cand.length) cand.push([120, 0]);
    // steady grid: tempo refined over the full length, phase from the folded pulse
    const HM = [1, 2, 4];
    const power = (b) => {
      let s = 0;
      for (const h of HM) {
        const w = (2 * PI * b * h) / 60 / fps;
        let a = 0,
          c = 0;
        const cw = Math.cos(w),
          sw = Math.sin(w);
        let p = 1,
          q = 0;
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
    const fold = (e, p, i0, i1, K) => {
      const o = new Float64Array(K),
        n = new Float64Array(K);
      for (let i = i0; i < i1; i++) {
        const k = Math.floor((i / p - Math.floor(i / p)) * K);
        o[k] += e[i];
        n[k]++;
      }
      for (let k = 0; k < K; k++) o[k] /= n[k] || 1;
      return o;
    };
    const fit = (b0) => {
      let b = b0,
        bs = power(b0);
      for (const [rg, st] of [
        [1, 0.1],
        [0.1, 0.02],
        [0.02, 0.004],
      ]) {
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
    const comb = (e, p, o, i0 = 0, i1 = N) => {
      let s = 0,
        n = 0;
      for (let q = o + Math.ceil((i0 - o) / p) * p; q < i1 - 1; q += p) {
        if (q < 0) continue;
        s += at(e, q);
        n++;
      }
      return n ? s / n : 0;
    };
    /* score every tempo and phase: is this where a listener would tap? */
    const best = [];
    for (const [b0, s0] of cand.slice(0, 6)) {
      const b = fit(b0),
        p = (60 * fps) / b,
        K = 48;
      const pr = [F, ...E].map((e) => {
        const c = Array.from({ length: K * 2 }, (_, k) => comb(e, 2 * p, (k / K) * p)),
          m = c.reduce((x, y) => x + y) / c.length || 1;
        return c.map((v) => v / m);
      }); // folded over two beats
      let k0 = 0,
        kv = -1;
      for (let k = 0; k < K / 4; k++) {
        let v = 0;
        for (let j = 0; j < 8; j++) v += pr[0][(k + (j * K) / 4) % (2 * K)] ** 1.5;
        if (v > kv) {
          kv = v;
          k0 = k;
        }
      }
      for (let j = 0; j < 4; j++) {
        let o = ((k0 + (j * K) / 4) / K) * p,
          fv = -1,
          fo = o;
        for (let q = o - p / 24; q <= o + p / 24; q += 0.1) {
          const v = comb(F, p, q);
          if (v > fv) {
            fv = v;
            fo = q;
          }
        }
        const k = Math.round((fo / p) * K),
          g = (e, d) => pr[e][(((k + d) % (2 * K)) + 2 * K) % (2 * K)],
          on = (e) => (g(e, 0) + g(e, K)) / 2,
          hf = (e) => (g(e, K / 2) + g(e, K * 1.5)) / 2,
          bk = (e) => Math.abs(g(e, 0) - g(e, K)),
          bh = (e) => Math.abs(g(e, K / 2) - g(e, K * 1.5)),
          l = Math.log2(b / 120);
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
        for (let i = 0; i < f.length; i++) z += f[i] * WB[i];
        best.push({ b, p, o: fo, f, score: z, on: on(0), of: hf(0) });
      }
    }
    best.sort((a, b) => b.score - a.score);
    const shift0 = W / 2 / fs + -0.005;
    // key, so that the cue sounds are in tune with the song; and loudness, to know the quiet parts
    const KM = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88],
      Km = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
    let key = { root: 0, minor: false },
      kb = -1e9;
    for (let r = 0; r < 12; r++)
      for (const [pf, mi] of [
        [KM, false],
        [Km, true],
      ]) {
        const mp = pf.reduce((a, b) => a + b) / 12,
          mc = chroma.reduce((a, b) => a + b) / 12;
        let a = 0,
          b = 0;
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
    const loud = (t) => {
      const a = Math.max(0, Math.round((t - shift0) * fps)),
        e = Math.min(N, a + Math.round(2 * fps));
      let s = 0;
      for (let i = a; i < e; i++) s += lev[i];
      return s / Math.max(1, e - a);
    };
    const finish = (bt, steady, G) => {
      // strongest of every four beats becomes the bar line
      let bar = 0,
        bm = -1;
      for (let k = 0; k < 4; k++) {
        let s = 0,
          n = 0;
        for (let i = k; i < bt.length; i += 4) {
          s += at(FL, bt[i]) + 0.5 * at(F, bt[i]) - 0.4 * at(FM, bt[i]);
          n++;
        }
        if (n && s / n > bm) {
          bm = s / n;
          bar = k;
        }
      }
      const pk = (q) => {
          let m = 0;
          for (let i = Math.max(0, Math.round(q) - 3); i <= Math.min(N - 1, Math.round(q) + 3); i++) m = Math.max(m, F[i]);
          return m;
        },
        shift = shift0;
      const conf = G.tap ? 1 : 1 / best.reduce((z, c) => z + Math.exp(3 * (c.score - best[0].score)), 0);
      const make = (q) => {
        const g = [];
        for (let i = 0; i < bt.length - 1; i++) g.push(bt[i] + ((bt[i + 1] - bt[i]) * q) / 4);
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
    const hit = (bt) => {
      const v = bt.map((t) => (t - shift0) * fps).filter((q) => q >= 0 && q < N - 1),
        m = (e, l) => l.reduce((s, q) => s + at(e, q), 0) / (l.length || 1),
        h = v.slice(1).map((q, i) => (q + v[i]) / 2);
      return m(F, v) + 0.7 * m(FL, v) - 0.5 * m(F, h) - 0.35 * m(FL, h);
    }; // how well a given pulse fits
    const grid = (bt) => build({ bt, tap: 1 }); // the beat is already known (tracker files, MIDI)
    const build = (G) => {
      // does one steady grid hold everywhere? compare local phase in 12 s windows
      const wn = Math.round(12 * fps),
        dv = [];
      for (let i0 = 0; i0 + wn <= N; i0 += wn >> 1) {
        let m = 0,
          mo = 0,
          av = 0,
          c = 0;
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
      const offs = dv.map(Math.abs).sort((a, b) => a - b),
        steady = !dv.length || offs[Math.floor(offs.length * 0.7)] < 0.035;
      if (G.bt) {
        const v = G.bt.map((t) => (t - shift0) * fps).filter((q) => q >= 0 && q < N - 1);
        return finish(v, true, G);
      }
      let bt = [],
        P = G.p;
      if (P * 2 < (fps * 60) / 75 && (60 * fps) / P > 150) {
        P *= 2;
      } // very fast songs: step on every second beat
      if (!G.tap && (60 * fps) / P < 80) P /= 2; // slow pulse: also use the beats in between
      if (steady) {
        let o = G.o;
        if (P > G.p * 1.5 && comb(FL, P, o + G.p) + 0.5 * comb(F, P, o + G.p) > comb(FL, P, o) + 0.5 * comb(F, P, o)) o += G.p;
        while (o - P >= 0) o -= P;
        for (let q = o; q < N; q += P) bt.push(q);
      } else {
        // follow the song: DP with a locally estimated period
        const per = new Float32Array(N),
          win2 = Math.round(8 * fps),
          stp = Math.round(fps);
        let prev = P;
        const loc = [];
        for (let c = 0; c < N; c += stp) {
          const a = Math.max(0, c - win2 / 2),
            e = Math.min(N, c + win2 / 2);
          let bp = prev,
            bv = -1;
          for (let q = P * 0.75; q <= P * 1.34; q *= 1.006) {
            let z = 0;
            for (const m of [1, 2, 4]) {
              const k = Math.round(q * m);
              let s = 0;
              for (let i = a + k; i < e; i++) s += F[i] * F[i - k];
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
        for (let i = 0; i < N; i++) per[i] = loc[Math.min(loc.length - 1, Math.round(i / stp))];
        const D = new Float32Array(N),
          bk = new Int32Array(N).fill(-1),
          U = new Float32Array(N);
        for (let i = 0; i < N; i++) U[i] = F[i] + 0.9 * FL[i];
        for (let i = 0; i < N; i++) {
          const p = per[i];
          let m = -1e9,
            mj = -1;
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
        let e = N - 1;
        for (let i = Math.max(0, N - Math.round(P)); i < N; i++) if (D[i] > D[e]) e = i;
        while (e >= 0) {
          bt.push(e);
          e = bk[e];
        }
        bt.reverse();
      }
      return finish(bt, steady, G);
    };
    /* your taps decide the tempo and which pulse is the beat, the song decides the exact grid */
    const retap = (taps) => {
      const d = taps
          .slice(1)
          .map((t, i) => t - taps[i])
          .sort((a, b) => a - b),
        m = d[d.length >> 1];
      let b = 60 / d.filter((v) => Math.abs(v / m - 1) < 0.25).reduce((a, v, i, z) => a + v / z.length, 0);
      while (b < 60) b *= 2;
      while (b > 190) b /= 2;
      let f = b,
        fv = -1;
      for (let q = b * 0.94; q <= b * 1.06; q += 0.05) {
        const v = power(q);
        if (v > fv) {
          fv = v;
          f = q;
        }
      }
      const p = (60 * fps) / f;
      let c = 0,
        s2 = 0;
      for (const t of taps) {
        const a = 2 * PI * ((((t - shift0) * fps) / p) % 1);
        c += Math.cos(a);
        s2 += Math.sin(a);
      }
      const o0 = ((Math.atan2(s2, c) / 2 / PI + 1) % 1) * p;
      let o = o0,
        ov = -1;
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
  /* ---------- the heavy work: rendering notes and finding the beat. Runs in a worker, so the menus keep moving ---------- */
  function withNotes(a, hits) {
    if (!hits) return a;
    const G = noteGrid(a.bt, hits);
    return G.fit < 0.6
      ? { ...a, hits, fit: G.fit }
      : { ...a, on: G.on, half: G.half, q1: G.q1, q3: G.q3, qtr: G.qtr, notes: 1, fit: G.fit, hits };
  } // swap what the ear heard for what the file says
  const keep = new Map(),
    plain = (a) => {
      const { loud, retap, grid, hit, make, ...o } = a;
      return { ...o, lo: a.bt.map((t) => loud(t)) };
    };
  async function load(q, prog, stop, part) {
    let m = null,
      x;
    if (q.kind === 'pcm') {
      x = q.ch[0];
      if (q.ch[1]) for (let i = 0, y = q.ch[1]; i < x.length; i++) x[i] = (x[i] + y[i]) / 2;
    } else {
      m = await (q.kind === 'midi' ? renderMidi : renderMod)(q.raw, q.sr, prog, stop, part);
      if (!m || stop()) return null;
      x = new Float32Array(m.l.length);
      for (let i = 0; i < x.length; i++) x[i] = (m.l[i] + m.r[i]) / 2;
    }
    const out = { l: m?.l, r: m?.r, title: m?.title, artist: m?.artist };
    if (q.known) return out;
    prog('beat');
    await nap();
    if (stop()) return null;
    let a = analyse(x, q.sr);
    if (a && m) {
      const midi = q.kind === 'midi';
      let g = midi ? midiBeat(m.bt, m.hits) : modBeat(a, m.rows, m.hits),
        solved = 0;
      const ear = noteGrid(a.bt, m.hits).fit;
      if (midi && !(g?.G?.fit >= 0.85)) {
        const s = solveBeat(m.hits);
        if (s && (a.conf < 0.6 || abs(s.b / a.bpm - 1) < 0.03)) {
          g = s;
          solved = 1;
        }
      }
      if (g?.bt && (solved || g.G.fit >= 0.8 || g.G.fit >= ear - 0.05)) {
        const e = a.grid(g.bt),
          cf = a.conf;
        if (e) a = solved ? { ...e, conf: cf } : { ...e, exact: 1 };
      }
      a = withNotes(a, m.hits);
    }
    if (!a || a.bt.length < 24) throw 1;
    keep.set(q.key, a);
    if (keep.size > 24) keep.delete(keep.keys().next().value);
    return { ...out, a: plain(a) };
  }
  function retap(key, taps) {
    const a = keep.get(key),
      n = a && a.retap(taps);
    if (!n) return null;
    const w = withNotes({ ...n, notes: 0, exact: 0 }, a.hits);
    keep.set(key, w);
    return plain(w);
  }
  return { load, retap };
}
