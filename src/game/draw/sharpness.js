/*
  Keeps the game smooth on slow phones: when pictures take too long, the turned
  page is drawn with fewer pixels. If that doesn't help, it goes back.
*/

// v = how long the last pictures took, and until when to wait before the next change.
const speedLog = { v: [], t: 0, good: 0, wait: 0, was: 0, up: 0, back: 20, no: 60 };

// Looks at the speed and changes the sharpness.
function adjustSharpness() {
  // 1. How long did this picture take?
  const t = now();
  const d = t - speedLog.t;
  speedLog.t = t;
  // 2. A pause, or a song is loading: that says nothing.
  if (d > 0.2 || loadingSong) {
    speedLog.v = [];
    return;
  }
  // 3. Collect 75 of them.
  speedLog.v.push(d);
  if (speedLog.v.length < 75) return;
  // 4. The usual time.
  const m = speedLog.v.sort((a, b) => a - b)[45];
  speedLog.v = [];
  // 5. We made it less sharp a moment ago. Did that help?
  if (speedLog.was) {
    const w = speedLog.was;
    speedLog.was = 0;
    // 5.1 No: put it back and wait long before trying again.
    if (m > w * 0.88) {
      sheet.q = speedLog.q0;
      speedLog.wait = t + speedLog.no;
      speedLog.no = min(900, speedLog.no * 3);
      return;
    }
  }
  // 6. We made it sharper a moment ago. Is it still smooth?
  if (speedLog.up) {
    speedLog.up = 0;
    // 6.1 No: put it back.
    if (m > 0.023) {
      sheet.q = speedLog.q0;
      speedLog.wait = t + speedLog.back;
      speedLog.back = min(240, speedLog.back * 2);
      return;
    }
  }
  if (m > 0.023) {
    // 7.A Too slow: a bit less sharp.
    speedLog.good = 0;
    if (sheet.q > 0.6 && t > speedLog.wait) {
      speedLog.was = m;
      speedLog.q0 = sheet.q;
      sheet.q = max(0.58, sheet.q - 0.24);
    }
  } else if (sheet.q < 1 && ++speedLog.good > 3 && t > speedLog.wait) {
    // 7.B Smooth for a while: try a bit sharper.
    speedLog.good = 0;
    speedLog.up = 1;
    speedLog.q0 = sheet.q;
    sheet.q = min(1, sheet.q + 0.24);
  }
}
