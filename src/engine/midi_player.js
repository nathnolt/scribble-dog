/*
  Plays the notes of a MIDI file with those instruments.
*/

// Turns a file into sound. For prog, stop and part see tracker_music.js.
async function renderMidi(raw, sr, prog, stop, part) {
  let sent = 0;
  let v0 = 0;
  // 1. Read the notes.
  const m = readMidi(raw);
  if (m.notes.length < 16) throw 3;
  // 2. Get the instruments. Leave out silence at the start; five minutes at most.
  const G = await openBank();
  const n0 = m.notes[0].t;
  const lead = max(0, n0 - 1);
  const dur = min(300, m.end - lead + 1.8);
  const N = Math.ceil(dur * sr);
  // 3. Room for the sound, and for what goes to the room.
  const l = new Float32Array(N);
  const r = new Float32Array(N);
  const wl = new Float32Array(N);
  const BL = 64;
  let c = 0;
  // 4. Go through the notes.
  for (const n of m.notes) {
    // 4.1 Everything before this note is finished: send a piece.
    const up = min(N, Math.floor((n.t - lead) * sr));
    if (part && up - sent >= sr * (sent ? 6 : 2)) {
      // 4.1.1 The loudness is decided once.
      if (!v0) {
        let q = 0;
        for (let i = 0; i < up; i += 7) {
          q += l[i] * l[i];
        }
        v0 = min(4, 0.16 / (Math.sqrt(q / (up / 7)) || 0.05));
      }
      const f = (v) => Math.tanh(v * v0) * 0.95;
      part(l.slice(sent, up).map(f), r.slice(sent, up).map(f), sent / sr);
      sent = up;
      await nap();
      if (stop?.()) return null;
    }
    // 4.2 Now and then: tell how far we are.
    if (!(++c % 300)) {
      prog?.((0.9 * c) / m.notes.length);
      await nap();
      if (stop?.()) return null;
    }
    // 4.3 Where does the note begin?
    const s0 = Math.round((n.t - lead) * sr);
    if (s0 >= N || s0 < 0) continue;
    // 4.4 Which sound belongs to it? For drums each note is another drum.
    const dr = n.c === 9;
    const Z = dr
      ? G.d.find((z) => z[1] === n.n) || G.d[0]
      : G.p[n.p].find((z) => n.n <= z[2]) || G.p[n.p][G.p[n.p].length - 1];
    const S = G.get(Z[0]);
    // 4.5 Its loop, and how its volume goes: up, stay, down.
    const y = S.y;
    const hi = S[4];
    const ll = hi - S[3];
    const at = max(0.002, Z[5]);
    const ho = Z[6];
    const dc = max(0.01, Z[7]);
    const su = Z[8];
    const rel = max(0.03, min(1.2, Z[9]));
    // 4.6 How fast to go through the sound, to get the right pitch.
    const f0 = (2 ** ((n.n - (dr ? n.n : Z[3])) / 12) * S[2]) / sr;
    // 4.7 How loud, left and right, and in the room.
    const vol = Z[4] * n.v * n.v * (dr ? 1.15 : 1);
    const a = ((dr ? 0.5 + (n.a - 0.5) * 0.6 : n.a) * PI) / 2;
    const gl = vol * cos(a);
    const gr = vol * sin(a);
    const wet = vol * (dr ? 0.1 : 0.22);
    // 4.8 When does it end?
    const h = dr && !ll ? 9 : max(0.03, n.e - n.t);
    const off = min(N, s0 + Math.round(h * sr));
    const bn = !dr && m.bend[n.c].length ? m.bend[n.c] : null;
    const lnd = Math.log(0.0001) / dc;
    const env = (u) => (u < at ? u / at : u < at + ho ? 1 : max(su, Math.exp((u - at - ho) * lnd * 0.75)));
    // 4.9 Add the note, in blocks of 64 samples.
    let bi = 0;
    let ph = 0;
    let e = 0;
    let f = f0;
    for (let i = s0; i < N;) {
      // 4.9.1 The volume at the end of this block.
      const t = (i - s0) / sr;
      const z = min(N, i + BL);
      let e2 = env((z - s0) / sr);
      // 4.9.2 After the end it dies out.
      if (i >= off) {
        if (Math.exp((-(i - off) / sr / rel) * 5) < 0.002) break;
        e2 *= Math.exp((-(z - off) / sr / rel) * 5);
      }
      // 4.9.3 You can't hear it any more.
      if (e2 < 0.0004 && t > at + ho + 0.05 && su < 0.0005) break;
      // 4.9.4 Bend the pitch.
      if (bn) {
        const T = t + n.t;
        while (bi + 1 < bn.length && bn[bi + 1][0] <= T) {
          bi++;
        }
        f = bn[bi][0] <= T ? f0 * 2 ** (bn[bi][1] / 12) : f0;
      }
      const st = (e2 - e) / (z - i);
      let dead = 0;
      // 4.9.5 Add the samples.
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
        if (ll) {
          while (ph >= hi) {
            ph -= ll;
          }
        }
      }
      // 4.9.6 The sound is over.
      if (dead) break;
    }
  }
  // 5. A room, so that it sounds less dry: six delays, then two that smear it out.
  prog?.(0.95);
  await nap();
  const comb = [1116, 1188, 1277, 1356, 1422, 1491].map((k) => ({
    b: new Float32Array(Math.round((k * sr) / 44100)),
    i: 0,
    z: 0,
  }));
  const ap = [556, 441].map((k) => ({ b: new Float32Array(Math.round((k * sr) / 44100)), i: 0 }));
  // 6. Send every sample through it.
  for (let i = 0; i < N; i++) {
    const x = wl[i] * 0.35;
    let a = 0;
    let b = 0;
    for (let k = 0; k < 6; k++) {
      const q = comb[k];
      const y = q.b[q.i];
      q.z = y * 0.75 + q.z * 0.25;
      q.b[q.i] = x + q.z * 0.76;
      if (++q.i >= q.b.length) q.i = 0;
      if (k & 1) {
        b += y;
      } else {
        a += y;
      }
    }
    for (let k = 0; k < 2; k++) {
      const q = ap[k];
      const y = q.b[q.i];
      const v = k ? b : a;
      const o = y - v * 0.5;
      q.b[q.i] = v + y * 0.5;
      if (++q.i >= q.b.length) q.i = 0;
      if (k) {
        b = o;
      } else {
        a = o;
      }
    }
    l[i] += a;
    r[i] += b;
  }
  // 7. Make all songs equally loud, and bend the peaks.
  let pk = 0;
  let rm = 0;
  for (let i = 0; i < N; i++) {
    pk = max(pk, abs(l[i]), abs(r[i]));
  }
  for (let i = 0; i < N; i += 7) {
    rm += l[i] * l[i];
  }
  rm = Math.sqrt(rm / (N / 7)) || 1e-3;
  const v = min(3 / (pk || 1), 0.17 / rm);
  for (let i = 0; i < N; i++) {
    l[i] = Math.tanh(l[i] * v) * 0.95;
    r[i] = Math.tanh(r[i] * v) * 0.95;
  }
  // 8. The sound, the beats, and the notes with how much each instrument matters.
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

// The beats in the file can be twice too fast or too slow. Try them all: as they are, every second
// one, and twice as many.
function midiBeat(bt, hits) {
  // 1. Helpers for that.
  const two = (o) => bt.filter((_, i) => i % 2 === o);
  const fill = () => bt.flatMap((t, i) => (i + 1 < bt.length ? [t, (t + bt[i + 1]) / 2] : [t]));
  return [bt, two(0), two(1), fill()]
    .map((b, i) => {
      // 1.1 Too few beats.
      if (b.length < 24) return { v: -99 };
      // 1.2 Points: are the notes on the beat, and is it a normal tempo?
      const g = b
        .slice(1)
        .map((t, k) => t - b[k])
        .sort((x, y) => x - y);
      const m = 60 / g[g.length >> 1];
      const G = notesOnBeats(b, hits);
      return {
        bt: b,
        G,
        v:
          pulseOf(G) * 2 +
          G.fit * 2 +
          (m >= 78 && m <= 152 ? 0.9 : 0) -
          (m < 66 || m > 176 ? 3 : 0) -
          (i === 2 ? 0.8 : 0),
      };
    })
    .sort((x, y) => y.v - x.v)[0];
}
