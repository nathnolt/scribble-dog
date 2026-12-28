/*
  Which button does what. Everything that can be pressed has a name: keys have
  the names of the browser ("KeyA"), buttons of a pad are "b0", "b1", ..., its
  sticks "a0+", "a0-", ... and its hat "h9:-7".
*/

// The standard buttons. A pad needs none: when you set it up, its buttons are added.
const STANDARD_BUTTONS = {
  ArrowLeft: 'L',
  ArrowDown: 'D',
  ArrowUp: 'U',
  ArrowRight: 'R',
  KeyA: 'L',
  KeyS: 'D',
  KeyW: 'U',
  KeyD: 'R',
  KeyJ: 'L',
  KeyK: 'D',
  KeyI: 'U',
  KeyL: 'R',
  Numpad4: 'L',
  Numpad2: 'D',
  Numpad8: 'U',
  Numpad6: 'R',
  Escape: 'back',
  Backspace: 'back',
  Enter: 'start',
  NumpadEnter: 'start',
  Space: 'start',
  PageUp: 'prev',
  PageDown: 'next',
  BracketLeft: 'prev',
  BracketRight: 'next',
  KeyP: 'pause',
  KeyH: 'guide',
  KeyF: 'full',
  KeyM: 'set',
  Minus: 'vdn',
  NumpadSubtract: 'vdn',
  Equal: 'vup',
  NumpadAdd: 'vup',
  b14: 'L',
  b13: 'D',
  b12: 'U',
  b15: 'R',
};

// What a button can do, and how that is called in the menu.
const ACTIONS = [
  ['U', '▲ Up'], ['D', '▼ Down'], ['L', '◀ Left'], ['R', '▶ Right'], ['start', 'Start'], ['back', 'Back'],
  ['pause', 'Pause'], ['next', 'Next song'], ['prev', 'Previous song'], ['vup', 'Louder'],
  ['vdn', 'Quieter'], ['guide', 'Show or hide the arrows'], ['full', 'Full screen'],
  ['set', 'Open the controls'],
];
const ACTION_NAMES = Object.fromEntries(ACTIONS);

// The buttons of the player.
let buttons = load('keys', null) || { ...STANDARD_BUTTONS, ...load('bind', {}) };

// Set while we wait for a button (see listen).
let waitingFor = null;

// Saves them.
const saveButtons = () => save('keys', buttons);

// All buttons for one action.
const buttonsOf = (a) => Object.keys(buttons).filter((k) => buttons[k] === a);

// The name of a button for people.
const buttonName = (k) =>
  /^b\d+$/.test(k)
    ? 'Pad button ' + (+k.slice(1) + 1)
    : /^a\d/.test(k)
      ? 'Pad stick ' + (+k.match(/\d+/)[0] + 1) + k.slice(-1).replace('-', '−')
      : /^h\d/.test(k)
        ? 'Pad hat ' + k.slice(1)
        : {
            ArrowLeft: 'Arrow left',
            ArrowRight: 'Arrow right',
            ArrowUp: 'Arrow up',
            ArrowDown: 'Arrow down',
            Escape: 'Esc',
            BracketLeft: '[',
            BracketRight: ']',
            Minus: '−',
            Equal: '=',
          }[k] ||
          k
            .replace(/^Key|^Digit/, '')
            .replace('Numpad', 'Numpad ')
            .replace(/([a-z])([A-Z])/g, '$1 $2');

// Is k the only button for an arrow? Then it can't be used for something else.
const onlyButtonOf = (k, a) => {
  // 1. What does it do now?
  const o = buttons[k];
  return o && o !== a && 'UDLR'.includes(o) && buttonsOf(o).length === 1 ? o : null;
};

// The button we were waiting for.
function useButton(id) {
  const q = waitingFor;
  // 1. Too soon: that was the press that chose the menu item.
  if (now() < q.t + 0.25) return;
  // 2. Never mind.
  if (id === 'Escape') {
    waitingFor = null;
    clearTimeout(q.to);
    toast('Nothing changed');
    return drawMenu();
  }
  // 3. It is needed somewhere else.
  const o = onlyButtonOf(id, q.a);
  if (o) {
    toast(
      `${buttonName(id)} is the only button for ${ACTION_NAMES[o]}. Give that one another button first.`,
      5000,
    );
    return;
  }
  // 4. Use it.
  waitingFor = null;
  clearTimeout(q.to);
  // 5. Take away the others, if the player asked for that.
  if (q.only) {
    for (const k of buttonsOf(q.a)) {
      if (k !== id) delete buttons[k];
    }
  }
  // 6. Save it, and tell it.
  const was = buttons[id];
  buttons[id] = q.a;
  saveButtons();
  toast(
    buttonName(id) +
      ' is now ' +
      ACTION_NAMES[q.a] +
      (was && was !== q.a ? `, and no longer ${ACTION_NAMES[was]}` : ''),
  );
  drawMenu();
}

// Waits for a button for action a. After nine seconds it stops.
function waitForButton(a, only) {
  // 1. Remember what we wait for.
  waitingFor = {
    a,
    only,
    t: now(),
    to: setTimeout(() => {
      waitingFor = null;
      toast('Nothing changed');
      drawMenu();
    }, 9000),
  };
  // 2. Ask for it.
  drawMenu();
  toast('Press the button for ' + ACTION_NAMES[a] + ' now', 0);
}

// Something was pressed. Gives back if it does anything.
function buttonPressed(id) {
  // 1. We were waiting for it.
  if (waitingFor) {
    useButton(id);
    return true;
  }
  // 2. We are setting up the pad.
  if (mode === 'wiz') {
    padSetupPress(id);
    return true;
  }
  // 3. Otherwise do what belongs to it.
  const a = buttons[id];
  if (!a) return false;
  doAction(a);
  return true;
}
