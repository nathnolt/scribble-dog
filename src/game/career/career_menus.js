/*
  The menus of the career.
*/

// Five dots: done, skipped or still open.
const dotsOf = (c) =>
  [0, 1, 2, 3, 4]
    .map((t) => (career.done[c * TIERS + t] ? '●' : career.skip[c * TIERS + t] ? '◐' : '○'))
    .join('');

// What you see next to a step.
const stepCard = (i) => {
  // 1. Its numbers, and what is new.
  const c = CAREER[i];
  const g = GAMES[cur];
  const q = countSong(g, c.lv, c.df, undefined, i);
  const nw = c.learn.filter((m) => !career.seen[m]);
  return `<h2>${safeText(c.name)}</h2><p>${safeText(STEP_NAMES[c.t])}. ${safeText(c.what)}</p>${nw.length && !opt.noex ? `<p>New: ${safeText(nw.map((m) => MOVE_NAMES[m]).join(' and '))}. You learn it before the song starts.</p>` : ''}${statBox(q, max(4, q.peak))}${career.done[i] ? `<p>${starText(career.done[i])} Best: ${career.pct[i]}%</p>` : career.pct[i] ? `<p>Best try: ${career.pct[i]}%</p>` : ''}${c.safe ? '<p class="dim">You cannot fail this one.</p>' : ''}`;
};

// A step as a menu item.
const stepItem = (i, h) => {
  // 1. Its numbers, and is it open?
  const c = CAREER[i];
  const q = countSong(GAMES[cur], c.lv, c.df, undefined, i);
  const open = stepOpen(i);
  return {
    lv: c.lv,
    car: i,
    lock: !open,
    h: h || STEP_NAMES[c.t],
    s: `${GAMES[cur].lv[c.lv][0]}, ${paceText(q.avg)}`,
    v: career.done[i] ? starText(career.done[i]) : !open ? 'Locked' : career.skip[i] ? 'Skipped' : '▶',
    card: () => stepCard(i),
    go: () =>
      open
        ? playStep(i)
        : toast(
            chapterOpen(c.ch)
              ? `First finish ${STEP_NAMES[c.t - 1]}`
              : `First finish ${stepName((c.ch - 1) * TIERS + PASS_STEP)}`,
          ),
  };
};

// The menu with all chapters.
const careerMenu = () => ({
  t: 'Career',
  i: 0,
  L() {
    // 1. How far are we?
    const n = nextStep();
    const k = chaptersDone();
    this.sub = n < 0 ? 'You did every single step. What a dog!' : `${k} of ${CHAPTERS.length} chapters`;
    // 2. First "Go on" with the next step.
    const o = [];
    if (n >= 0) o.push({ ...stepItem(n, k || stepDone(0) ? 'Go on' : 'Start here'), s: stepName(n), v: '▶' });
    // 3. Then the chapters.
    CHAPTERS.forEach(([name, what], c) => {
      // 3.1 A heading for each part.
      const p = CAREER_PARTS.find((p) => p[0] === c);
      if (p) o.push(heading(p[1]));
      // 3.2 The step of this chapter that is next.
      const i = c * TIERS;
      const op = chapterOpen(c);
      let t = 0;
      while (t < TIERS - 1 && stepDone(i + t)) {
        t++;
      }
      o.push({
        lv: CAREER[i + t].lv,
        car: i + t,
        lock: !op,
        h: `${c + 1}. ${name}`,
        s: what,
        v: op ? dotsOf(c) : 'Locked',
        card: () => stepCard(i + t),
        go: () => (op ? openMenu(chapterMenu(c)) : toast(`First finish ${stepName(i - TIERS + PASS_STEP)}`)),
      });
    });
    // 4. Below that the sliders, and starting again.
    return o.concat(sliderItems({ lv: CAREER[max(0, n)].lv }), resetCareerItem());
  },
});

// Is there anything to reset?
const careerStarted = () =>
  [career.done, career.pct, career.skip].some((l) => l.some(Boolean)) || Object.keys(career.seen).length > 0;

