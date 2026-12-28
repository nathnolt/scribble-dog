/*
  The main menu, and the menu "How hard?" that you get after choosing a song.
*/

// The main menu.
function home() {
  // 1. Start again with only this one.
  menus.length = 0;
  menus.push({
    i: WILL_FORGET && CAN_OPEN_TAB ? 1 : 0,
    t: 'Scribble dog',
    sub: 'Take a doodled dog through a notebook, to any song',
    home: 1,
    L: () => [
      // 2. In a frame where nothing is saved, the way out comes first.
      ...(WILL_FORGET && CAN_OPEN_TAB ? [ownTabItem()] : []),
      { h: 'Quick play', s: 'Play songs', go: () => openMenu(musicMenu()) },
      {
        h: 'Career',
        s:
          nextStep() < 0
            ? 'Every step done'
            : chaptersDone() || stepDone(0)
              ? 'Next: ' + stepName(nextStep())
              : 'Start here',
        go: () => openMenu(careerMenu()),
      },
      { h: 'Practice', s: 'Eighths, doubles, footing and more', go: () => openMenu(drillsMenu()) },
      { h: 'Tutorial', s: 'Learn all the moves', go: () => playSong(3, 'prac') },
      freeSongsItem(),
      { h: 'Settings', s: 'Controls, failing, looks and sounds', go: () => openMenu(settingsMenu()) },
      {
        h: 'Thanks',
        s: 'Everyone who made this possible',
        go: () =>
          openMenu({
            t: 'Thank you',
            card: () => $('thx').innerHTML,
            L: () => [{ h: 'Back', go: goBack, act: 1 }],
          }),
      },
    ],
  });
  drawMenu();
}

// A song as a menu item.
const songItem = (d, L) => ({
  d,
  h: d.t,
  s: d.a + (d.b ? ', ' + Math.round(d.b) + ' bpm' : ''),
  go: () => pickSong(d, L),
});

// The song that was chosen last, and the list it came from (for "Next song").
let lastPick = null;

// "How hard?" for a song file.
function pickSong(d, L) {
  // 1. Remember where it came from.
  lastPick = { L: L || [d], d };
  // 2. During an exercise the difficulty is chosen already.
  if (currentDrill()) return openMenu(drillReadyMenu(d, undefined, () => startSong(d)));
  openMenu({
    t: 'How hard?',
    hard: 1,
    sub: d.t + ' by ' + d.a,
    d,
    i: opt.diff,
    pick: (i) => {
      // 1. Remember the difficulty.
      if (i < 5 && opt.diff !== i) {
        opt.diff = i;
        saveSettings();
      }
    },
    L: () => [
      ...difficultyItems(() => startSong(d), d.key, d),
      ownMixItem(d.key, d.t, () => startSong(d), undefined, d),
      { h: 'Tap the beat', s: 'If the timing feels off', go: startTapping },
      ...sliderItems({ d }),
      doublesItem({ d }),
      { h: 'Look inside', s: 'See how the steps are made', go: () => openLab(d) },
    ],
  });
}

// The same for a built-in tune.
function pickTune(i) {
  // 1. Remember it.
  lastPick = { lv: i };
  // 2. During an exercise the difficulty is chosen already.
  if (currentDrill()) return openMenu(drillReadyMenu(null, i, () => playSong(i)));
  openMenu({
    t: 'How hard?',
    hard: 1,
    sub: GAMES[cur].lv[i][0],
    lv: i,
    i: opt.diff,
    pick: (i) => {
      // 1. Remember the difficulty.
      if (i < 5 && opt.diff !== i) {
        opt.diff = i;
        saveSettings();
      }
    },
    L: () => [
      ...difficultyItems(() => playSong(i), i),
      ownMixItem('t' + i, GAMES[cur].lv[i][0], () => playSong(i), i),
      ...sliderItems({ lv: i }),
      doublesItem({ lv: i }),
      { h: 'Look inside', s: 'See how the steps are made', go: () => openLab(null, i) },
    ],
  });
}

// The numbers of a song (d) or a built-in tune (k) at difficulty i. For a song only when it was
// loaded.
const statsOf = (i, k, d) =>
  d
    ? track?.sid === d.key
      ? countSong(GAMES[cur], songTune(GAMES[cur]), i, atSpeed(track))
      : null
    : countSong(GAMES[cur], k, i);

// Those numbers as text for the side.
function numbers(d, lv) {
  // 1. Not loaded yet.
  const s = statsOf(currentDifficulty(), lv, d);
  if (!s) return '';
  // 2. Use the same height for all difficulties, so that you can compare the graphs.
  return statBox(s, max(4, s.peak, ...LEVEL_NAMES.map((_, i) => statsOf(i, lv, d).peak)), d);
}

