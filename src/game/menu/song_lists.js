/*
  Lists of songs in the menu. Long lists are cut into parts ("Aba to Des"), so
  that you never have to walk through hundreds of songs with your feet.
*/

// More songs than this get cut in parts.
const SPLIT = 50;

// The title without signs in front, for sorting.
const plainTitle = (t) => String(t).replace(/^[^\p{L}\p{N}]+/u, '') || String(t);

// Sorts by title.
const byName = (a, b) =>
  plainTitle(a.t).localeCompare(plainTitle(b.t), undefined, { numeric: true, sensitivity: 'base' });

// The first letters of a title, for the names of the parts.
const firstLetters = (t) => {
  // 1. One capital, then small letters.
  const x = plainTitle(t).slice(0, 3).trim();
  return x[0]?.toUpperCase() + x.slice(1).toLowerCase();
};

// Turns a list into menu items, in parts when it is long.
function splitList(L, sub, row) {
  // 1. Short enough.
  if (L.length <= SPLIT) return L.map((d) => row(d));
  // 2. How many parts?
  const n = min(12, Math.ceil(L.length / 40));
  const o = [];
  // 3. Each part is a menu of its own.
  for (let i = 0; i < n; i++) {
    const c = L.slice(Math.round((i * L.length) / n), Math.round(((i + 1) * L.length) / n));
    const h = `${firstLetters(c[0].t)} to ${firstLetters(c[c.length - 1].t)}`;
    o.push({
      h,
      vid: c[0].l ? groupLabel(c.flatMap((x) => x.l)) : groupLabel(c),
      s: c.length + (c[0].key ? ' songs' : ' artists'),
      go: () =>
        openMenu({
          t: h,
          sub,
          i: c[0].key ? 1 : 0,
          L: () => [
            ...(c[0].key ? [randomItem(c, 'Any of these ' + c.length)] : []),
            ...splitList(c, sub, row),
          ],
        }),
    });
  }
  return o;
}

// A list of songs as menu items.
const songRows = (L, sub) =>
  splitList(L.length > SPLIT ? [...L].sort(byName) : L, sub, (d) =>
    d.lv !== undefined
      ? { lv: d.lv, h: d.t, s: d.a, go: () => pickTune(d.lv) }
      : songItem(
          d,
          L.filter((x) => x.lv === undefined),
        ),
  );

// A menu with songs, with a random one on top.
const songsMenu = (t, sub, L) => ({
  t,
  sub,
  i: 1,
  L: () => {
    // 1. The random one, and then the songs.
    const l = L();
    return [
      ...(l.length
        ? [
            randomItem(
              l.filter((d) => d.lv === undefined),
              'Any of these ' + l.length,
            ),
          ]
        : []),
      ...songRows(l, t),
    ];
  },
});

// Puts things together that give the same answer to f.
const groupBy = (L, f) => {
  const m = new Map();
  // 1. Add each one to its group.
  for (const d of L) {
    const k = f(d);
    if (k !== undefined) {
      if (m.has(k)) {
        m.get(k).push(d);
      } else {
        m.set(k, [d]);
      }
    }
  }
  return m;
};

// Menu items for groups of songs.
const groupRows = (L, f, sub, order) => {
  // 1. Make the groups, sort them, and make the items.
  const m = groupBy(L, f);
  return [...m]
    .sort(order ? (a, b) => order.indexOf(a[0]) - order.indexOf(b[0]) : () => 0)
    .map(([k, l]) => ({
      h: k,
      vid: groupLabel(l),
      s: l.length + (l.length === 1 ? ' song' : ' songs'),
      go: () => openMenu(songsMenu(k, sub, () => l)),
    }));
};
