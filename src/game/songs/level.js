/*
  The level of a song: a number from 1 up, like on arcade machines.
*/

// T holds the times of all steps, secs is the length. The numbers were fitted on thousands of real
// step charts, so that a level means about the same as in other games.
function levelOf(T, secs, doubles, crossed) {
  if (!T.length) return 0;
  // 1. The busiest ten seconds.
  let b = 0;
  let j = 0;
  for (let i = 0; i < T.length; i++) {
    while (T[i] - T[j] > 10) {
      j++;
    }
    b = max(b, (i - j + 1) / 10);
  }
  // 2. The average, the busy part, the doubles and the crossed legs together.
  return max(
    1,
    -5.35 +
      4.26 * Math.sqrt(T.length / max(1, secs)) +
      1.89 * Math.sqrt(b) +
      (0.76 * doubles) / max(1, secs) +
      (0.29 * crossed) / max(1, secs),
  );
}
