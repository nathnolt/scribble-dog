/*
  The heart of the rules: which step belongs to a press, how good was it, and
  what happens when a step is missed. tick() runs once per picture.
  Presses that don't belong to any step never cost anything.
*/

// Puts the real song in the run, starting at beat `base`.
function placeSong(r, base) {
  const g = r.g;
  // 1. The same song has to get the same steps every time.
  r.R = seededRandom(r.seed);
  r.foot = 0;
  r.last = -1;
  r.lud = undefined;
  r.main = base;
  r.help = opt.help;
  // 2. How long is it?
  if (r.song) {
    r.end = base + r.song.bt.length - 1;
  } else {
    r.end = base + 128;
  }
  // 3. Let the game make the steps (see dog/steps.js).
  g.chart(r, base);
  // 4. Everything after the start counts for the score.
  r.notes.forEach((n) => {
    if (n.b >= base) n.live = 1;
  });
  // 5. How many are there?
  r.total = r.notes.filter((n) => n.live).length;
  tidy(r);
}

// From a beat to seconds. In a real recording not every beat takes equally long.
const beatToSeconds = (r, b) => {
  // 1. Built-in tunes and the count-in: all beats are the same.
  const m = r.main;
  if (!r.song || b <= m) return b * r.spb;
  // 2. Find the beat in the list of the song, and look between it and the next one.
  const t = r.song.bt;
  const i = min(t.length - 2, Math.floor(b - m));
  return m * r.spb + t[i] + (t[i + 1] - t[i]) * (b - m - i) - t[0];
};

// From seconds to a beat: the other way around.
const secondsToBeat = (r, s) => {
  // 1. Built-in tunes and the count-in.
  const m = r.main;
  if (!r.song || s <= m * r.spb) return s / r.spb;
  // 2. Start looking where we were last time.
  const t = r.song.bt;
  const x = s - m * r.spb + t[0];
  let i = r.bi || 0;
  // 3. Go back or forward to the right beat.
  while (i > 0 && t[i] > x) {
    i--;
  }
  while (i < t.length - 2 && t[i + 1] <= x) {
    i++;
  }
  // 4. Remember the place.
  r.bi = i;
  return m + i + (x - t[i]) / (t[i + 1] - t[i]);
};

// On which beat are we now?
const beatNow = (r) =>
  r.dead ? r.deadB : secondsToBeat(r, r.kind === 'demo' ? now() - r.t0 : musicTime() - soundLatency() - r.t0);

// A step was hit. How good was it?
function judge(r, n, b, dir) {
  // 1. How many seconds early or late, and what does that give?
  const ms = (b - n.b) * r.spb;
  const w = timingWindow();
  const q = n.bad || abs(ms) > w[1] ? 0.5 : abs(ms) > w[0] ? 1 : 2;
  // 2. Write it on the note.
  n.hit = q;
  n.hb = b;
  n.hd = dir;
  // 3. Count it.
  if (n.live && !r.demo) {
    r[q === 2 ? 'p' : q === 1 ? 'gt' : 'o']++;
    r.errs.push(ms);
  }
  // 4. Write it down for the timing page.
  logPress(r, n, ms * 1000, q);
  // 5. The combo goes up.
  r.streak++;
  r.bestS = max(r.bestS, r.streak);
  // 6. Points: more for a long combo.
  if (n.live) r.score += Math.round((q === 2 ? 100 : q === 1 ? 75 : 40) * (1 + min(r.streak, 20) / 20));
  // 7. The word on screen.
  r.pop.push({ b, t: q === 2 ? 'Perfect' : q === 1 ? 'Great' : ms < 0 ? 'Good, early' : 'Good, late', q });
  // 8. Let the dog react.
  r.g.hit(r, n, b, dir);
  // 9. Remember when this was, for the second foot of a jump.
  r.last2 = now();
  r.two = !!n.pair || n.dir === JUMP;
  // 10. The bar fills up, and the page gets a bit wilder.
  if (n.live) {
    fillBar(r, q === 2 ? 0.022 : q === 1 ? 0.015 : 0.007);
    warmUp(r, q);
  }
  // 11. Big words and the sound.
  celebrateCombo(r, n, b, q);
  playHitSound(r, q);
}

// A step went by without a press.
function miss(r, n) {
  // 1. Write it down.
  n.hit = -1;
  logPress(r, n, 0, 0);
  // 2. It costs some of the bar.
  if (n.live) {
    r.m++;
    emptyBar(r);
  }
  // 3. The combo is gone.
  r.streak = 0;
  r.pop.push({ b: n.b, t: 'Miss', q: 0 });
  // 4. Let the dog react.
  r.g.miss(r, n);
}

