/*
  Big words when the combo gets long, and the rainbow colours for them.
*/

// Words for long combos.
const COMBO_WORDS = [
  [10, 'Groovy'], [25, 'Trippy'], [50, 'Far out'], [75, 'Cosmic'], [100, 'Transcendent'],
  [150, 'Beyond words'], [200, 'One with the dog'],
];

// Called for every hit. A special number in the combo gets a big word.
function celebrateCombo(r, n, b, q, at) {
  // 1. Is this a special number?
  const m =
    COMBO_WORDS.find((m) => m[0] === r.streak) ||
    (r.streak > 200 && r.streak % 50 === 0 ? [r.streak, 'Still going'] : null);
  // 2. Show the word and play a run of notes.
  if (m) {
    r.mile = { t: now(), n: m[0], w: m[1] };
    r.snd((t) => {
      [0, 2, 4, 5, 7, 9].forEach((i, k) => tone(noteToHz(r.pc(5 + i)), t + k * 0.045, 0.22, 0.1, 'square'));
      noiseHit(t, 1.1, 0.16, 5200, 'highpass', B.d);
    });
  }
  return;
}

// A colour from the rainbow. h goes around every 360.
const rainbow = (h, s, l, a = 1) => `hsla(${((h % 360) + 360) % 360},${s}%,${l}%,${a})`;
