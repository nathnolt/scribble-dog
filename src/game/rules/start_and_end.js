/*
  Starting a song, skipping the lessons, and the results.
*/

// Starts a song: a built-in tune (lv) or a song file.
async function playSong(lv, kind = 'play', song, car1) {
  // 1. Stop the preview.
  clearTimeout(previewTimer);
  paused = false;
  audio();
  song = atSpeed(song);
  // 2. Is there sound? A browser needs a press for that.
  if (ac.state !== 'running')
    await Promise.race([ac.resume().catch(() => {}), new Promise((r) => setTimeout(r, 400))]);
  if (ac.state !== 'running') {
    toast('Click the page once or press a key to switch the sound on, then play', 6000);
    return;
  }
  // 3. Another speed: the sound has to be made first.
  if (song && !song.buf) {
    toast('Getting the song ready at ' + opt.rate + '%…', 0);
    const j = jobNumber;
    await new Promise((q) => setTimeout(q, 30));
    await readySound(song);
    toast('');
    if (j !== jobNumber) return;
  }
  setAccent();
  clearTimeout(laterTimer);
  // 4. Make the run.
  const r = newRun(GAMES[cur], lv, kind === 'prac' ? opt.diff % 4 : currentDifficulty(), kind, song, car1);
  // 5. A built-in tune: wait until the band has made the beginning, but not too long.
  if (!song) {
    const j = jobNumber;
    const o = run;
    if (r.les) {
      r.lp = band(r.mus, r.spb, 1);
    } else {
      r.bk = band(r.mus, r.spb);
    }
    await Promise.race([(r.lp || r.bk).first, new Promise((q) => setTimeout(q, 4000))]);
    if (j !== jobNumber || (run !== o && mode === 'play')) return;
  }
  // 6. Start the clock.
  newMusicOutput(1);
  r.t0 = ac.currentTime + 0.3;
  frozen = ac.currentTime;
  clockOffset = null;
  // 7. We are playing now.
  run = r;
  mode = 'play';
  showMenu(0);
  // 8. On a phone: explain once where to tap.
  if (isTouch && !opt.pads && !load('taphint', 0)) {
    save('taphint', 1);
    setTimeout(() => {
      if (mode === 'play') toast('Tap the top, bottom, left or right side of the screen', 6000);
    }, 300);
  }
  // 9. The text of the button in the corner.
  $('esc').textContent = document.body.classList.contains('touch') ? 'Menu' : 'Menu (Esc)';
  toast('');
}

// Skips the lessons.
function skipLessons(r) {
  // 1. There are none.
  if (!r.les) return;
  const b = beatNow(r);
  // 2. In practice that means: stop.
  if (r.kind === 'prac') return showLevels();
  // 3. Throw away the lessons.
  r.les = null;
  r.notes = [];
  r.cues = [];
  r.ci = 0;
  r.s = {};
  r.last = -1;
  r.streak = 0;
  if (r.g.init) r.g.init(r);
  // 4. The player knows it already.
  markLearned(r);
  r.cap = 'Here we go. No arrows now: watch and listen';
  r.sub = '';
  // 5. And start the song on a whole bar.
  placeSong(r, Math.ceil((b + 1) / 4) * 4 + 4);
}