// Something that should not have been pressed was pressed.
const slip = (r, n, b) => {
  // 1. Write it down.
  n.hit = -1;
  logPress(r, n, 0, 0);
  // 2. It costs some of the bar.
  if (n.live) {
    r.m++;
    emptyBar(r);
  }
  // 3. The combo is gone.
  r.streak = 0;
  r.pop.push({ b, t: 'Not that one!', q: 0 });
  // 4. Let the dog react.
  r.g.miss(r, n);
};

// The player pressed an arrow. Find the step that belongs to it.
function pressArrow(r, dir) {
  // 1. Too late: the song has stopped.
  if (r.dead) return;
  // 2. On which beat was it? Correct for the calibration of the player.
  const b = beatNow(r) - timingOffset(r) / 1000 / r.spb;
  const W = timingWindow()[2] / r.spb;
  const t = now();
  let c = null;
  // 3. Right after a hit: this is the same foot bouncing, or the second foot of a jump.
  if (t - (r.last2 || 0) < (r.two ? 0.16 : 0.05)) return;
  // 4. Look for the closest step with this arrow that is still open.
  for (const n of r.notes) {
    if (
      !n.hit &&
      abs(n.b - b) <= W &&
      (n.no || (n.pair ? n.pair.includes(dir) : n.dir > 3 || n.dir === dir)) &&
      (!c || abs(n.b - b) < abs(c.b - b))
    )
      c = n;
  }
  // 5. It was something that should be left alone.
  if (c && c.no) {
    slip(r, c, b);
    return;
  }
  // 6. Nothing belongs to this press. Remember it for the timing page; it costs nothing.
  if (!c) {
    if (!r.les) r.st.push({ t: beatToSeconds(r, b) - beatToSeconds(r, r.main), d: dir });
    r.g.stray(r, dir, b, 0.3);
    return;
  }
  // 7. A jump needs two feet.
  if (c.dir === JUMP && opt.jump) {
    if (c.first && c.first[0] !== dir && b - c.first[1] < jumpWindow(c) / r.spb) {
      // 7.1.A The second foot is there: judge the middle of the two.
      judge(r, c, (b + c.first[1]) / 2, dir);
    } else {
      // 7.1.B The first foot: wait for the other.
      c.first = [dir, b];
      if (c.pair) r.snd((t) => tone(620, t, 0.05, 0.1, 'square'));
    }
    return;
  }
  // 8. A normal step.
  judge(r, c, b, dir);
}

// Goes on with the run: once per picture. Gives back on which beat we are.
function tick(r) {
  // 1. The song was stopped because the bar was empty: wait a moment, then show the result.
  if (r.dead) {
    if (now() - r.dead > 3.4) showResults(r);
    return r.deadB;
  }
  const b = beatNow(r);
  if (r.demo) {
    // 2.A Nobody plays: the dog does every step exactly on time.
    for (const n of r.notes) {
      if (!n.hit && !n.no && n.b <= b) {
        // 2.A.1 Choose an arrow and hit it.
        const d =
          n.dir === ANY
            ? [R, L, U, D][Math.floor(n.b * 1.7) % 4]
            : n.pair
              ? n.pair[0]
              : n.dir === JUMP
                ? L
                : n.dir;
        judge(r, n, n.b, d);
      }
    }
  } else {
    // 2.B Somebody plays: look for steps that are over.
    const W = timingWindow()[2] / r.spb;
    const j = b - timingOffset(r) / 1000 / r.spb;
    for (const n of r.notes) {
      if (n.no) {
        // 2.B.1.A This one had to be left alone, and it was: well done.
        if (!n.hit && j - n.b > W) {
          n.hit = 2;
          if (n.live) {
            r.p++;
            r.streak++;
            r.bestS = max(r.bestS, r.streak);
            fillBar(r, 0.02);
          }
        }
      } else if (!n.hit && j - n.b > W + (n.dir === JUMP && n.first ? jumpWindow(n) / r.spb : 0)) {
        // 2.B.1.B Too late: missed.
        miss(r, n);
      }
    }
  }
  // 3. Go on with the lesson.
  if (r.les) lessonTick(r, b);
  // 4. Take away old words.
  r.pop = r.pop.filter((p) => b - p.b < 1.6);
  // 5. Is it over?
  if (b > r.end + (r.demo ? 1 : 2.5)) {
    if (r.demo) {
      // 5.1.A In the menu: show the next song, or start again.
      if (r.kind === 'prev') {
        preview();
      } else {
        run = continueFrom(newRun(r.g, r.lv, r.df, 'demo'));
      }
    } else if (r.kind === 'prac') {
      // 5.1.B After practice: back to the list.
      showLevels();
    } else if ((r.broke || (opt.fail === 1 && r.life <= 0)) && !r.dead) {
      // 5.1.C The bar was empty at the end.
      collapse(r);
    } else {
      // 5.1.D Finished.
      showResults(r);
    }
  }
  return b;
}
