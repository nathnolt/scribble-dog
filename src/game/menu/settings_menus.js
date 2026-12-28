/*
  The menus with settings.
*/

// What belongs to which reset button: name, warning, settings.
const RESETS = {
  ctl: ['the controls', 'You may have to set up your mat again', ['off', 'pads']],
  rule: [
    'the rules',
    'Failing, speeds, zoom, spacing, doubles, timing, help',
    ['fail', 'spd', 'zoom', 'gap', 'dbl', 'dmix', 'dset', 'jump', 'foot', 'rate', 'tight', 'noex', 'help'],
  ],
  look: [
    'looks and sounds',
    'Effects, camera, opening, volume, sounds',
    ['calm', 'cam', 'drift', 'song', 'opn', 'vol', 'sfx', 'dogfx'],
  ],
};

// Did the player change the buttons?
const keysChanged = () =>
  Object.keys({ ...STANDARD_BUTTONS, ...buttons }).some((k) => buttons[k] !== STANDARD_BUTTONS[k]);

// How many settings of a group are not the standard?
const changedCount = (g) =>
  RESETS[g][2].filter((k) => +(opt[k] || 0) !== +(DEFAULT_SETTINGS[k] || 0)).length +
  (g === 'ctl' && (keysChanged() || Object.keys(songOffsets).length) ? 1 : 0);

// Puts groups of settings back.
function resetGroups(gs) {
  // 1. Go through the groups.
  for (const g of gs) {
    for (const k of RESETS[g][2]) {
      opt[k] = DEFAULT_SETTINGS[k];
    }
    // 1.1 With the controls, also the buttons and the timing of single songs.
    if (g === 'ctl') {
      buttons = { ...STANDARD_BUTTONS };
      saveButtons();
      for (const k in songOffsets) {
        delete songOffsets[k];
      }
      save('soff', songOffsets);
    }
  }
  // 2. Save, and use the new volume at once.
  saveSettings();
  if (ac) masterGain.gain.setTargetAtTime(0.82 * masterVolume(), ac.currentTime, 0.02);
  // 3. Another opening of the title screen.
  if (gs.includes('look') && run?.title) run.title = 0;
}

// The question before it.
const askReset = (gs, name, what) => ({
  t: 'Reset?',
  sub: name[0].toUpperCase() + name.slice(1),
  L: () => [
    { h: 'No, keep it', s: 'Nothing changes', go: goBack },
    {
      h: 'Yes, reset ' + name,
      s: what,
      act: 1,
      go: () => {
        // 1. Do it, and tell it.
        resetGroups(gs);
        menuSound(1);
        goBack();
        toast('Done, ' + name + (/s$/.test(name) ? ' are' : ' is') + ' back to standard');
      },
    },
  ],
});

// The menu item for a reset.
const resetItem = (gs, name, what) => {
  // 1. Only when something was changed.
  const n = gs.reduce((a, g) => a + changedCount(g), 0);
  return {
    h: 'Reset ' + name,
    s: n ? 'Back to standard' : 'Everything is standard already',
    act: 1,
    go: () =>
      n ? openMenu(askReset(gs, name, what)) : toast('Nothing to reset, everything is standard already'),
  };
};

// The same for one group.
const resetGroupItem = (g) => resetItem([g], RESETS[g][0], RESETS[g][1]);

// Makes something that goes to the next value of a setting.
const nextValue = (k, n) => () => {
  // 1. Change it, save it, show it.
  opt[k] = wrap((opt[k] || 0) + 1, n);
  saveSettings();
  menuSound(1);
  drawMenu();
};

// Makes something that switches a setting on or off.
const toggle = (k) => () => {
  // 1. Change it, save it, show it.
  opt[k] = !opt[k];
  saveSettings();
  menuSound(1);
  drawMenu();
};

// "On" or "Off".
const onOff = (b) => (b ? 'On' : 'Off');

// A menu item with a value.
const valueItem = (h, s, v, go, info) => ({ h, s, v, go, info });

// The menu "Settings".
const settingsMenu = () => ({
  t: 'Settings',
  L: () => [
    { h: 'Controls', s: 'Buttons, timing', go: () => openMenu(controlsMenu()) },
    { h: 'Rules', s: 'Failing, speed, spacing', go: () => openMenu(rulesMenu()) },
    {
      h: 'Looks and sounds',
      s: 'Camera, effects, sounds of the presses, full screen',
      go: () => openMenu(looksMenu()),
    },
    freeSongsItem(),
    progressItem(),
    { h: 'Song lab', s: 'Debug: see the beats and why there is a step', go: () => openLab() },
    resetItem(['ctl', 'rule', 'look'], 'all settings', 'Songs, scores and Career stay'),
    resetCareerItem(),
  ],
});

