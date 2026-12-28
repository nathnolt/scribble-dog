/*
  What happens when you press something: in a song, in the menu, everywhere.
*/

// Stops for a moment, or goes on.
function togglePause(p) {
  // 1. Only in a song.
  if (mode !== 'play') return;
  // 2. The whole sound stops, and with it the clock of the music.
  paused = p;
  if (p) {
    ac.suspend();
  } else {
    ac.resume();
  }
  toast(p ? 'Paused. Press P or Enter to go on' : '', 0);
}

// Did the first press happen? (See below.)
let hasWoken = 0;

// Does action a. All keys, pads and touches end up here.
function doAction(a) {
  // 1. The song lab is open.
  if (lab) return labTap(a);
  // 2. Things that work everywhere: full screen, arrows, pause, volume.
  if (a === 'full') {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      goFullScreen();
    }
    return;
  }
  if (a === 'guide') {
    opt.help = !opt.help;
    saveSettings();
    if (run && !run.les) run.help = opt.help;
    return;
  }
  if (a === 'pause') return togglePause(!paused);
  if (a === 'vup' || a === 'vdn') return setVolume(a === 'vup' ? 5 : -5);
  // 3. Is it an arrow, or the next song?
  const d = DIR[a];
  const dir = a in DIR;
  const sw = a === 'next' ? 1 : a === 'prev' ? -1 : 0;
  // 4. Light up the pad picture.
  if (dir) flash[d] = now();
  // 5. Setting up something: back stops it, an arrow counts.
  if (tapping || measuring || padSetup) {
    if (a === 'back') {
      tapping = measuring = padSetup = null;
      clearStage();
      return drawMenu();
    }
    if (measuring) return dir && measurePress();
    if (tapping) return dir && tapBeat();
    return;
  }
  // 6. In a song.
  if (mode === 'play') {
    // 6.1 Back to the menu.
    if (a === 'back') return drawMenu();
    // 6.2 The next song.
    if (sw && lastPick) return nextSong(sw);
    // 6.3 Paused: only Start does something.
    if (paused) {
      if (a === 'start') togglePause(false);
      return;
    }
    // 6.4 Start skips the lessons.
    if (a === 'start') return skipLessons(run);
    // 6.5 An arrow: that is what it's all about.
    if (dir) pressArrow(run, d);
    return;
  }
  // 7. The menu was opened a moment ago; this press was still meant for the song.
  if (now() < lock) return;
  // 8. The very first press only switches on the music of the title screen.
  if (!hasWoken && topMenu().home && dir && opt.song !== 0) {
    hasWoken = 1;
    return;
  }
  if (a === 'U') {
    // 9.A Up.
    moveChoice(-1);
  } else if (a === 'D') {
    // 9.B Down.
    moveChoice(1);
  } else if (sw) {
    // 9.C Five at once.
    moveChoice(sw * 5);
  } else if (a === 'R' || a === 'start') {
    // 9.D Choose.
    confirmChoice();
  } else if (a === 'L' || a === 'back') {
    // 9.E Back.
    if (topMenu().over) {
      menus.pop();
      goBack();
    } else {
      goBack();
    }
  } else if (a === 'set' && topMenu().t !== 'Controls') {
    // 9.F The controls.
    openMenu(controlsMenu());
  }
}
