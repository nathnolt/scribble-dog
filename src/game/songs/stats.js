/*
  Counts what is in a song before you play it: how many steps, how many per
  second, which footwork, and the level that follows from that.
*/

// Songs that were counted before.
const countedSongs = {};

// Counts one song at one difficulty.
function countSong(g, lv, df, song, car1) {
  // 1. A name for this exact choice; if we did it before, we're done.
  const k = [
    g.id,
    song ? song.sid : lv,
    df,
    opt.gap,
    opt.dbl,
    +opt.jump,
    song?.bpm,
    car1,
    opt.foot,
    opt.dmix,
    opt.dset,
    song ? song.rate : opt.rate,
    df === 4 ? ownId(ownMix(ownKey(song, lv))) : df === 5 ? drillRecipe(currentDrill())?.id : 0,
  ].join('|');
  if (countedSongs[k]) return countedSongs[k];
  // 2. Put the steps in a run that nobody plays.
  const r = newRun(g, lv, df, 'stat', song, car1);
  // 3. T = the time of every press. ok and n count how many steps are really on a note of the recording.
  const T = [];
  const real = song?.hits;
  let ok = 0;
  let n = 0;
  let j = 0;
  // 4. The length of the song.
  const secs = song ? song.bt[song.bt.length - 1] - song.bt[0] : (r.end - r.main) * r.spb;
  const z = beatToSeconds(r, r.main);
  // 5. Go through the steps.
  for (const q of r.notes) {
    // 5.1 Only the ones that count.
    if (!q.live || q.no) continue;
    // 5.2 When is it? A jump is two presses.
    const t = beatToSeconds(r, q.b) - z;
    for (let i = (q.pair || q.dir === JUMP) && opt.jump ? 2 : 1; i--;) {
      T.push(t);
    }
    // 5.3 Is there a note in the recording at that moment?
    if (real) {
      const u = t + song.bt[0];
      while (j < real.length && real[j][0] < u - 0.03) {
        j++;
      }
      n++;
      if (j < real.length && real[j][0] <= u + 0.03) ok++;
    }
  }
  // 6. Count the doubles, per pair, and how many steps are on the beat, on the half and in between.
  let nd = 0;
  let nq = [0, 0, 0, 0];
  const kinds = PAIRS.map(() => 0);
  for (const q of r.notes) {
    if (q.live && !q.no) {
      if (q.pair) {
        nd++;
        kinds[PAIRS.indexOf(q.pair)]++;
      }
      const u = (((q.b - r.main) % 1) + 1) % 1;
      nq[u < 0.02 || u > 0.98 ? 0 : abs(u - 0.5) < 0.02 ? 1 : 2]++;
    }
  }
  // 7. Look at the footwork (see dog/feet.js).
  const foot = opt.jump
    ? footing(
        r.notes
          .filter((q) => q.live && !q.no)
          .map((q) => ({ t: beatToSeconds(r, q.b), dir: q.dir, pair: q.pair })),
      )
    : null;
  // 8. Find the busiest second.
  let peak = 0;
  let pt = 0;
  for (
    // 8.1 Move a window of one second over the song.
    let i = 0, s = 0;
    i < T.length;
    i++
  ) {
    while (T[i] - T[s] >= 0.999) {
      s++;
    }
    if (i - s + 1 > peak) {
      peak = i - s + 1;
      pt = T[s];
    }
  }
  // 9. The level: from 1 to 20, see songs/level.js.
  const one = [...new Set(r.notes.filter((q) => q.live && !q.no).map((q) => q.b))]
    .map((b) => beatToSeconds(r, b) - z)
    .sort((a, b) => a - b);
  const lvl = levelOf(one, secs, nd, foot ? foot.n.cross : 0);
  // 10. Remember and give back everything.
  return (countedSongs[k] = {
    lvl,
    nd,
    kinds,
    nq,
    foot,
    steps: r.notes.filter((q) => q.live && !q.no).length,
    presses: T.length,
    secs,
    peak,
    pt,
    avg: T.length / max(1, secs),
    T,
    real: n ? ok / n : null,
  });
}

// Draws a small graph of presses per second, as a picture for the menu.
function densityGraph(s, ymax, label = 1) {
  // 1. The size, and how many points.
  const W = 400;
  const Hh = 110;
  const N = 240;
  const p = [];
  const m = [];
  // 2. For each point: count.
  for (let i = 0; i <= N; i++) {
    // 2.1 The presses in the second around it (peak) and a smooth average.
    const t = (i / N) * s.secs;
    let c = 0;
    let a = 0;
    for (const x of s.T) {
      const d = abs(x - t);
      if (x >= t - 0.5 && x < t + 0.5) c++;
      if (d < 2.5) a += (1 - d / 2.5) / 2.5;
    }
    // 2.2 Turn that into places in the picture.
    p.push([(i / N) * W, Hh - (c / ymax) * (Hh - 6)]);
    m.push([(i / N) * W, Hh - (min(ymax, a) / ymax) * (Hh - 6)]);
  }
  // 3. Helpers: a filled shape, and a time like 1:23.
  const poly = (q, k) =>
    `<polygon class="${k}" points="0,${Hh} ${q.map((v) => v[0].toFixed(1) + ',' + v[1].toFixed(1)).join(' ')} ${W},${Hh}"/>`;
  const mm = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  // 4. Lines to read the height.
  const st = ymax > 8 ? 4 : ymax > 4 ? 2 : 1;
  const gl = [];
  for (let v = st; v <= ymax; v += st) {
    gl.push(v);
  }
  // 5. Put it together.
  return `<figure class="dens"><div><svg viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="none" role="img" aria-label="Presses per second through the song, up to ${s.peak}">${gl.map((v) => `<line x1="0" x2="${W}" y1="${Hh - (v / ymax) * (Hh - 6)}" y2="${Hh - (v / ymax) * (Hh - 6)}"/>`).join('')}${poly(p, 'pk')}${poly(m, 'av')}</svg>${gl.map((v) => `<i style="bottom:${(((v / ymax) * (Hh - 6)) / Hh) * 100}%">${v}</i>`).join('')}<i style="bottom:0">0</i></div><figcaption><span>0:00</span><span>Presses per second</span><span>${mm(s.secs)}</span></figcaption></figure>`;
}