// The song is over: work out the results and show them.
function showResults(r) {
  // 1. How good was it?
  const g = r.g;
  const sng = r.song;
  const tot = max(1, r.total);
  const failed = !!(r.dead || r.broke);
  const raw = scoreShare(r) * 100;
  const pct = Math.floor(raw * 100) / 100;
  // 2. Under which name is the score saved?
  const kk = r.cs ? g.id + '.car2.' + r.car : scoreKey(g, sng ? sng.sid : r.lv, r.df);
  const lvN = r.cs ? stepName(r.car) : levelName(r);
  // 3. The letter.
  const gr = failed
    ? 'F'
    : raw >= 100
      ? 'AAA'
      : raw >= 93
        ? 'AA'
        : raw >= 85
          ? 'A'
          : raw >= 75
            ? 'B'
            : raw >= 60
              ? 'C'
              : 'D';
  // 4. Stop the music.
  mode = 'over';
  newMusicOutput(1);
  let T = null;
  let fin = 0;
  let tl = '';
  let verdict = '';
  let line = '';
  let graph = '';
  const old = best[kk];
  const title = sng ? sng.name : g.lv[r.lv][0];
  let rec = false;
  // 5. A new record? Not at a slower speed.
  if (!failed && r.rate >= 1) {
    rec = old === undefined || pct > old;
    if (rec) best[kk] = Math.floor(pct);
  }
  // 6. The texts.
  verdict = failed
    ? r.dead && r.deadB < r.end
      ? 'Failed at ' + Math.round(100 * clamp((r.deadB - r.main) / (r.end - r.main))) + '%'
      : 'Failed'
    : gr === 'AAA'
      ? 'Flawless'
      : gr === 'AA'
        ? 'Superb'
        : gr === 'A'
          ? 'Excellent'
          : gr === 'B'
            ? 'Nicely done'
            : 'Cleared';
  line = `${title}${sng && !sng.own ? ' by ' + sng.artist : ''}, ${lvN}${r.rate !== 1 ? ', at ' + Math.round(r.rate * 100) + '% speed' : ''}.${r.back && !failed ? ' Your life bar was empty, and you came back!' : ''}`;
  // 7. What can we say about the timing?
  T = analyseTiming(r);
  keepTiming(T, r);
  if (T.n >= 6) {
    const w = explainTiming(T);
    tl = w[0] + (w[1] && (T.odd || T.drift || T.only) ? ' ' + w[1] : '');
  }
  // 8. Save.
  save('best2', best);
  // 9. The rows with numbers.
  const early = r.errs.filter((v) => v < -0.03).length;
  const late = r.errs.filter((v) => v > 0.03).length;
  const rows = [['Perfect', r.p], ['Great', r.gt], ['Good', r.o], ['Miss', r.m]];
  if (failed && tot > r.p + r.gt + r.o + r.m) rows.push(['Not reached', tot - r.p - r.gt - r.o - r.m]);
  const counts =
    rows
      .map(
        ([n, v], i) =>
          `<div><span>${n}</span><i><u class="c${i}" style="width:${(100 * v) / tot}%"></u></i><b>${v}</b></div>`,
      )
      .join('') +
    `<div class="x"><span>Max combo</span><b>${r.bestS}</b></div>` +
    `<div class="x"><span>Early / late</span><b>${early} / ${late}</b></div>`;
  // 10. The graph of the bar.
  const L = [[0, 0.5], ...r.lh, [r.lh.length ? r.lh[r.lh.length - 1][0] : 0, r.life]];
  const W = 300;
  const Hh = 92;
  graph = r.lh.length
    ? `<svg viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="none" role="img" aria-label="Life during the song"><polygon points="0,${Hh} ${L.map(([x, y]) => `${(x * W).toFixed(1)},${((1 - y) * (Hh - 6) + 3).toFixed(1)}`).join(' ')} ${(L[L.length - 1][0] * W).toFixed(1)},${Hh}"/></svg><span>Life during the song</span>`
    : '';
  // 11. Say thank you to the musician.
  const cred =
    sng && !sng.own
      ? `Music: ${safeText(sng.name)} by ${safeText(sng.artist)}, ${safeText(sng.lic || '')}. Thank you!${sng.link ? ` <a href="${safeText(sng.link)}" target="_blank" rel="noopener">Hear more from them</a>` : ''}`
      : '';
  const goal = Math.round(raw * 1e4);
  const t0 = now();
  const dg = (n) =>
    String(n)
      .padStart(7, '0')
      .replace(/(\d)(\d{3})(\d{3})$/, '$1 $2 $3');
  // 12. Put the card together.
  const card = `<div class="res"><div class="gr${failed ? ' bad' : ''}">${gr}</div><div><h2>${safeText(verdict)}</h2><div id="score">0 000 000</div><p>${pct.toFixed(2)}%${rec && old !== undefined ? ' <em>New best</em>' : ''}</p></div></div><p>${safeText(line)}</p><div id="counts">${counts}</div><div id="graph">${graph}</div>${tl ? `<p>${safeText(tl)}</p>` : ''}${cred ? `<p class="dim">${cred}</p>` : ''}`;
  // 13. In the career: stars.
  if (r.cs && !failed) finishStep(r, pct);
  const lv = r.lv;
  const s1 = sng && lastPick?.L?.length > 1;
  // 14. The menu below it.
  const out = (f) => () => {
    menus.pop();
    f();
  };
  menus.push({
    t: failed ? 'Failed' : 'Results',
    over: 1,
    i: 0,
    card: () => (fin ? card.replace('0 000 000', dg(goal)) : card),
    L: () =>
      r.cs
        ? careerResultItems(r, failed, T, pct)
        : [
            { h: 'Again', s: levelName(r), go: out(() => playSong(lv, r.kind, sng)) },
            ...timingItems(T),
            { h: 'Next', s: s1 ? 'The next song in the list' : 'The next level', go: out(() => nextSong(1)) },
            {
              h: 'Random song',
              s: 'From anywhere',
              go: out(() => {
                menus.pop();
                playRandom();
              }),
            },
            { h: 'Change the difficulty', s: sng ? sng.name : title, go: out(drawMenu) },
            { h: 'Back to the list', s: 'Pick another', go: out(goBack) },
            { h: 'Main menu', go: home },
          ],
  });
  drawMenu();
  // 15. Wait a second, or the last step already chooses something.
  lock = now() + 1;
  // 16. The page behind it is as wild as you were good.
  run.mh = failed ? 0 : clamp(raw / 100 - 0.4);
  run.dmg = failed ? 5 : 0;
  // 17. The score counts up.
  (function up() {
    const el = $('score');
    if (!el || !topMenu().over) return;
    // 17.1 A bit further with every picture.
    const u = ease((now() - t0) / 0.9);
    el.textContent = dg(Math.round(goal * u));
    if (u < 1) {
      requestAnimationFrame(up);
    } else {
      fin = 1;
    }
  })();
  // 18. A tune.
  if (ac && opt.sfx !== 3) {
    const t = ac.currentTime + 0.1;
    if (failed) {
      // 18.1.A Down.
      [4, 2, 1, -2].forEach((i, k) =>
        tone(
          noteToHz(r.pc(5 + i)) * 0.5,
          t + k * 0.22,
          k === 3 ? 0.9 : 0.3,
          0.16,
          'sawtooth',
          noteToHz(r.pc(5 + i)) * 0.47,
        ),
      );
    } else {
      // 18.1.B Up.
      [0, 2, 4, 5, 7, 9, 12].forEach((i, k) => {
        tone(noteToHz(r.pc(5 + i)), t + k * 0.07, 0.4, 0.12, 'triangle');
        tone(noteToHz(r.pc(5 + i)) * 2, t + k * 0.07, 0.2, 0.04, 'square');
      });
    }
  }
}

