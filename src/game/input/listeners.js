/*
  Connects the page to the game: keyboard, pads, touch, mouse and the window.
*/

// The keyboard.
addEventListener('keydown', (e) => {
  // 1. Leave the shortcuts of the browser alone.
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const tg = e.target;
  // 2. The song lab has its own keys.
  if (lab && labKey(e)) return;
  // 3. Typing in the search field.
  if (tg.id === 'q') {
    const c = e.code;
    if (c === 'Enter' || c === 'NumpadEnter') {
      // 3.1.A Enter: search.
      e.preventDefault();
      const q = tg.value.trim().slice(0, 80);
      const s = topMenu();
      tg.blur();
      if (q) {
        s.run?.(q);
      } else {
        drawMenu();
      }
    } else if (['Escape', 'ArrowDown', 'ArrowUp'].includes(c) || (c === 'ArrowLeft' && !tg.value)) {
      // 3.1.B Out of the field.
      e.preventDefault();
      tg.blur();
      if (c === 'ArrowLeft') {
        goBack();
      } else {
        drawMenu();
      }
    }
    return;
  }
  // 4. What does this key do?
  const a = buttons[e.code];
  // 5. The key is held down: only walk through the menu and change the volume.
  if (e.repeat) {
    if (a || waitingFor) e.preventDefault();
    if (waitingFor) return;
    if ((mode === 'levels' && (a === 'U' || a === 'D')) || a === 'vup' || a === 'vdn') doAction(a);
    return;
  }
  // 6. A link: let the browser follow it.
  if (tg.tagName === 'A' && (e.code === 'Enter' || e.code === 'Space')) return;
  // 7. The sound is on, so this is not the very first press.
  if (ac?.state === 'running') hasWoken = 1;
  // 8. Start the sound, and do it.
  if (e.code !== 'Escape') audio();
  if (buttonPressed(e.code || e.key)) e.preventDefault();
});

// Set when the page is not allowed to read pads.
let padsBlocked = false;

// What each pad looked like the last time.
const padStates = {};

// Reads all pads. Browsers don't tell when a button goes down, so we have to keep looking.
function readPads() {
  let g;
  try {
    // 1.A Ask for them.
    g = navigator.getGamepads?.() || [];
  } catch {
    // 1.B Not allowed here.
    padsBlocked = true;
    return;
  }
  // 2. Go through them.
  for (const p of g) {
    if (!p) continue;
    // 2.1 The first time: remember how its sticks stand when nobody touches them.
    const s = (padStates[p.index] ||= { b: [], a: p.axes.map((v) => ({ rest: v, id: '' })) });
    // 2.2 Its buttons: only the moment that they go down counts.
    p.buttons.forEach((q, i) => {
      const v = q.pressed;
      if (v && !s.b[i]) buttonPressed('b' + i);
      s.b[i] = v;
    });
    // 2.3 Its sticks. Many mats use these for the arrows.
    p.axes.forEach((v, i) => {
      const z = (s.a[i] ||= { rest: v, id: '' });
      let id = '';
      if (abs(z.rest) > 1.01) {
        // 2.3.1.A A hat: it rests outside the normal range and has a value for each direction.
        if (abs(v) <= 1.01) id = 'h' + i + ':' + Math.round(v * 7);
      } else if (abs(z.rest) < 0.3 && abs(v) > 0.6) {
        // 2.3.1.B A stick that is pushed far enough.
        id = 'a' + i + (v > 0 ? '+' : '-');
      }
      // 2.3.2 Only when it has just changed.
      if (id && id !== z.id) buttonPressed(id);
      z.id = id;
    });
  }
}

// Touching or clicking the picture.
canvas.addEventListener('pointerdown', (e) => {
  // 1. Only while playing.
  audio();
  if (!['play', 'cal', 'tap'].includes(mode)) return;
  // 2. Which side of the screen was it?
  const q = canvas.getBoundingClientRect();
  const x = (e.clientX - q.left) / q.width - 0.5;
  const y = (e.clientY - q.top) / q.height - 0.5;
  doAction(abs(x) > abs(y) ? (x < 0 ? 'L' : 'R') : y < 0 ? 'U' : 'D');
});

// The page is hidden or visible again.
document.addEventListener('visibilitychange', () => {
  if (!ac) return;
  if (document.hidden) {
    // 1.A Hidden: pause.
    if (mode === 'play' && !paused) {
      togglePause(true);
    } else if (mode === 'levels') {
      ac.suspend();
    }
  } else if (mode === 'levels') {
    // 1.B Back in the menu: the music may go on.
    ac.resume();
  }
});

// Collects small steps of the mouse wheel.
let wheelRest = 0;

// The wheel moves a slider.
$('win').addEventListener(
  'wheel',
  (e) => {
    // 1. Otherwise it just scrolls.
    if (!topMenu()?.vol) return;
    e.preventDefault();
    // 2. One step for every 50.
    wheelRest += e.deltaY;
    while (abs(wheelRest) > 50) {
      moveChoice(wheelRest > 0 ? 1 : -1);
      wheelRest -= 50 * Math.sign(wheelRest);
    }
  },
  { passive: false },
);

// Switches between looks for touch and for a mouse.
const setTouch = (on) => {
  // 1. The rows can have another height now.
  if (document.body.classList.contains('touch') !== on) {
    document.body.classList.toggle('touch', on);
    if (topMenu()?.X)
      requestAnimationFrame(() => {
        roll.c = null;
        markChosen(1);
      });
  }
};

