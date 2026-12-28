/*
  Two small helpers for a new pad: set up the arrows by pressing them one by
  one, and measure how late the sound comes by pressing along with a beat.
*/

// What was pressed so far, for the arrows and for the beat (null = not busy).
let padSetup = null;
let measuring = null;

// What to press, in order.
const PAD_SETUP_STEPS = [
  ['L', 'Press ◀ left'], ['D', 'Press ▼ down'], ['U', 'Press ▲ up'], ['R', 'Press ▶ right'],
  ['back', 'A button for Back'], ['start', 'A button for Start'],
];

// Hides the menu.
function hideMenu() {
  showMenu(0);
  $('esc').textContent = 'Cancel (Esc)';
  document.activeElement?.blur();
}

// Starts setting up the arrows.
function startPadSetup() {
  // 1. The first one.
  toast('');
  padSetup = { i: 0, m: {} };
  mode = 'wiz';
  hideMenu();
}

// A button was pressed.
function padSetupPress(id) {
  // 1. Stop.
  if (id === 'Escape' && padSetup.i < 4) {
    padSetup = null;
    clearStage();
    showSettings();
    return;
  }
  // 2. This one was used already. At the optional ones that means: done.
  if (padSetup.m[id]) {
    if (padSetup.i >= 4) endPadSetup();
    return;
  }
  // 3. Remember it.
  padSetup.m[id] = PAD_SETUP_STEPS[padSetup.i][0];
  if (padSetup.i < 4) flash[padSetup.i] = now();
  // 4. On to the next one.
  if (++padSetup.i >= PAD_SETUP_STEPS.length) endPadSetup();
}

// Saves the buttons.
function endPadSetup() {
  // 1. Replace what they did before.
  for (const k in padSetup.m) {
    delete buttons[k];
  }
  Object.assign(buttons, padSetup.m);
  saveButtons();
  // 2. Back to the menu.
  padSetup = null;
  clearStage();
  showSettings();
  toast('Done. You can change every button one by one in the list.');
}

// Starts measuring.
async function startMeasuring() {
  // 1. We need sound.
  audio();
  await Promise.race([ac.resume(), new Promise((r) => setTimeout(r, 400))]).catch(() => {});
  if (ac.state !== 'running') {
    toast('Click the page once to switch the sound on');
    return;
  }
  // 2. Start the clock.
  newMusicOutput(1);
  frozen = ac.currentTime;
  clockOffset = null;
  // 3. Plan 20 beats.
  measuring = { t0: ac.currentTime + 0.4, e: [] };
  for (let i = 0; i < 20; i++) {
    const t = measuring.t0 + i * 0.6;
    tone(150, t, 0.17, 0.6, 'sine', 42, B.d);
    tone(i % 4 ? 900 : 1300, t, 0.06, 0.3, 'square', 0, B.d);
  }
  mode = 'cal';
  hideMenu();
}

// One press: how far from the beat was it?
function measurePress() {
  const t = (musicTime() - soundLatency() - measuring.t0) / 0.6;
  const i = Math.round(t);
  // 1. The first four beats are for listening.
  if (i >= 4 && i < 20) measuring.e.push((t - i) * 600);
}

// Uses the middle of all presses.
function endMeasuring() {
  // 1. Sort them, and stop.
  const e = measuring.e.sort((a, b) => a - b);
  measuring = null;
  clearStage();
  // 2. With enough presses: save it.
  if (e.length >= 6) {
    opt.off = clamp(Math.round(e[e.length >> 1] / 5) * 5, -150, 250);
    save('opt', opt);
  }
  showSettings();
  toast(
    e.length >= 6
      ? `Timing offset set to ${opt.off} ms`
      : 'Not enough presses to measure. Try again and press on every beat.',
  );
}

// The screen for setting up the arrows.
function drawPadSetup() {
  // 1. The text, and the pad with the arrow that blinks.
  fillGradient('#3a2c34', '#1b1418');
  drawText(PAD_SETUP_STEPS[padSetup.i][1], 640, 110, 46, '#fff');
  drawText(
    padSetup.i < 4 ? 'Press each one once.' : 'Optional. Press any arrow to finish.',
    640,
    170,
    28,
    '#d3c6cc',
    'center',
    'Outfit,sans-serif',
  );
  drawPad(640, 430, 118, (d) =>
    (d === padSetup.i && sin(now() * 7) > -0.3) || (padSetup.i >= 4 && litNow(d)) ? 1 : 0,
  );
}

// The screen for measuring.
function drawMeasuring() {
  // 1. On which beat are we?
  const t = (musicTime() - soundLatency() - measuring.t0) / 0.6;
  const p = 1 - (((t % 1) + 1) % 1);
  // 2. The text and the circle that beats.
  fillGradient('#3a2c34', '#1b1418');
  drawText(t < 3.5 ? 'Listen first' : 'Press on every beat', 640, 110, 46, '#fff');
  drawText(
    'Any arrow. ' + measuring.e.length + ' presses measured.',
    640,
    170,
    28,
    '#d3c6cc',
    'center',
    'Outfit,sans-serif',
  );
  fillEllipse(640, 420, 130 + p * 40, 130 + p * 40, '#ffd23f');
  drawAnyArrow(640, 420, 100, INK);
  // 3. That was the last one.
  if (t > 20) endMeasuring();
}
