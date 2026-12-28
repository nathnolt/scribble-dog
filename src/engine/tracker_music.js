/*
  Tracker music: files from music programs of the eighties and nineties (.mod,
  .xm, .it, .s3m). They hold short sounds plus a table that says when to play
  them. The library libopenmpt plays them; this file asks it for the sound and
  writes down at which rows of the table there are notes. The beat follows from
  that, so nothing has to be guessed.
*/

// The library, once it was started.
let library = null;

// Starts the library.
const startLibrary = () =>
  (library ||= (async () => {
    // 1. Unpack it. When it fails, tell it at once.
    const w = await unpack('mptw');
    let bad;
    const fail = new Promise((_, j) => (bad = j));
    return Promise.race([
      fail,
      libopenmpt({
        print() {},
        printErr() {},
        instantiateWasm: (info, ok) => {
          // 1. Our own way to start it, because the file is packed.
          WebAssembly.instantiate(w, info).then((r) => ok(r.instance), bad);
        },
      }),
    ]);
  })().catch((e) => {
    // 2. Try again next time.
    library = null;
    throw e;
  }));

// Turns a file into sound. prog() tells how far we are, stop() tells if it is no longer needed, part()
// gets the first pieces so that you can hear them early.
async function renderMod(raw, sr, prog, stop, part) {
  // 1. For the pieces: how much was sent, and how loud.
  let sent = 0;
  let v0 = 0;
  // 2. Give the file to the library.
  const M = await startLibrary();
  const u = new Uint8Array(raw);
  const f = M._malloc(u.length);
  M.HEAPU8.set(u, f);
  const m = M._openmpt_module_create_from_memory(f, u.length, 0, 0, 0);
  M._free(f);
  // 3. It can't read it.
  if (!m) throw 2;
  // 4. Room for 128 samples at a time, left and right.
  const n = 128;
  const a = M._malloc(n * 4);
  const b = M._malloc(n * 4);
  // 5. tag() reads the title or the artist.
  const tag = (k) => {
    // 5.1 Hand over the name of the field ...
    const p = M._malloc(k.length + 1);
    for (let i = 0; i <= k.length; i++) {
      M.HEAPU8[p + i] = k.charCodeAt(i) || 0;
    }
    // 5.2 ... and read what comes back.
    const s = M.UTF8ToString(M._openmpt_module_get_metadata(m, p));
    M._free(p);
    return s.trim();
  };
  // 6. Whatever happens: clean up at the end.
  try {
    // 6.1 Play it once, a bit narrower than full stereo.
    M._openmpt_module_set_repeat_count(m, 0);
    M._openmpt_module_set_render_param(m, 2, 70);
    // 6.2 At most five minutes.
    const dur = min(300, M._openmpt_module_get_duration_seconds(m));
    const cap = Math.ceil((dur + 3) * sr);
    const l = new Float32Array(cap);
    const r = new Float32Array(cap);
    // 6.3 rows = when each row of the table starts, hits = when there are notes, and how many.
    const rows = [];
    const hits = [];
    const nt = new Map();
    const nc = M._openmpt_module_get_num_channels(m);
    let i = 0;
    let last = '';
    let c = 0;
    // 6.4 Go through the song in small steps.
    while (i + n <= cap) {
      // 6.4.1 The next 128 samples.
      const g = M._openmpt_module_read_float_stereo(m, sr, n, a, b);
      if (!g) break;
      const H = M.HEAPF32;
      // 6.4.2 Keep them.
      l.set(H.subarray(a >> 2, (a >> 2) + g), i);
      r.set(H.subarray(b >> 2, (b >> 2) + g), i);
      // 6.4.3 Where in the table are we?
      const o = M._openmpt_module_get_current_order(m);
      const w = M._openmpt_module_get_current_row(m);
      const k = o + '.' + w;
      // 6.4.4 A new row.
      if (k !== last) {
        last = k;
        const pt = M._openmpt_module_get_current_pattern(m);
        // 6.4.4.1 Write down when it starts.
        rows.push([i / sr, w, pt]);
        // 6.4.4.2 How many notes are on it? Remember that, because patterns are played more than once.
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
      // 6.4.5 Send a piece: the first after two seconds, then every six.
      if (part && i - sent >= sr * (sent ? 6 : 2)) {
        // 6.4.5.1 The loudness is decided once, by the first piece.
        if (!v0) {
          let k0 = 0.05;
          for (let k = 0; k < i; k++) {
            k0 = max(k0, abs(l[k]), abs(r[k]));
          }
          v0 = min(1.2, 0.65 / k0);
        }
        part(
          l.slice(sent, i).map((v) => v * v0),
          r.slice(sent, i).map((v) => v * v0),
          sent / sr,
        );
        sent = i;
      }
      // 6.4.6 Now and then: tell how far we are, and let other work go first.
      if (!(++c % 6000)) {
        prog?.(min(0.99, i / sr / dur));
        await nap();
        if (stop?.()) return null;
      }
    }
    // 6.5 Too short to play.
    if (i < sr * 12) throw 3;
    // 6.6 A soft end.
    const fd = min(i, (sr * (dur >= 300 ? 4 : 0.05)) | 0);
    for (let k = 0; k < fd; k++) {
      const v = k / fd;
      l[i - 1 - k] *= v;
      r[i - 1 - k] *= v;
    }
    // 6.7 Make it as loud as it can be.
    let pk = 0;
    for (let k = 0; k < i; k++) {
      pk = max(pk, abs(l[k]), abs(r[k]));
    }
    const v = 0.9 / (pk || 1);
    if (v < 1 || v > 1.3) {
      for (let k = 0; k < i; k++) {
        l[k] *= v;
        r[k] *= v;
      }
    }
    return {
      l: l.subarray(0, i),
      r: r.subarray(0, i),
      rows,
      hits,
      title: tag('title'),
      artist: tag('artist'),
    };
  } finally {
    // 6.8 Give the memory back.
    M._free(a);
    M._free(b);
    M._openmpt_module_destroy(m);
  }
}

// Makes a beat out of every K-th row, starting at row ph.
function rowBeats(rows, K, ph = 0) {
  // 1. How long does a beat usually take?
  const d = rows
    .slice(1)
    .map((r, i) => r[0] - rows[i][0])
    .sort((a, b) => a - b);
  const p = d[d.length >> 1] * K;
  const o = [];
  // 2. Go through the rows.
  for (const [t, r] of rows) {
    // 2.1 Not the right row.
    if ((r - ph) % K) continue;
    const q = o[o.length - 1];
    if (o.length) {
      // 2.1.1 The song jumped to another place: no double beats, and fill the holes.
      if (t - q < p * 0.45) continue;
      const n = Math.round((t - q) / p);
      if (n > 1 && n < 9) {
        for (let j = 1; j < n; j++) {
          o.push(q + ((t - q) * j) / n);
        }
      }
    }
    o.push(t);
  }
  return o;
}

// Finds out how many rows make a beat. a = what the beat finder heard.
function modBeat(a, rows, hits) {
  // 1. How long does a row take?
  const d = rows
    .slice(1)
    .map((r, i) => r[0] - rows[i][0])
    .sort((x, y) => x - y);
  const row = d[d.length >> 1];
  let bv = -1e9;
  let best = null;
  // 2. Try all numbers that make sense.
  for (const K of [2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32]) {
    for (const ph of K <= 16 && K % 2 === 0 ? [0, K >> 1] : [0]) {
      // 2.1 Only tempos that people can step to.
      if (60 / row / K < 64 || 60 / row / K > 176) continue;
      // 2.2 Make the beats, and see how fast they are.
      const bt = rowBeats(rows, K, ph);
      if (bt.length < 24) continue;
      const g = bt
        .slice(1)
        .map((t, i) => t - bt[i])
        .sort((x, y) => x - y);
      const b =
        60 / g.slice(g.length >> 2, ((g.length * 3) >> 2) + 1).reduce((x, y, _, z) => x + y / z.length, 0);
      // 2.3 Give points: does it fit what we heard, are the notes on the beat, is it a common number?
      const l = abs(Math.log2(b / a.bpm));
      const G = notesOnBeats(bt, hits);
      const v =
        a.hit(bt) * 0.25 +
        pulseOf(G) * 2.2 +
        G.fit * 1.5 +
        (l < 0.04 ? 4 * a.conf : abs(l - 1) < 0.04 ? 1 : 0) +
        (K % 5 && K % 3 ? 0.35 : 0) +
        (b >= 78 && b <= 152 ? 0.5 : 0) -
        (ph ? 2.4 : 0);
      // 2.4 Keep the best.
      if (v > bv) {
        bv = v;
        best = { bt, K, b, ph, G };
      }
    }
  }
  return best;
}
