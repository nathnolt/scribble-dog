/*
  Makes the sound for another speed at the moment that it is needed.
*/

// Gives the sound of a song at its speed, and makes it when it isn't there yet.
const readySound = (T) =>
  T.buf
    ? Promise.resolve(T.buf)
    : (T.wait ||= stretchSound(T.src0.buf, T.rate, () => T.src0.fast !== T).then((b) => {
        // 1. Keep it.
        T.wait = null;
        if (b) T.buf = b;
        return b;
      }));
let warmT;

// Makes it for the song in the menu, when the player stays there a moment.
function prepareSpeed(T) {
  clearTimeout(warmT);
  // 1. Not needed twice.
  if (T && !T.buf) {
    // 1.1 Wait a moment, make it, and start the preview again with the better sound.
    warmT = setTimeout(async () => {
      await readySound(T);
      if (T.buf && run?.kind === 'prev' && run.song === T && B.src) {
        const o = B.src;
        run.src = 0;
        try {
          o.stop(ac.currentTime + 0.05);
        } catch {}
      }
    }, 320);
  }
}
