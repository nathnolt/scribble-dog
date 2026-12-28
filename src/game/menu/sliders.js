/*
  Sliders: volume, speeds and zoom. They stand upright, so that up is more and
  down is less, also on the pad.
*/

// The menu "Volume".
const volumeMenu = () => ({
  t: 'Volume',
  sub: 'Looks and sounds',
  vol: 'vol',
  L: () => [{ h: 'Back', go: goBack }],
});

// Louder or quieter by d, or straight to abs1.
function setVolume(d, abs1) {
  // 1. Change it, save it, and use it at once.
  opt.vol = clamp(abs1 ?? (opt.vol ?? 100) + d, 0, 100);
  saveSettings();
  if (ac) masterGain.gain.setTargetAtTime(0.82 * masterVolume(), ac.currentTime, 0.02);
  // 2. Show it, and let you hear it.
  drawSlider();
  menuSound(0);
  if (!topMenu()?.vol) toast('Volume ' + opt.vol + '%', 1200);
}

// A slider where the lowest position means "the game decides".
const autoSlider = (k, lo, x) => ({
  get: () => opt[k] || lo,
  set: (v) => {
    opt[k] = v > lo ? v : 0;
    saveSettings();
    useRunSpeed();
  },
  f: (v) => (v > lo ? v + '%' : 'Auto'),
  lo,
  ...x,
});

// Uses the new run speed for the dog in the background.
function useRunSpeed() {
  // 1. Only in the menu.
  if (run && run.g === ribbon && mode === 'levels') {
    const p = chosenSpeed();
    run.s.px = p || run.s.apx || run.s.px;
  }
}
let speedTimer;

// All sliders: from lo to hi in steps of st, how to read and change the value, and the words above and
// below.
const SLIDERS = {
  spd: autoSlider('spd', 50, { hi: 240, st: 10, n: 'Run speed', up: 'faster', dn: 'slower' }),
  zoom: autoSlider('zoom', 45, { hi: 100, st: 5, n: 'Zoom', up: 'closer', dn: 'further' }),
  vol: {
    lo: 0,
    hi: 100,
    st: 5,
    n: 'Volume',
    get: () => opt.vol ?? 100,
    set: (v) => setVolume(0, v),
    f: (v) => v + '%',
    up: 'louder',
    dn: 'quieter',
  },
  rate: {
    lo: 50,
    hi: 150,
    st: 5,
    n: 'Song speed',
    get: () => opt.rate || 100,
    set: (v) => {
      // 1. The song plays again at its new speed when you stop moving.
      opt.rate = v;
      saveSettings();
      clearTimeout(speedTimer);
      speedTimer = setTimeout(() => {
        if (mode === 'levels' && topMenu()?.vol === 'rate') preview();
      }, 140);
    },
    f: (v) => v + '%',
    up: 'faster',
    dn: 'slower',
  },
  own: {
    lo: 0.5,
    hi: 6,
    st: 0.25,
    n: 'Steps a second',
    get: () => ownMix(ownMixKey).a,
    set: (v) => saveOwnMix(ownMixKey, { a: v }),
    f: (v) => v,
    up: 'more',
    dn: 'fewer',
  },
};

// The slider that is on screen.
const currentSlider = () => SLIDERS[topMenu()?.vol];

// Puts it at value v.
const setSlider = (v) => {
  // 1. In whole steps, with a sound.
  const s = currentSlider();
  s.set(clamp(Math.round(v / s.st) * s.st, s.lo, s.hi));
  drawSlider();
  menuSound(0);
};

// One step up or down.
const stepSlider = (d) => {
  const s = currentSlider();
  setSlider(s.get() + Math.sign(d) * s.st);
};

// The slider was dragged: f says how high (0 to 1).
const dragSlider = (f) => {
  const s = currentSlider();
  setSlider(s.lo + (s.hi - s.lo) * clamp(f));
};

// Draws the slider.
function drawSlider() {
  // 1. The height, the number and the words.
  const s = currentSlider() || SLIDERS.vol;
  const v = s.get();
  $('vfill').style.height = (100 * (v - s.lo)) / (s.hi - s.lo) + '%';
  $('vnum').textContent = s.f(v);
  $('vbar').setAttribute('aria-valuenow', v);
  $('vbar').setAttribute('aria-label', s.n);
  $('vup1').textContent = '▲ ' + s.up;
  $('vdn1').textContent = '▼ ' + s.dn;
}
