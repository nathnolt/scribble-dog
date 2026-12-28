/*
  What the game can ask: open a song, or move the beat to where the player
  presses.
*/

// What we know about the last songs, for retap().
const lastSongs = new Map();

// The answer without functions, because those can't be sent to another thread.
const withoutFunctions = (a) => {
  const { loud, retap, grid, hit, make, ...o } = a;
  return { ...o, lo: a.bt.map((t) => loud(t)) };
};

// Opens a song.
async function load(q, prog, stop, part) {
  let m = null;
  let x;
  if (q.kind === 'pcm') {
    // 1.A A recording: the browser has unpacked it already. Mix left and right.
    x = q.ch[0];
    if (q.ch[1]) {
      for (let i = 0, y = q.ch[1]; i < x.length; i++) {
        x[i] = (x[i] + y[i]) / 2;
      }
    }
  } else {
    // 1.B Tracker music or MIDI: make the sound first.
    m = await (q.kind === 'midi' ? renderMidi : renderMod)(q.raw, q.sr, prog, stop, part);
    // 1.B.1 No longer needed.
    if (!m || stop()) return null;
    x = new Float32Array(m.l.length);
    for (let i = 0; i < x.length; i++) {
      x[i] = (m.l[i] + m.r[i]) / 2;
    }
  }
  // 2. The answer so far.
  const out = { l: m?.l, r: m?.r, title: m?.title, artist: m?.artist };
  // 3. We knew the beat already.
  if (q.known) return out;
  // 4. Find the beat.
  prog('beat');
  await nap();
  if (stop()) return null;
  let a = findBeat(x, q.sr);
  // 5. For files with notes we can do better than listening.
  if (a && m) {
    const midi = q.kind === 'midi';
    // 5.1 The beat in the file.
    let g = midi ? midiBeat(m.bt, m.hits) : modBeat(a, m.rows, m.hits);
    let solved = 0;
    // 5.2 When that doesn't fit the notes, find it from the notes.
    const ear = notesOnBeats(a.bt, m.hits).fit;
    if (midi && !(g?.G?.fit >= 0.85)) {
      const s = solveBeat(m.hits);
      if (s && (a.conf < 0.6 || abs(s.b / a.bpm - 1) < 0.03)) {
        g = s;
        solved = 1;
      }
    }
    // 5.3 Use it, if it is not worse than what we heard.
    if (g?.bt && (solved || g.G.fit >= 0.8 || g.G.fit >= ear - 0.05)) {
      const e = a.grid(g.bt);
      const cf = a.conf;
      if (e) a = solved ? { ...e, conf: cf } : { ...e, exact: 1 };
    }
    // 5.4 And use the notes themselves to see where steps can be.
    a = withNotes(a, m.hits);
  }
  // 6. No beat found.
  if (!a || a.bt.length < 24) throw 1;
  // 7. Remember it, for 24 songs at most.
  lastSongs.set(q.key, a);
  if (lastSongs.size > 24) lastSongs.delete(lastSongs.keys().next().value);
  return { ...out, a: withoutFunctions(a) };
}

// The player pressed along with the beat.
function retap(key, taps) {
  // 1. Listen again around his presses.
  const a = lastSongs.get(key);
  const n = a && a.retap(taps);
  if (!n) return null;
  // 2. Remember the new beat.
  const w = withNotes({ ...n, notes: 0, exact: 0 }, a.hits);
  lastSongs.set(key, w);
  return withoutFunctions(w);
}
