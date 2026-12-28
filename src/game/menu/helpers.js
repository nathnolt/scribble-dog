/*
  Small helpers for the menus.
*/

// The timer of the message.
let toastTimer;

// Shows a short message at the bottom.
function toast(s, ms = 3500) {
  // 1. Show it.
  $('toast').textContent = s;
  $('toast').hidden = !s;
  // 2. And take it away after a while (0 = leave it).
  clearTimeout(toastTimer);
  if (ms) toastTimer = setTimeout(() => ($('toast').hidden = true), ms);
}

// Gives the page the main colour of the game.
const setAccent = () => document.documentElement.style.setProperty('--acc', GAMES[cur].acc);

// Shows or hides the menu.
const showMenu = (on) => {
  // 1. The rest is done by the styles.
  document.body.classList.toggle('playing', !on);
  document.body.classList.toggle('pads', !!opt.pads);
  $('esc').hidden = on;
};

// Goes around: after the last comes the first.
const wrap = (i, n) => ((i % n) + n) % n;

// The name under which a score is saved.
const scoreKey = (g, k, df) =>
  g.id + '.' + k + '.' + df + (df === 4 ? '.' + ownId(ownMix(typeof k === 'number' ? 't' + k : k)) : '');

// The built-in tune that lends its rules to an opened song.
const songTune = (g) => 3;

// Saves the settings.
const saveSettings = () => save('opt', opt);

// One or two stars for a good score.
const medal = (g, v) => (v === undefined ? '' : v >= 85 ? '★★' : v >= 60 ? '★' : '');

// The best score as text.
const bestScore = (g, k, df) => {
  // 1. Is there one?
  const v = best[scoreKey(g, k, df)];
  return v === undefined ? '' : v + '% ' + medal(g, v);
};

// Makes text safe to put in the page.
const safeText = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// One random thing out of a list.
const randomOf = (L) => L[Math.floor(Math.random() * L.length)];

// The menus that are open. The last one is on screen, the one before it is where "Back" goes.
const menus = [];

// The menu that is on screen.
const topMenu = () => menus[menus.length - 1];

// Is this a phone or a tablet?
const isTouch = matchMedia('(pointer:coarse)').matches;