// The item "Again, a bit slower".
const slowerItem = (f) =>
  (opt.rate || 100) > 50
    ? [
        {
          h: 'Again, a bit slower',
          s: (opt.rate || 100) - 10 + '% speed',
          go: () => {
            // 1. Change the speed, and play.
            opt.rate = max(50, (opt.rate || 100) - 10);
            saveSettings();
            f();
          },
        },
      ]
    : [];

// The items below the results in the career.
function careerResultItems(r, failed, T, pct) {
  const i = r.car;
  // 1. Was this to skip ahead?
  const c = r.cs;
  const test = skipTest === i && !career.done[i];
  // 2. Helpers: go back to the chapter, play a step, and an item for a step.
  const to = (k) => () => {
    menus.pop();
    while (menus.length > 1 && topMenu().t !== 'Career') {
      menus.pop();
    }
    if (topMenu().t === 'Career' && k >= 0) menus.push(chapterMenu(CAREER[k].ch));
  };
  const play1 = (k, t) => () => {
    to(k)();
    playStep(k, t);
  };
  const row = (h, k, t) => ({ h, s: stepName(k), go: play1(k, t) });
  // 3. Again, or one step easier.
  const again = row('Again', i, skipTest === i);
  const easier = c.t > 0 ? i - 1 : c.ch > 0 ? i - TIERS + PASS_STEP : -1;
  const ez = easier >= 0 ? [row('One step easier', easier)] : [];
  // 4. What comes next?
  const up = [];
  const nc = (c.ch + 1) * TIERS;
  if (!failed && !test) {
    if (c.t === PASS_STEP && nc < CAREER.length) {
      // 4.1.A Enough for the next chapter.
      up.push(
        {
          ...row('Next chapter', nc),
          s: `${c.ch + 2}. ${CHAPTERS[c.ch + 1][0]}: ${CHAPTERS[c.ch + 1][1].toLowerCase()}`,
        },
        { ...row('Stay here a bit longer', i + 1), s: stepName(i + 1) },
      );
    } else if (c.t < TIERS - 1) {
      // 4.1.B The next step.
      up.push(row('Next step', i + 1));
      // 4.1.B.1 This was too easy.
      if (pct >= 95 && c.t < PASS_STEP - 1 && !stepOpen(i + 2))
        up.push({
          h: 'That was easy, skip one',
          s: `${stepName(i + 2)}. You need ${TWO_STARS}%`,
          go: play1(i + 2, 1),
        });
      // 4.1.B.2 The next chapter is open already.
      if (c.t > PASS_STEP && nc < CAREER.length && !chapterDone(c.ch + 1)) up.push(row('Next chapter', nc));
    } else {
      // 4.1.C The chapter is finished.
      const n = nextStep();
      up.push(
        n < 0
          ? {
              h: 'You finished the career!',
              s: 'All ' + CAREER.length + ' steps. What a dog!',
              go: () => {
                to(-1)();
                drawMenu();
              },
            }
          : row('Go on', n),
      );
    }
  }
  // 5. Skipping ahead didn't work: start at the beginning.
  if (test) ez[0] = { h: 'Start at the beginning', s: stepName(c.ch * TIERS), go: play1(c.ch * TIERS) };
  // 6. In which order? That depends on how it went.
  return [
    ...(failed
      ? [
          again,
          ...ez,
          ...slowerItem(() => {
            to(i)();
            playStep(i, skipTest === i);
          }),
        ]
      : test
        ? [{ ...again, s: `You need ${TWO_STARS}% to skip ahead` }, ...ez]
        : pct < 70
          ? [{ ...again, s: 'A bit better first? About 85% is a good moment to go on' }, ...ez, ...up]
          : [...up, again]),
    ...(!failed && r.rate < 1
      ? [
          {
            h: 'Again at full speed',
            s: '100%, for a third star',
            go: () => {
              opt.rate = 100;
              saveSettings();
              to(i)();
              // 1. A failed step again, at a lower speed.
              playStep(i);
            },
          },
        ]
      : []),
    ...timingItems(T),
    ...(failed
      ? [
          {
            h: 'Show me the moves again',
            s: 'Tutorial',
            go: () => {
              to(i)();
              playSong(3, 'prac');
            },
          },
        ]
      : []),
    {
      h: 'Career',
      s: 'All chapters',
      go: () => {
        to(-1)();
        drawMenu();
      },
    },
    { h: 'Main menu', go: home },
  ];
}

// The next song (d = 1), the one before it (-1), and starts it.
function nextSong(d) {
  if (lastPick?.L) {
    // 1.A A song file: from the same list.
    const l = lastPick.L;
    const i = wrap(l.findIndex((x) => x.key === lastPick.d.key) + d, l.length);
    menus.pop();
    if (!menus.length) home();
    pickSong(l[i], l);
    startSong(l[i]);
  } else {
    // 1.B A built-in tune.
    const i = wrap((lastPick?.lv ?? 0) + d, GAMES[cur].lv.length);
    menus.pop();
    if (!menus.length) home();
    pickTune(i);
    playSong(i);
  }
}
