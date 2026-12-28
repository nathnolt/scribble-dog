/*
  The bar at the bottom: it fills up with good steps and empties with misses.
  Here is also what happens when it is empty.
*/

// Names of the setting for what happens when the bar is empty.
const FAIL_NAMES = ['Right away', 'At the end', 'Off', 'No way back'];

// Fills the bar a bit.
function fillBar(r, v) {
  // 1. Nothing to fill.
  if (r.demo || r.broke) return;
  // 2. The bar was empty: first five steps in a row, then you are back.
  if (r.life <= 0 && opt.fail === 1) {
    if (r.streak < 5) return;
    r.back = 1;
    r.pop.push({ b: beatNow(r) + 0.01, t: "You're back!", q: 1 });
  }
  // 3. Fill it, and write it down for the graph at the end.
  r.life = min(1, r.life + v);
  logBar(r);
}

// Remembers how full the bar was at this point of the song.
const logBar = (r) => r.lh.push([clamp((beatNow(r) - r.main) / (r.end - r.main)), r.life]);

// Makes the page a bit wilder after a good step. This is `heat`, from 0 to 1.
function warmUp(r, q) {
  if (r.demo) return;
  // 1. Good steps count more. It takes most of the song to get to the top.
  r.heat = min(
    1,
    (r.heat || 0) + (q === 2 ? 1 : q === 1 ? 0.75 : 0.4) / clamp((r.total || 80) * 0.85, 70, 420),
  );
  // 2. Six in a row takes away one scratch of the dog.
  if (r.streak % 6 === 0 && r.dmg) r.dmg = max(0, r.dmg - 1);
}

// How good this run is, from 0 to 1.
const scoreShare = (r) => (r.p + r.gt * 0.75 + r.o * 0.4) / max(1, r.total);

// The bar is empty and the song stops.
function collapse(r) {
  // 1. Remember the moment.
  r.broke = 1;
  r.dmg = 5;
  r.deadB = beatNow(r);
  r.dead = now();
  if (!ac) return;
  // 2. The music gets slower, as if someone pulled the plug, and fades out.
  const t = ac.currentTime;
  for (const s of [B.src, ...B.srcs]) {
    s?.playbackRate.setTargetAtTime(0.5, t, 0.7);
  }
  B.all.gain.setTargetAtTime(0, t + 0.7, 0.5);
  // 3. A sad tune that goes down.
  [7, 5, 4, 2, 0].forEach((i, k) => {
    tone(
      noteToHz(r.pc(5 + i)),
      t + 0.35 + k * 0.24,
      k === 4 ? 1.1 : 0.34,
      0.13,
      'triangle',
      noteToHz(r.pc(5 + i)) * 0.985,
    );
    tone(noteToHz(r.pc(i)), t + 0.35 + k * 0.24, k === 4 ? 1.1 : 0.3, 0.08, 'sine');
  });
  // 4. A last sigh.
  tone(210, t + 2, 0.5, 0.07, 'sawtooth', 150);
}

// A miss: the bar goes down. k says how much.
function emptyBar(r, k = 1) {
  // 1. Nothing to lose.
  if (r.demo || r.dead) return;
  // 2. The dog gets a scratch and the page calms down.
  r.hurtT = now();
  r.heat = max(0, (r.heat || 0) * 0.86 - 0.02);
  r.dmg = min(5, (r.dmg || 0) + 1);
  // 3. A soft "aww".
  if (ac) playMissSound(ac.currentTime);
  // 4. Failed already.
  if (r.broke) return;
  // 5. How much it costs depends on the difficulty.
  r.life = max(
    r.cs?.safe ? 0.02 : 0,
    r.life - (r.cs ? r.cs.hurt : [0.045, 0.07, 0.095, 0.11, 0.07, 0.045][r.df]) * k,
  );
  logBar(r);
  // 6. "At the end": it can be empty for a while, you may still come back.
  if (r.life <= 0 && opt.fail === 1) {
    r.back = 0;
    return;
  }
  // 7. "No way back" goes on until the end, "Right away" stops here.
  if (r.life <= 0 && opt.fail !== 2) {
    if (opt.fail === 3) {
      r.broke = 1;
      r.pop.push({ b: beatNow(r), t: 'Failed', q: 0 });
      return;
    }
    collapse(r);
  }
}
