/*
  The way from a sound to the speakers. Everything goes through `out`, then a
  compressor (so that loud moments don't crackle), then the volume of the
  player. Here are also the tiny instruments for effects: a tone and a hiss.
*/

// The audio context, the main output, one second of noise, and the output of the band.
let ac;
let out;
let noiseBuffer;
let B = null;

// Starts the sound, or wakes it up. Browsers only allow this after a press.
function audio() {
  // 1. Start loading the helper that opens song files, in the background.
  engine.start().catch(() => {});
  // 2. The first time: make the audio context and connect everything.
  if (!ac) {
    ac = new (window.AudioContext || webkitAudioContext)({ latencyHint: 'interactive' });
    wireAudio();
  }
  // 3. Wake it up when the browser put it to sleep.
  if (ac.state !== 'running' && !paused) ac.resume().catch(() => {});
}
let masterGain;

// The volume as the ear hears it: half on the slider should sound half as loud.
const masterVolume = () => ((opt.vol ?? 100) / 100) ** 1.8;

// Connects the parts once: output, compressor, volume, speakers.
function wireAudio() {
  // 1. The main output, a bit below full.
  out = ac.createGain();
  out.gain.value = 0.8;
  // 2. A compressor that catches the peaks.
  const k = ac.createDynamicsCompressor();
  k.threshold.value = -11;
  k.ratio.value = 4;
  k.attack.value = 0.004;
  k.release.value = 0.16;
  // 3. The volume of the player comes last.
  const fin = (masterGain = ac.createGain());
  fin.gain.value = 0.82 * masterVolume();
  out.connect(k);
  k.connect(fin);
  fin.connect(ac.destination);
  // 4. Make one second of noise; all the hiss sounds are cut from it.
  const n = ac.sampleRate;
  noiseBuffer = ac.createBuffer(1, n, n);
  const d = noiseBuffer.getChannelData(0);
  for (let i = 0; i < n; i++) {
    d[i] = Math.random() * 2 - 1;
  }
  // 5. Make an output for the band.
  newMusicOutput(1);
}

// Gives the music a new output with volume v. The old one fades out in f seconds, so that songs never
// cut each other off with a click.
function newMusicOutput(v, f = 0.03) {
  // 1. A new song starts, so forget the sound of an earlier one.
  if (typeof earlySound !== 'undefined') earlySound = null;
  // 2. Fade the old music out and stop it.
  if (B) {
    const o = B;
    // 2.1 Turn its volume down.
    o.all.gain.cancelScheduledValues(ac.currentTime);
    o.all.gain.setTargetAtTime(0, ac.currentTime, f);
    // 2.2 Stop everything that plays through it, a moment later.
    for (const s of [o.src, ...o.srcs]) {
      try {
        s?.stop(ac.currentTime + f * 6);
      } catch {}
    }
    // 2.3 Unplug it when it is silent.
    setTimeout(() => o.all.disconnect(), f * 6000 + 200);
  }
  // 3. A small helper: a volume knob that is connected to something.
  const g = (x, to) => {
    // 3.1 Make it, set it, connect it.
    const n = ac.createGain();
    n.gain.value = x;
    n.connect(to);
    return n;
  };
  // 4. The new output; with a long fade it comes up slowly.
  const all = g(v, out);
  if (f > 0.1) {
    all.gain.setValueAtTime(0, ac.currentTime);
    all.gain.setTargetAtTime(v, ac.currentTime, f * 0.7);
  }
  // 5. From now on the music plays through this.
  B = { all, d: g(0.9, all), srcs: [] };
}

// The frequency of a note number (69 = A = 440 Hz).
const noteToHz = (m) => 440 * 2 ** ((m - 69) / 12);

// A volume that jumps up and dies out in d seconds.
function envelope(t, d, v, to = out) {
  // 1. Start at (almost) silence, go up in 4 ms, then fall.
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(v, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  g.connect(to);
  return g;
}

// A plain wave: type, frequency, start, end.
function playWave(ty, f, t, e, to, det = 0) {
  // 1. Make it, set it, connect it.
  const o = ac.createOscillator();
  o.type = ty;
  o.frequency.setValueAtTime(f, t);
  o.detune.value = det;
  o.connect(to);
  // 2. Play it from t until e.
  o.start(t);
  o.stop(e);
  return o;
}

// A filter: type, frequency, sharpness.
function makeFilter(ty, f, q, to) {
  // 1. Make it, set it, connect it.
  const n = ac.createBiquadFilter();
  n.type = ty;
  n.frequency.value = f;
  n.Q.value = q;
  n.connect(to);
  return n;
}

// Plays one beep. With f2 it slides to that frequency.
function tone(f, t, d, v = 0.2, ty = 'triangle', f2, to = out) {
  // 1. Never plan a sound in the past.
  t = max(t, ac.currentTime);
  // 2. A wave with a volume that dies out.
  const o = playWave(ty, f, t, t + d + 0.03, envelope(t, d, v, to));
  // 3. Slide, if asked.
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
}

// Plays a bit of noise through a filter: a puff, a tick, a splash.
function noiseHit(t, d, v, f, ty = 'highpass', to = out, q = 1) {
  // 1. Never plan a sound in the past.
  t = max(t, ac.currentTime);
  // 2. Take the second of noise and loop it.
  const s = ac.createBufferSource();
  s.buffer = noiseBuffer;
  s.loop = true;
  // 3. Send it through the filter and the volume.
  s.connect(makeFilter(ty, f, q, envelope(t, d, v, to)));
  // 4. Start somewhere random, so that no two puffs are the same.
  s.start(t, Math.random() * 0.5);
  s.stop(t + d + 0.03);
}