// Settings, Controls.
const controlsMenu = () => ({
  t: 'Controls',
  sub: 'Settings',
  card: () =>
    padsBlocked
      ? '<h2>Controllers</h2><p>This page may not read controllers here. Set yours to its keyboard mode, or use the downloaded game.</p>'
      : '',
  L: () => [
    { h: 'Buttons', s: 'See and change every button', go: () => openMenu(buttonsMenu()) },
    { h: 'Set up the arrows quickly', s: 'Press the four arrows one after another', go: startPadSetup },
    { h: 'Calibrate the timing', s: 'Press along with a beat', go: startMeasuring },
    {
      h: 'Timing by hand',
      s: 'Shift it bit by bit',
      v: opt.off + ' ms',
      go: () => openMenu(timingShiftMenu()),
    },
    valueItem(
      'Arrow buttons on the screen',
      opt.pads ? 'You get four buttons while you play' : 'You tap the sides of the screen',
      onOff(opt.pads),
      nextValue('pads', 2),
    ),
    resetGroupItem('ctl'),
  ],
});

// Controls, Buttons: every action and its buttons.
const buttonsMenu = () => ({
  t: 'Buttons',
  sub: 'Controls',
  card: () => {
    // 1. Show the buttons of the chosen action.
    const a = ACTIONS[chosenIndex()];
    return chosenIndex() < 0
      ? ''
      : a
        ? `<h2>${safeText(a[1])}</h2><p>${
            buttonsOf(a[0])
              .map((k) => safeText(buttonName(k)))
              .join('<br>') || 'No button yet'
          }</p>`
        : '<h2>Standard buttons</h2><p>Undo all changes.</p>';
  },
  L: () => [
    ...ACTIONS.map(([a, n]) => ({
      h: n,
      s: buttonsOf(a).map(buttonName).join(', ') || 'No button yet',
      go: () => openMenu(oneButtonMenu(a)),
    })),
    {
      h: 'Standard buttons',
      s: 'Undo all changes',
      act: 1,
      go: () => {
        // 1. Back to the standard buttons.
        buttons = { ...STANDARD_BUTTONS };
        saveButtons();
        menuSound(1);
        drawMenu();
        toast('The standard buttons are back');
      },
    },
  ],
});

// The buttons of one action.
const oneButtonMenu = (a) => ({
  t: ACTION_NAMES[a],
  sub: 'Buttons',
  card: () =>
    waitingFor
      ? `<h2>${safeText(ACTION_NAMES[a])}</h2><p>Press the button you want on your keyboard, controller or mat. Esc changes nothing.</p>`
      : '',
  L: () =>
    waitingFor
      ? [{ h: 'Waiting for a button', s: 'Esc to stop', act: 1, go: () => {} }]
      : [
          { h: 'Add a button', s: 'Next to the ones below', act: 1, go: () => waitForButton(a) },
          { h: 'Use one button only', s: 'Replaces the ones below', act: 1, go: () => waitForButton(a, 1) },
          ...buttonsOf(a).map((k) => ({
            h: buttonName(k),
            s: 'Remove',
            v: '✕',
            go: () => {
              // 1. Some can't be taken away, or you could get stuck.
              if (k === 'Escape') return toast('Esc always goes back, so you can never get stuck');
              if ('UDLR'.includes(a) && buttonsOf(a).length === 1)
                return toast('This is the only button for ' + ACTION_NAMES[a] + '. Add another one first.');
              // 2. Take it away.
              delete buttons[k];
              saveButtons();
              menuSound(1);
              drawMenu();
            },
          })),
        ],
});

// Makes something that shifts the timing.
const shiftTiming = (v) => () => {
  // 1. Change it, save it, show it.
  opt.off = clamp(opt.off + v, -150, 250);
  saveSettings();
  menuSound(0);
  drawMenu();
};

// The menu to shift the timing by hand.
const timingShiftMenu = () => ({
  t: 'Timing: ' + opt.off + ' ms',
  sub: 'Controls',
  L() {
    // 1. The title shows the value.
    this.t = 'Timing: ' + opt.off + ' ms';
    $('ttl').textContent = this.t;
    return [
      { h: 'I am called late', s: 'Move it 5 ms', act: 1, v: '+5', go: shiftTiming(5) },
      { h: 'I am called early', s: 'Move it 5 ms', act: 1, v: '−5', go: shiftTiming(-5) },
      {
        h: 'Back to zero',
        act: 1,
        go: () => {
          // 1. Back to zero.
          opt.off = 0;
          saveSettings();
          drawMenu();
        },
      },
    ];
  },
});

