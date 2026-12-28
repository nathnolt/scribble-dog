/*
  The "Random" items in the lists. While you stay on one, it has already chosen
  a song, so that you can hear it first.
*/

// A line of text between the items of a menu.
const heading = (h) => ({ lab: 1, h });

// A menu item for a random song out of L.
const randomItem = (L, s, h = 'Random') => ({
  h,
  s,
  v: '▶',
  roll: () => randomOf(L),
  // Play what it has chosen.
  go() {
    if (this.lv !== undefined) {
      pickTune(this.lv);
    } else {
      pickSong(
        this.d,
        L.filter((d) => d.key),
      );
    }
  },
});

// The player has stopped at an item. If it is a random one, let it choose.
function settleRandom() {
  // 1. Is it a random one?
  const s = topMenu();
  const x = s.X?.[s.i];
  if (!x?.roll) {
    if (x) s.rl = null;
    return;
  }
  // 2. Choose once, as long as we stay here.
  if (!s.rl || s.rl.i !== s.i || s.rl.h !== x.h) s.rl = { i: s.i, h: x.h, p: x.roll() };
  const p = s.rl.p;
  if (p === undefined) return;
  // 3. Show what it is.
  let t;
  if (typeof p === 'number') {
    x.lv = p;
    t = GAMES[cur].lv[p][0];
  } else {
    x.d = p;
    t = p.t + (p.a ? ', ' + p.a : '');
  }
  const e = $('list').children[s.i]?.querySelector('small');
  if (e) e.textContent = '♪ ' + t;
}
