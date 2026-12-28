/*
  How the ground and the lines of the page move: slow waves on the music, and
  ripples that start where a step was hit.
*/

// The height of the ground.
const GROUND_Y = 470;

// How high the ripples are at x. It is asked hundreds of times per picture, so the answers are kept in
// a table.
const rippleAt = (x) => {
  // 1. No ripples.
  if (!pic.s.rip.length) return 0;
  // 2. Look it up; work out the two values around it if they are not there yet.
  const i = (x + 2400) / 5;
  const j = Math.floor(i);
  if (j < 0 || j > 1597) return countRipple(x);
  if (pic.waveTable[j] > 1e9) pic.waveTable[j] = countRipple(j * 5 - 2400);
  if (pic.waveTable[j + 1] > 1e9) pic.waveTable[j + 1] = countRipple(j * 5 - 2395);
  // 3. And go between them.
  return pic.waveTable[j] + (pic.waveTable[j + 1] - pic.waveTable[j]) * (i - j);
};

// Adds up all ripples at x.
const countRipple = (x) => {
  // 1. Each ripple moves out from its start and gets smaller.
  let v = 0;
  for (const q of pic.s.rip) {
    const u = pic.time - q.t;
    const d = abs(x - q.x);
    v +=
      q.a *
      Math.exp(-u * (q.j ? 5 : 3)) *
      sin(q.j ? u * 50 - d * 0.06 : u * 21 - d * 0.014) *
      Math.exp(-d / (200 + 1100 * u));
  }
  return v;
};

// The wave of the lines of the paper.
const wavy_line = (x, y, A) =>
  sin(x * 0.009 + (pic.dance * PI) / 2 + y * 0.021) * A +
  sin(x * 0.022 - (pic.dance * PI) / 4 + y * 0.05) * A * 0.5;

// How far the ground is from its normal height at x.
const groundWave = (x) =>
  pic.calm *
  (rippleAt(x) * (18 + 44 * pic.wave) +
    pic.wave * 27 * sin(x * 0.0095 + (pic.dance * PI) / 2) +
    pic.wave * pic.wave * 13 * sin(x * 0.024 - pic.dance * PI));