// Settings, Rules.
const rulesMenu = () => ({
  t: 'Rules',
  sub: 'Settings',
  L: () => [
    valueItem(
      'Failing',
      [
        'An empty life bar ends the song', 'Only if the life bar is empty when the song ends',
        'You always pass, there is no life bar', 'An empty life bar is a fail, but you play on',
      ][opt.fail],
      FAIL_NAMES[opt.fail],
      () => {
        // 1. The next choice, in an order that makes sense.
        opt.fail = [3, 2, 0, 1][opt.fail];
        saveSettings();
        menuSound(1);
        drawMenu();
      },
    ),
    runSpeedItem({ lv: 1 }),
    zoomItem({ lv: 1 }),
    valueItem(
      'Space between notes',
      opt.gap ? 'At least ' + MIN_GAPS[opt.gap] + ' seconds' : 'Set by the difficulty',
      GAP_NAMES[opt.gap],
      nextValue('gap', 5),
    ),
    valueItem(
      'Doubles',
      opt.dbl ? 'Sometimes both arrows at once' : 'One arrow at a time',
      onOff(opt.dbl),
      nextValue('dbl', 2),
    ),
    ...(opt.dbl
      ? [
          doublesItem(),
          valueItem(
            'Pressing doubles',
            opt.jump ? 'You have to press both arrows' : 'One of the two is enough',
            opt.jump ? 'Both' : 'One',
            toggle('jump'),
          ),
        ]
      : []),
    valueItem(
      'Footing',
      opt.foot ? OWN_FEET_HINT[opt.foot - 1] : 'Easy at first, trickier in harder songs',
      opt.foot ? FOOTWORK_NAMES[opt.foot - 1] : 'Auto',
      nextValue('foot', 4),
    ),
    speedItem({ lv: 1 }),
    valueItem(
      'Timing',
      (([a, b, c]) => `Perfect ${a}, Great ${b}, Good ${c} ms`)(
        timingWindow().map((v) => Math.round(v * 1000)),
      ),
      WINDOW_NAMES[opt.tight || 0],
      nextValue('tight', 4),
    ),
    valueItem(
      'Explain new moves',
      opt.noex ? 'Career goes straight into the song too' : 'In Career, before a song with a new move',
      onOff(!opt.noex),
      toggle('noex'),
    ),
    valueItem(
      'Show the arrows',
      opt.help ? 'Always, below the game' : 'Only while learning',
      onOff(opt.help),
      toggle('help'),
    ),
    resetGroupItem('rule'),
  ],
});

// Settings, Looks and sounds.
const looksMenu = () => ({
  t: 'Looks and sounds',
  sub: 'Settings',
  L: () => [
    valueItem(
      'Effects',
      opt.calm ? 'Gentle, no shaking or flashing' : 'The page goes wild when you do well',
      opt.calm ? 'Calm' : 'Full',
      nextValue('calm', 2),
    ),
    valueItem(
      'Camera',
      [
        'The page lies still', 'Leans a little with each part of the song',
        'Swings right into the page, like Vib-Ribbon',
      ][opt.cam],
      CAMERA_NAMES[opt.cam],
      nextValue('cam', 3),
    ),
    valueItem(
      'Slow turn',
      opt.calm ? 'Needs full effects' : 'The view keeps turning a little around the dog',
      onOff(opt.drift),
      nextValue('drift', 2),
    ),
    valueItem('Title song', 'The dog sings on the first screen', opt.song === 0 ? 'Off' : 'On', () => {
      // 1. Music of the title screen on or off.
      nextValue('song', 2)();
      preview();
    }),
    valueItem(
      'Opening',
      'How the first screen begins',
      opt.opn ? OPENINGS[opt.opn - 1].name : 'Random',
      () => {
        // 2. Another opening.
        nextValue('opn', OPENINGS.length + 1)();
        if (run?.title) run.title = 0;
        preview();
      },
    ),
    {
      h: 'Volume',
      s: 'Music and sounds together',
      v: (opt.vol ?? 100) + '%',
      go: () => openMenu(volumeMenu()),
    },
    valueItem('Press sounds', 'What you hear on every press', STEP_SOUND_NAMES[opt.sfx || 0], () => {
      // 3. Let you hear the sound of a step.
      nextValue('sfx', 4)();
      playSoundExample();
    }),
    valueItem('Dog sounds', 'Bark, pop, jump and dig', onOff(opt.dogfx), () => {
      // 4. And the bark.
      nextValue('dogfx', 2)();
      if (opt.dogfx && ac) dogSounds.yap(ac.currentTime + 0.05);
    }),
    { h: 'Full screen', s: 'Or press F', act: 1, go: () => doAction('full') },
    resetGroupItem('look'),
  ],
});

// Stops what is going on behind the menu.
const clearStage = () => {
  // 1. Music off, run gone.
  if (ac) newMusicOutput(1);
  run = null;
};

// Both show the menu again.
const showSettings = () => drawMenu();

// The same, with the name that fits after a lesson.
const showLevels = () => drawMenu();
