/*
  Lets you hear a song while it is still being loaded: the first seconds are
  played as soon as they are there, and later the complete sound takes over.
*/

// What is being played this way.
let earlySound = null;

// Is the player still looking at this song?
const stillWanted = (k) =>
  mode === 'levels' &&
  ac &&
  ac.state === 'running' &&
  playWhenReady !== k &&
  chosenSong()?.key === k &&
  !(run?.kind === 'prev' && run.song?.sid === k);

// Starts a new one; `from` is where in the song.
function startEarly(key, from = 0) {
  // 1. Fade out what is playing.
  newMusicOutput(0.75, 0.16);
  const g = ac.createGain();
  g.gain.value = 0.85;
  g.connect(B.all);
  // 2. The dog walks on without music of his own.
  if (run?.demo) {
    goSilent(run);
    run.mh = 0.22;
    run.dmg = 0;
  }
  return (earlySound = { key, g, t0: ac.currentTime + 0.05 - from, src: null });
}

// Plays a piece that starts at second `at`.
function playPiece(key, l, r, at, sr) {
  // 1. The first piece: may we begin?
  if (earlySound?.key !== key) {
    if (at > 0 || !stillWanted(key)) return;
    startEarly(key);
  }
  // 2. Put it in a buffer.
  const b = ac.createBuffer(2, l.length, sr);
  const s = ac.createBufferSource();
  const w = earlySound.t0 + at;
  const n = ac.currentTime;
  b.copyToChannel(l, 0);
  b.copyToChannel(r, 1);
  // 3. Too late for this piece.
  if (n > w + b.duration - 0.05) return;
  // 4. Plan it.
  s.buffer = b;
  s.connect(earlySound.g);
  s.start(max(w, n), max(0, n - w));
  toast('');
}

// The whole sound is ready. `part` tells if pieces of it are playing already.
function playWhole(key, buf, part) {
  // 1. Nothing was playing yet: begin somewhere in the song.
  if (earlySound?.key !== key) {
    if (!stillWanted(key)) return;
    startEarly(key, part ? 0 : min(16, buf.duration / 4));
  }
  // 2. Where should it be now?
  const o = earlySound.g;
  const g = ac.createGain();
  const n = ac.currentTime + 0.03;
  const p = n - earlySound.t0;
  if (p > buf.duration - 0.1) return;
  // 3. Start it there.
  const s = ac.createBufferSource();
  s.buffer = buf;
  s.connect(g);
  g.connect(B.all);
  // 4. Slide from the pieces to the whole.
  g.gain.setValueAtTime(earlySound.used ? 0 : 0.85, n);
  if (earlySound.used) {
    g.gain.linearRampToValueAtTime(0.85, n + 0.06);
    o.gain.setValueAtTime(0.85, n);
    o.gain.linearRampToValueAtTime(0, n + 0.06);
    earlySound.src?.stop(n + 0.1);
  }
  s.start(max(n, earlySound.t0), max(0, p));
  // 5. From now on this one plays.
  earlySound.g = g;
  earlySound.src = s;
  earlySound.used = 1;
  toast('');
}