// Forgets everything about the career.
function resetCareer() {
  // 1. The steps.
  career.done = [];
  career.pct = [];
  career.skip = [];
  career.seen = {};
  skipTest = -1;
  saveCareer();
  // 2. And the scores.
  for (const k in best) {
    if (k.startsWith(ribbon.id + '.car2.')) delete best[k];
  }
  save('best2', best);
}

// The menu item for that. It asks first.
const resetCareerItem = () => ({
  h: 'Reset career',
  s: careerStarted() ? 'Start again from the first chapter' : 'Nothing to reset yet',
  act: 1,
  go: () =>
    careerStarted()
      ? openMenu({
          t: 'Reset career?',
          sub: 'This cannot be undone',
          still: 1,
          L: () => [
            { h: 'No, keep it', s: 'Nothing changes', go: goBack },
            {
              h: 'Yes, reset career',
              s: 'Chapters, stars and career scores are gone',
              act: 1,
              go: () => {
                // 1. Do it, and go back.
                resetCareer();
                menuSound(1);
                menus.pop();
                // 2. Show the first chapter.
                const t = topMenu();
                if (t.t === 'Career') t.i = t.bk || 0;
                drawMenu();
                toast('Career starts from the beginning again');
              },
            },
          ],
        })
      : toast('Nothing to reset yet'),
});

// The menu with the five steps of a chapter.
const chapterMenu = (c) => {
  // 1. Start at the first one that is not done.
  const i = c * TIERS;
  let t = 0;
  while (t < TIERS - 1 && stepDone(i + t)) {
    t++;
  }
  return {
    t: CHAPTERS[c][0],
    sub: CHAPTERS[c][1],
    ch: c,
    i: t,
    L() {
      // 1. The steps. You need three of them, the last two are extra.
      const o = [];
      for (let k = 0; k < TIERS; k++) {
        if (k === PASS_STEP + 1) o.push(heading('If you want more'));
        o.push(stepItem(i + k));
      }
      // 2. Skip ahead by doing the third one well.
      if (!stepOpen(i + PASS_STEP))
        o.push(heading('Too easy?'), {
          h: 'Skip to ' + STEP_NAMES[PASS_STEP].toLowerCase(),
          s: `With ${TWO_STARS}% you may go on to the next chapter`,
          lv: CAREER[i + PASS_STEP].lv,
          car: i + PASS_STEP,
          card: () => stepCard(i + PASS_STEP),
          go: () => playStep(i + PASS_STEP, 1),
        });
      return o.concat(sliderItems({ lv: CAREER[i].lv }));
    },
  };
};

// Plays a step. `test` means: to skip ahead.
const playStep = (i, test) => {
  // 1. Start it.
  lastPick = null;
  skipTest = test ? i : -1;
  playSong(CAREER[i].lv, 'play', undefined, i);
};

// Names of the styles.
const STYLE_NAMES = {
  swing: 'Swing',
  bossa: 'Bossa nova',
  latin: 'Latin',
  brk: 'Breakbeat',
  ska: 'Ska',
  lofi: 'Lo-fi',
  reggae: 'Reggae',
  funk: 'Funk',
  disco: 'Disco',
  chip: 'Chiptune',
  barn: 'Barn dance',
  march: 'March',
  box: 'Lullaby',
  synth: 'Synth',
  samba: 'Samba',
  house: 'House',
  rock: 'Rock',
  tech: 'Techno',
};

// The menu with the built-in tunes.
const tunesMenu = () => ({
  t: 'Built-in tunes',
  sub: '',
  i: 1,
  L: () => [
    {
      h: 'Random',
      s: 'Any of these ' + GAMES[cur].lv.length,
      v: '▶',
      roll: () => Math.floor(Math.random() * GAMES[cur].lv.length),
      go() {
        // 1. Play the random one.
        pickTune(this.lv);
      },
    },
    ...GAMES[cur].lv.map((l, i) => ({
      lv: i,
      h: l[0],
      s: STYLE_NAMES[l[1]] + ', ' + Math.round(l[4] * TEMPO[currentDifficulty()]) + ' beats a minute',
      v: bestScore(GAMES[cur], i, currentDifficulty()) || '▶',
      go: () => pickTune(i),
    })),
  ],
});