// Level, presses, footwork and the graph.
function statBox(s, top, d) {
  return `<dl><div><dt>Level</dt><dd>${Math.round(s.lvl)}</dd></div><div><dt>Presses</dt><dd>${s.presses}</dd></div><div><dt>Most in a second</dt><dd>${s.peak}</dd></div><div><dt>Average</dt><dd>${s.avg.toFixed(1)}</dd></div></dl>${densityGraph(s, top)}<p class="dim">${mixText(s)}</p>${s.foot ? `<p class="dim">Footing: ${safeText(s.foot.name.toLowerCase())}, ${s.foot.lvl.toFixed(1)} of 10${s.foot.n.cross ? `, legs crossed ${s.foot.n.cross} ${s.foot.n.cross > 1 ? 'times' : 'time'}` : ''}</p>` : ''}${s.real !== null ? `<p class="dim">${Math.floor(s.real * 100)}% of the presses land on a note in the file</p>` : ''}`;
}

// The level as text.
const levelText = (q) => 'Level ' + Math.round(q.lvl);

// Which part is on the beat, in between, and how many doubles.
const mixText = (q) => {
  // 1. As percentages.
  const n = q.steps || 1;
  const p = (v) => Math.round((100 * v) / n) + '%';
  return [
    p(q.nq[0]) + ' on the beat',
    q.nq[1] ? p(q.nq[1]) + ' eighths' : '',
    q.nq[2] ? p(q.nq[2]) + ' sixteenths' : '',
    q.nd ? p(q.nd) + ' doubles' : 'no doubles',
  ]
    .filter(Boolean)
    .join(', ');
};

// The player's own mix as text.
const ownMixText = (o) =>
  `${OWN_NOTES[o.q]}, ${o.a} a second, ${o.d ? OWN_DOUBLES[o.d].toLowerCase() + ' doubles' : 'no doubles'}, ${FOOTWORK_NAMES[o.f].toLowerCase()} footing`;
let ownMixKey = null;

// The menu for the player's own mix.
const ownMixMenu = (k, name, f, lv, d) => ({
  t: 'My own steps',
  sub: name,
  ow: 1,
  card: () =>
    `<h2>${safeText(name)}</h2>${numbers(d, lv) || '<p>The numbers come when the song has loaded.</p>'}`,
  L: () => {
    ownMixKey = k;
    // 1. c() makes something that changes one of the choices.
    const o = ownMix(k);
    const c = (q, n) => () => {
      saveOwnMix(k, { [q]: wrap(o[q] + 1, n) });
      menuSound(1);
      drawMenu();
    };
    // 2. The items.
    return [
      valueItem('Notes', OWN_NOTES_HINT[o.q], OWN_NOTES[o.q], c('q', 6)),
      {
        h: 'How many',
        s: 'Steps a second, if the song has them',
        v: o.a + ' a second',
        go: () =>
          openMenu({
            t: 'How many',
            sub: 'Steps a second',
            vol: 'own',
            d,
            lv,
            L: () => [{ h: 'Back', go: goBack }],
          }),
      },
      valueItem('Doubles', 'Two arrows at the same time', OWN_DOUBLES[o.d], c('d', 5)),
      valueItem('Footing', OWN_FEET_HINT[o.f], FOOTWORK_NAMES[o.f], c('f', 3)),
      ...sliderItems({ d, lv }),
      doublesItem({ d, lv }),
      {
        h: 'Play',
        s: name,
        go: () => {
          // 1. Play with it.
          opt.diff = 4;
          saveSettings();
          f();
        },
      },
      {
        h: 'Use this for every song',
        s: 'Songs that you have changed keep their own',
        act: 1,
        go: () => {
          // 1. Use it for all songs.
          const q = ownMix(k);
          ownMixes.def = q;
          delete ownMixes[k];
          save('own', ownMixes);
          menuSound(1);
          drawMenu();
          toast('Every song starts with these now');
        },
      },
      {
        h: 'Back to standard',
        s: ownMixText(OWN_START),
        act: 1,
        go: () => {
          // 1. Back to the start.
          ownMixes[k] = { ...OWN_START };
          save('own', ownMixes);
          menuSound(1);
          drawMenu();
        },
      },
    ];
  },
});

// The menu item that opens it.
const ownMixItem = (k, name, f, lv, d) => ({
  h: 'Change my own steps',
  s: ownMixText(ownMix(k)),
  go: () => {
    // 1. Choose "My own" at the same time.
    opt.diff = 4;
    saveSettings();
    openMenu(ownMixMenu(k, name, f, lv, d));
  },
});

// The difficulties as menu items.
const difficultyItems = (f, k, d) =>
  LEVEL_NAMES.map((n, i) => {
    // 1. With the numbers, or a hint when we don't have them yet.
    const q = statsOf(i, k, d);
    return {
      h: n,
      s: q
        ? `${levelText(q)}. ${q.presses} presses, up to ${q.peak} a second`
        : ['Fewer presses', 'More presses', 'Busy', 'Every note it can find', 'You decide what comes'][i],
      v: bestScore(GAMES[cur], k, i) || '▶',
      go: f,
    };
  });

// Starts a song file.
function startSong(d) {
  // 1. It was loaded for the preview already.
  if (track?.sid === d.key) return playSong(songTune(GAMES[cur]), 'play', track);
  // 2. Otherwise load it and start when it is there.
  playWhenReady = d.key;
  toast('Loading ' + d.t + '…', 0);
  clearTimeout(laterTimer);
  loadSong(d);
}
