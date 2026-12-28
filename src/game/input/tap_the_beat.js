/*
  "Tap the beat": when the game has the beat wrong, you press along with 16
  beats, and it looks for the beat again near your presses.
*/

// What was pressed so far (null = we are not doing this).
let tapping = null;

// Starts it.
async function startTapping() {
  audio();
  // 1. Only with a song that is ready, and with sound.
  if (!track || chosenSong()?.key !== track.sid) return toast('Wait until the song has loaded');
  if (ac.state !== 'running') return toast('Click the page once to switch the sound on');
  // 2. Start the clock.
  newMusicOutput(1);
  frozen = ac.currentTime;
  clockOffset = null;
  // 3. Start the song where it gets loud.
  const s = ac.createBufferSource();
  const q = track.lo.findIndex((v) => v > track.lo[track.lo.length >> 1] * 0.7);
  const o = max(0, track.bt[max(0, q)] - 1);
  s.buffer = track.buf;
  s.connect(B.all);
  const t0 = ac.currentTime + 0.3;
  s.start(t0, o);
  B.src = s;
  // 4. Remember when it began.
  tapping = { t0, o, t: [] };
  mode = 'tap';
  hideMenu();
}

// One press.
async function tapBeat() {
  // 1. Where in the song was it?
  tapping.t.push(musicTime() - soundLatency() - opt.off / 1000 - tapping.t0 + tapping.o);
  // 2. Not enough yet.
  if (tapping.t.length < 16) return;
  // 3. Enough: go back to the menu and let the engine listen again.
  const T = tapping.t;
  const id = track.sid;
  tapping = null;
  clearStage();
  showLevels();
  toast('Listening again…', 0);
  const n = await engine.retap(id, T).catch(() => null);
  // 4. Use the new beat.
  if (n && track?.sid === id) {
    beatCache[id] = n;
    track = { ...track, ...n };
    if (mode === 'levels') drawMenu();
  }
  toast(
    n ? `Got it: ${Math.round(n.bpm)} beats a minute` : 'That did not work, try again and press steadily',
    5000,
  );
}

// The screen for it.
function drawTapping() {
  // 1. The text.
  fillGradient('#3a2c34', '#1b1418');
  drawText('Press on every beat you hear', 640, 110, 46, '#fff');
  drawText(
    'Any arrow. ' + (16 - tapping.t.length) + ' to go.',
    640,
    170,
    28,
    '#d3c6cc',
    'center',
    'Outfit,sans-serif',
  );
  // 2. A circle that gets bigger with each press, and 16 dots.
  const p = clamp(
    1 - (musicTime() - soundLatency() - tapping.t0 + tapping.o - (tapping.t[tapping.t.length - 1] ?? -9)) * 3,
  );
  fillEllipse(640, 400, 130 + p * 30, 130 + p * 30, '#ffd23f');
  drawAnyArrow(640, 400, 100, INK);
  for (let i = 0; i < 16; i++) {
    fillEllipse(415 + i * 30, 590, 9, 9, i < tapping.t.length ? '#ffd23f' : '#5b4852');
  }
}
