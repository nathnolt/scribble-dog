/*
  Playing in the song lab, and measuring how loud the sound is.
*/

// A sound is ready: measure it for the graph.
function labSound(b) {
  // 1. The button works now.
  lab.buf = b;
  lab.q('[data-a=play]').textContent = '▶ Play';
  lab.len = b.duration;
  // 2. Go through it in pieces of 256 samples.
  const x = b.getChannelData(0);
  const y = b.numberOfChannels > 1 ? b.getChannelData(1) : x;
  const H = 256;
  const n = Math.floor(x.length / H);
  const pk = new Float32Array(n);
  const at = new Float32Array(n);
  let hp = 0;
  let lv = 0;
  let mx = 0.01;
  let ma = 1e-6;
  const fps = b.sampleRate / H;
  const L = new Float32Array(n);
  // 3. For each piece: the highest peak, and the strength of the high notes.
  for (let i = 0; i < n; i++) {
    let m = 0;
    let e = 0;
    for (let j = i * H, z = j + H; j < z; j++) {
      const v = (x[j] + y[j]) / 2;
      const a = v < 0 ? -v : v;
      if (a > m) m = a;
      const h = v - hp;
      hp = v;
      e += h * h;
    }
    // 3.1 Keep that.
    pk[i] = m;
    if (m > mx) mx = m;
    L[i] = Math.log(1 + (3e3 * e) / H);
  }
  // 4. Where it suddenly gets stronger, a note begins.
  for (let i = 3; i < n; i++) {
    const v = Math.max(0, (L[i] + L[i - 1] - L[i - 2] - L[i - 3]) / 2);
    at[i] = v;
    if (v > ma) ma = v;
  }
  // 5. Remember it.
  lab.snd = { pk, at, fps, mx, ma };
  void lv;
}

// Where in the song are we?
const labNow = () =>
  lab.on ? clamp(lab.p0 + (musicTime() - soundLatency() - lab.t0) * lab.rate, 0, lab.len) : lab.pos;

// Starts playing from the place where we are.
function labPlay() {
  // 1. It plays already.
  if (lab.on) return;
  // 2. The sound isn't there yet: start when it is.
  if (!lab.buf) {
    lab.want = 1;
    return;
  }
  audio();
  // 3. At the end: start again.
  if (lab.pos >= lab.len - 0.05) lab.pos = 0;
  // 4. Play it at the chosen speed.
  const s = ac.createBufferSource();
  const g = ac.createGain();
  g.gain.value = 0.85;
  s.buffer = lab.buf;
  s.playbackRate.value = lab.rate;
  s.connect(g);
  newMusicOutput(1);
  g.connect(B.all);
  // 5. Start the clock of the music.
  frozen = ac.currentTime;
  clockOffset = null;
  lab.t0 = ac.currentTime + 0.08;
  lab.p0 = lab.pos;
  s.start(lab.t0, lab.pos);
  lab.src = s;
  // 6. Remember that we play.
  lab.on = 1;
  lab.sk = lab.pos - 0.001;
  lab.hold = 0;
  // 7. The end of the song.
  s.onended = () => {
    if (lab?.src === s && lab.on) labStop();
  };
  lab.q('[data-a=play]').textContent = '❚❚ Pause';
}

// Stops playing.
function labStop() {
  // 1. Forget that we were waiting for the sound.
  if (lab) lab.want = 0;
  if (!lab?.on) return;
  // 2. Remember where we were.
  lab.pos = labNow();
  lab.on = 0;
  // 3. Stop the sound.
  try {
    lab.src.stop();
  } catch {}
  newMusicOutput(1);
  lab.q('[data-a=play]').textContent = '▶ Play';
}
