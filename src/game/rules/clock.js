/*
  The clock of the music. Everything in the game follows this clock and not the
  clock of the screen, because the steps have to fit what you hear.
*/

// The difference between the two clocks, and the last time we gave.
let clockOffset = null;
let frozen = 0;

// The time of the music, in seconds. The clock of the sound card jumps a little; this makes it smooth.
function musicTime() {
  // 1. The time of the computer, which is smooth.
  const p = now();
  // 2. The sound is paused, so time stands still.
  if (!ac || ac.state !== 'running') {
    clockOffset = null;
    return frozen;
  }
  // 3. The difference with the sound card right now.
  const raw = ac.currentTime - p;
  if (clockOffset === null || abs(raw - clockOffset) > 0.06) {
    // 4.A Far off: jump to it.
    clockOffset = raw;
  } else {
    // 4.B Otherwise move there slowly; nobody sees that.
    clockOffset += (raw - clockOffset) * 0.03;
  }
  return (frozen = p + clockOffset);
}

// How long it takes before a sound comes out of the speakers (longer on Bluetooth).
let smoothLatency;

// Reads that delay and smooths it, because browsers report it with small jumps.
const soundLatency = () => {
  // 1. What the browser says, but never more than 0.3 seconds.
  const v = clamp(ac.outputLatency || ac.baseLatency || 0, 0, 0.3);
  // 2. A big change: take it over at once.
  if (smoothLatency === undefined || abs(v - smoothLatency) > 0.05) smoothLatency = v;
  // 3. Otherwise move there slowly.
  return (smoothLatency += (v - smoothLatency) * 0.004);
};

// Names of the timing settings.
const WINDOW_NAMES = ['Normal', 'Strict', 'Very strict', 'Relaxed'];

// The timing windows in seconds: how far from the beat you can be for Perfect, Great and Good. The
// first row is 45, 90 and 135 ms.
const TIMING_WINDOWS = [[0.045, 0.09, 0.135], [0.038, 0.076, 0.113], [0.03, 0.06, 0.09], [0.067, 0.135, 0.2]];

// The windows for the setting of the player.
const timingWindow = () => TIMING_WINDOWS[opt.tight] || TIMING_WINDOWS[0];

// How much time there may be between the two feet of a jump; more for two different arrows.
const jumpWindow = (n) => (n.pair ? 0.26 : 0.17);

// A beat so far away that it never comes.
const NEVER = 1e9;
