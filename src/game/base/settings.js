/*
  Everything the game remembers between visits. It all goes in the browser's
  localStorage, under names that start with "faa.". `opt` holds the settings of
  the player, `best` the high scores, `taught` which lessons were done and
  `bind` which button of the pad means what.
*/

// Reads a saved value, or gives back `d` when there is none.
const load = (k, d) => {
  try {
    // 1.A Read the text and turn it back into a value.
    return JSON.parse(localStorage.getItem('faa.' + k)) ?? d;
  } catch {
    // 1.B Nothing saved, or saving is not allowed here: use the default.
    return d;
  }
};

// Saves a value. It is no problem when the browser doesn't allow it.
const save = (k, v) => {
  // 1. Write it as text; a full or blocked storage is ignored.
  try {
    localStorage.setItem('faa.' + k, JSON.stringify(v));
  } catch {}
};

// The settings of a new player.
const DEFAULT_SETTINGS = {
  jump: true,
  tight: 0,
  help: false,
  noex: false,
  spd: 0,
  gap: 0,
  dbl: 1,
  cam: 1,
  drift: 1,
  song: 1,
  opn: 0,
  vol: 100,
  foot: 0,
  dogfx: 1,
  rate: 100,
  fail: 1,
  zoom: 0,
  dmix: 0,
  dset: 63,
  vid: 0,
  pads: 0,
  calm: +matchMedia('(prefers-reduced-motion:reduce)').matches,
  off: 0,
  diff: 0,
  ver: 3,
};

// The settings now: the defaults, with the saved ones on top.
const opt = {
  ...DEFAULT_SETTINGS,
  ...((o) => {
    // 1. A very old version saved "fail" by accident: forget that.
    if (!(o.ver >= 2) && !o.fail) delete o.fail;
    // 2. Older versions saved a step number for speed and zoom: turn it into a real value.
    if (o.ver !== 3) {
      o.spd = [0, 90, 120, 150, 190][o.spd] || 0;
      o.zoom = [0, 100, 80, 65, 50][o.zoom] || 0;
    }
    // 3. Mark the settings as up to date.
    return { ...o, ver: 3 };
  })(load('opt', {})),
};
const best = load('best2', {});
const taught = load('taught', {});
let bind = load('bind', {});

// 1. Once, for players from before this setting: show double arrows as they were made.
if (!opt.v4) {
  opt.dbl = 1;
  opt.v4 = 1;
}

// 1. Once: the lessons were rewritten, so the old marks no longer count.
if (!taught.dog4) {
  delete taught.rib1;
  delete taught.rib2;
  taught.dog4 = 1;
  save('taught', taught);
}

// The name of the difficulty of a run, as shown on screen.
const levelName = (r) =>
  r.own?.mix
    ? 'practice: ' + r.own.name.toLowerCase() + ', ' + STEP_NAMES[+r.own.id.slice(-1)].toLowerCase()
    : LEVEL_NAMES[r.df];

// Names of the difficulties, and how much faster the built-in tunes go on each.
const LEVEL_NAMES = ['Easy', 'Normal', 'Hard', 'Expert', 'My own'];
const TEMPO = [0.9, 1, 1.1, 1.22, 1, 1];
