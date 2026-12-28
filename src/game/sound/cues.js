/*
  A few very short sounds that several files use.
*/

// Three high notes, quickly after each other: something good happened.
const shine = (t) => [84, 88, 91].forEach((m, i) => tone(noteToHz(m), t + i * 0.035, 0.14, 0.07, 'sine'));

// One drum kick.
const kickSound = (t, v = 0.6) => tone(150, t, 0.17, v, 'sine', 42);

// One tick, as in counting in.
const tickSound = (t, v = 1) => {
  // 1. The tone of the tick, with a bit of noise on top.
  tone(1750, t, 0.03, 0.16 * v, 'triangle', 1500, B.d);
  noiseHit(t, 0.02, 0.1 * v, 2500, 'bandpass', B.d);
};