// Start with the right one.
if (isTouch) document.body.classList.add('touch');
addEventListener(
  'pointerdown',
  (e) => setTouch(e.pointerType === 'touch' || (e.pointerType === 'pen' && isTouch)),
  true,
);

// The buttons with arrows on the screen (only when they are switched on in the settings).
for (const b of $('pads').children) {
  // 1. Press.
  b.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    b.classList.add('on');
    doAction(b.dataset.k);
  });
  // 2. Let go.
  for (const k of ['pointerup', 'pointercancel', 'pointerleave']) {
    b.addEventListener(k, () => b.classList.remove('on'));
  }
  b.addEventListener('contextmenu', (e) => e.preventDefault());
}

// Typing in the search field.
$('q').addEventListener('input', (e) => topMenu()?.type?.(e.target.value));

// Clicking in the list.
$('win').addEventListener('click', (e) => {
  // 1. On which item?
  const b = e.target.closest('button');
  if (!b) return;
  // 2. Start the sound.
  audio();
  roll.hold = 1;
  hasWoken = 1;
  b.blur();
  // 3. We were waiting for a button: stop that.
  if (waitingFor) {
    clearTimeout(waitingFor.to);
    waitingFor = null;
    toast('Nothing changed');
    return drawMenu();
  }
  // 4. A heading does nothing.
  const s = topMenu();
  const i = +b.dataset.i;
  if (s.X[i]?.lab) return;
  // 5. Another item than before.
  if (s.i !== i) {
    s.i = i;
    tellMenu(s);
    // 5.1 Songs: the first click chooses, the second one plays. So you can listen first.
    if (isSong(s.X[i])) {
      menuSound(0);
      markChosen();
      clearTimeout(previewTimer);
      previewTimer = setTimeout(() => {
        if (mode === 'levels' && topMenu() === s) preview();
      }, 60);
      // 5.1.1 Explain that twice.
      const n = load('twice', 0);
      if (n < 2)
        setTimeout(() => {
          if (mode === 'levels' && topMenu() === s && s.i === i) {
            save('twice', n + 1);
            toast(
              (document.body.classList.contains('touch') ? 'Tap' : 'Click') + ' the song again to choose it',
              4000,
            );
          }
        }, 900);
      return;
    }
    markChosen();
  }
  // 6. Do it.
  confirmChoice();
});

// Dragging a slider.
{
  // 1. Where on the slider?
  const vb = $('vbar');
  const set = (e) => {
    const q = vb.getBoundingClientRect();
    dragSlider(1 - (e.clientY - q.top) / q.height);
  };
  // 2. Press and move.
  vb.addEventListener('pointerdown', (e) => {
    // 2.1 Hold on to it, also when the finger moves off the slider.
    e.stopPropagation();
    audio();
    vb.setPointerCapture(e.pointerId);
    set(e);
  });
  vb.addEventListener('pointermove', (e) => {
    e.stopPropagation();
    if (vb.hasPointerCapture(e.pointerId)) set(e);
  });
}

// Goes to full screen.
const goFullScreen = () => {
  // 1. What to say if it doesn't work.
  const no = () =>
    toast(
      /iPhone|iPod/.test(navigator.userAgent)
        ? 'An iPhone does not allow full screen for web pages'
        : 'Full screen is not allowed here. The downloaded game can do it',
      5000,
    );
  // 2. Ask for it.
  const e = document.documentElement;
  const go = e.requestFullscreen || e.webkitRequestFullscreen;
  try {
    if (go) {
      go.call(e)?.catch?.(no);
    } else {
      no();
    }
  } catch {
    no();
  }
};

// Where the last touch was.
let lastTouch = null;

// Remembers it.
addEventListener(
  'touchstart',
  (e) => {
    // 1. The place and the time.
    const q = e.touches[0];
    lastTouch = q ? [q.clientX, q.clientY, now()] : null;
  },
  { capture: true, passive: true },
);

// Phones make small buttons easier to hit, so a tap near the full screen button can end up on it.
$('fs').addEventListener('pointerdown', (e) => {
  // 1. It was next to it: treat it as a tap on the picture.
  const q = $('fs').getBoundingClientRect();
  if (
    mode === 'play' &&
    e.pointerType === 'touch' &&
    (e.clientX < q.left || e.clientX > q.right || e.clientY < q.top || e.clientY > q.bottom)
  )
    canvas.dispatchEvent(
      new PointerEvent('pointerdown', {
        clientX: e.clientX,
        clientY: e.clientY,
        pointerId: e.pointerId,
        pointerType: 'touch',
        bubbles: true,
        cancelable: true,
      }),
    );
});

// The button for full screen.
$('fs').onclick = (e) => {
  $('fs').blur();
  // 1. The finger was next to it: ignore it.
  const q = $('fs').getBoundingClientRect();
  if (
    lastTouch &&
    now() - lastTouch[2] < 1 &&
    (lastTouch[0] < q.left || lastTouch[0] > q.right || lastTouch[1] < q.top || lastTouch[1] > q.bottom)
  )
    return;
  doAction('full');
};

// Full screen has changed.
addEventListener('fullscreenchange', () => {
  // 1. Show the right sign on the button.
  const on = !!document.fullscreenElement;
  $('fs').classList.toggle('on', on);
  $('fs').setAttribute('aria-label', on ? 'Leave full screen' : 'Full screen');
});

// The button in the corner, and the one for Back.
$('esc').onclick = () => doAction('back');
$('bk').onclick = () => doAction('back');

// The window has another size.
addEventListener('resize', () => {
  // 1. Put the list in the right place.
  if (topMenu()?.X) {
    roll.c = null;
    roll.hold = 0;
    markChosen();
  }
});
