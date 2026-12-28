/*
  Small things about walking that several files need: how fast the page moves,
  the pairs of arrows, and the colours of the crayons.
*/

// Up and down once per beat.
const bounce = (b) => abs(sin(PI * b));

// The six ways to put your feet on two arrows. The order matters: other code uses the number.
const PAIRS = [[U, R], [D, L], [U, L], [D, R], [L, R], [U, D]];

// How fast the page moves when the player chose that himself (0 = the song decides).
const chosenSpeed = () => 4.7 * (opt.spd || 0);

// The setting for the least time between two steps, in seconds (0 = the difficulty decides).
const MIN_GAPS = [0, 0.25, 0.4, 0.6, 0.9];
const GAP_NAMES = ['Auto', 'Tight', 'Normal', 'Roomy', 'Wide'];

// Where the dog walks.
const DOG_X = 290;

// Rhythms for lessons: on which beats of four there is a step.
const LESSON_RHYTHMS = {
  a: '0 2',
  b: '0 1 2',
  c: '0 1 2 3',
  d: '0 1.5 3',
  e: '0 1 1.5 2',
  f: '0 .5 1 2 3',
  g: '0 1 1.5 2 3',
  h: '0 .5 1 1.5 2 3',
  i: '0 .5 1 1.5 2 2.5 3',
};

// A "random" number that is always the same for the same i and t. This makes the lines wobble like a
// drawing.
const roughness = (i, t) => {
  // 1. A number that jumps around; keep what is behind the dot.
  const z = sin(i * 127.1 + t * 311.7) * 43758.5453;
  return z - Math.floor(z);
};

// Starts softly and ends softly.
const smoothStep = (u) => u * u * (3 - 2 * u);

// The crayons.
const CRAYONS = ['#ff6b57', '#ffb52e', '#3aa0e8', '#8a63d2', '#ff7fb0'];

// Reads a colour like #ff6b57 into red, green and blue.
const readColour = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

// Mixes two colours; u = 0 gives a, u = 1 gives c.
const mixColours = (a, c, u) => {
  // 1. Read both and mix each part.
  const p = readColour(a);
  const q = readColour(c);
  return `rgb(${p.map((v, i) => Math.round(mix(v, q[i], clamp(u)))).join(',')})`;
};

// The colour of the page and of the pen.
const PAPER = '#fdfdf9';
const PEN = '#27408b';

// How far the dog has walked at beat b, in pixels. When one song flows into the next, the speed
// changes slowly (r.s.pz).
function walkedPixels(r, b) {
  const z = r.s.pz;
  const p = r.s.px || 470;
  // 1. Normal: the same speed all the time.
  if (!z) return b * r.spb * p;
  // 2. The speed is changing: add up the slow change.
  const t = (b - z.b) * r.spb;
  return t <= 0 ? t * z.p0 : z.p1 * t + ((z.p0 - z.p1) * (1 - Math.exp(-z.k * t))) / z.k;
}
