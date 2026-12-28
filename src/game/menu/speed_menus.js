/*
  Sliders for speed and zoom, and the menu for doubles. They are in the
  settings and also below the difficulties of a song.
*/

// A menu with a slider. `vol` is the name of the setting that it changes.
const sliderMenu = (t, sub, vol, o = {}) => ({ t, sub, vol, ...o, L: () => [{ h: 'Back', go: goBack }] });

// The menu items that open such a slider.
const speedItem = (o) => ({
  h: 'Song speed',
  s: 'Slower or faster music',
  v: (opt.rate || 100) + '%',
  go: () => openMenu(sliderMenu('Song speed', '100% is normal. The music keeps its pitch', 'rate', o)),
});

// The item for how fast the dog runs.
const runSpeedItem = (o) => ({
  h: 'Run speed',
  s: 'How fast the dog goes, not the music',
  v: opt.spd ? opt.spd + '%' : 'Auto',
  go: () => openMenu(sliderMenu('Run speed', 'A faster dog puts more space between the notes', 'spd', o)),
});

// The item for the zoom.
const zoomItem = (o) => ({
  h: 'Zoom',
  s: 'How much of the road you see',
  v: opt.zoom ? opt.zoom + '%' : 'Auto',
  go: () => openMenu(sliderMenu('Zoom', 'Auto looks further ahead in fast songs', 'zoom', o)),
});

// All three.
const sliderItems = (o) => [speedItem(o), runSpeedItem(o), zoomItem(o)];

// The pairs of arrows, in the order of PAIRS, and what they are in the game.
const PAIR_NAMES = [
  ['▲ ▶', 'Balloon up high'], ['◀ ▼', 'Bee in the sand'], ['▲ ◀', 'Hornet from the top'],
  ['▼ ▶', 'Balloon on the ground'], ['◀ ▶', 'A balloon and a bee'], ['▲ ▼', 'Treasure in the pit'],
];

// "Kinds of doubles": which pairs may come.
const doublesMenu = (o = {}) => ({
  t: 'Kinds of doubles',
  sub: 'Two arrows at once',
  ...o,
  card() {
    // 1. Count how often each one is in this song.
    const s = o.d || o.lv !== undefined ? statsOf(currentDifficulty(), o.lv, o.d) : null;
    return `<h2>Kinds of doubles</h2>${!opt.dbl ? '<p>Doubles are off now. Tick or change something here and they come back.</p>' : s ? (s.nd ? `<p>In this song on ${LEVEL_NAMES[currentDifficulty()] || 'this level'}: ${s.nd}</p><ul>${PAIR_NAMES.map(([k, n], i) => `<li><span>${k} ${n}</span><b>${s.kinds[i]}</b></li>`).join('')}</ul>` : `<p>No doubles in this song on ${LEVEL_NAMES[currentDifficulty()] || 'this level'}.</p>`) : ''}<p class="dim">For Quick play and your own steps. Career teaches them in its own order.</p>`;
  },
  L: () => {
    // 1. Every change here also switches doubles on.
    const set = (f) => () => {
      // 1.1 Change it.
      f();
      opt.dbl = 1;
      // 1.2 Save it and show it.
      saveSettings();
      menuSound(1);
      drawMenu();
    };
    // 2. The items.
    return [
      valueItem(
        'How they are mixed',
        opt.dmix ? 'Mostly the ones close to your feet' : 'Every kind about equally often',
        opt.dmix ? 'Easy on the feet' : 'Evenly',
        set(() => {
          opt.dmix = opt.dmix ? 0 : 1;
        }),
      ),
      heading('Which ones'),
      ...PAIR_NAMES.map(([k, n], i) => ({
        h: k,
        s: n,
        v: (opt.dset >> i) & 1 ? '☑' : '☐',
        go: () =>
          opt.dset === 1 << i
            ? toast('One kind has to stay. Switch doubles off under Settings, Rules')
            : set(() => {
                opt.dset ^= 1 << i;
              })(),
      })),
      {
        h: 'All kinds',
        s: 'Tick them all again',
        act: 1,
        go: set(() => {
          opt.dset = 63;
        }),
      },
    ];
  },
});

// The item for the kinds of doubles.
const doublesItem = (o) => ({
  h: 'Kinds of doubles',
  s: opt.dmix ? 'Mostly the ones close to your feet' : 'Every kind about equally often',
  v: opt.dbl ? PAIR_NAMES.filter((_, i) => (opt.dset >> i) & 1).length + ' of 6' : 'Off',
  go: () => openMenu(doublesMenu(o)),
});
