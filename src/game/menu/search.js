/*
  Searching for a song: at once in the lists that we have, and on the internet
  after Enter.
*/

// Looks for all words of q in the songs of P. Titles that begin with it come first.
const findSongs = (P, q) => {
  // 1. The words.
  const w = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!w.length) return [];
  const o = [];
  // 2. Every word must be in the title, the artist or the style.
  for (const d of P) {
    const t = String(d.t).toLowerCase();
    const s = t + ' ' + String(d.a || '').toLowerCase() + ' ' + String(d.k || d.c || '').toLowerCase();
    if (w.every((x) => s.includes(x)))
      o.push([t.startsWith(w[0]) ? 0 : w.every((x) => t.includes(x)) ? 1 : 2, o.length, d]);
  }
  // 3. The best ones first.
  return o.sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => x[2]);
};

// The search menu. o says where to look: loc = our own lists, aud = Audius, mod = The Mod Archive.
function searchMenu(sub, o) {
  let q = '';
  let H1 = [];
  let pg = [];
  let pn = [];
  let done = 0;
  // 1. ask() starts the search on the internet.
  const ask = (v) => {
    pg = [];
    pn = [];
    // 1.1 Audius.
    if (o.aud) {
      pg.push(pager(audiusPages(v, '')));
      pn.push('Audius');
    }
    // 1.2 The Mod Archive.
    if (o.mod && archiveKey) {
      pg.push(pager(archivePages('filename_or_songtitle', v)));
      pn.push('The Mod Archive');
    }
    s.pg = pg;
    // 1.3 Get the first pages.
    pg.forEach((a) => a.get());
  };
  // 2. The menu itself.
  const s = {
    t: 'Search',
    sub,
    find: 'Artist, song or style',
    i: 0,
    get qv() {
      return q;
    },
    // Something was typed: search in our own lists right away.
    type(v) {
      // 1. Is it something new?
      v = v.trim().slice(0, 80);
      if (v === q) return;
      q = v;
      // 2. Look, and forget what came from the internet.
      H1 = o.loc ? findSongs(o.loc(), q) : [];
      pg = [];
      pn = [];
      s.pg = [];
      done = 0;
      s.i = s.bk || 0;
      drawMenu();
    },
    // Enter: search on the internet too.
    run(v) {
      s.type(v);
      // 1. Only once for the same text.
      if (q && !done) {
        done = 1;
        ask(q);
        drawMenu();
      }
    },
    // The list.
    L() {
      // 1. Nothing typed yet.
      if (!q)
        return [{ h: 'Type what you look for', s: 'Then press Enter', act: 1, go: () => $('q').focus() }];
      const far = o.aud || (o.mod && archiveKey);
      const many = pg.length + (o.loc ? 1 : 0) > 1;
      const r = [];
      // 2. Our own songs.
      if (o.loc) {
        if (many && H1.length) r.push(heading(o.name || 'In the game'));
        const cap = many || (far && !done) ? 8 : 40;
        r.push(...songRows(H1.slice(0, cap)));
        if (H1.length > cap)
          r.push({
            h: `${H1.length - cap} more`,
            s: 'See all of them',
            go: () => openMenu(songsMenu('“' + q + '”', sub, () => H1)),
          });
      }
      // 3. Songs from the internet.
      pg.forEach((a, i) => {
        if (many) r.push(heading(pn[i]));
        r.push(...pageRows(a, pn[i]));
      });
      // 4. The item that starts that search.
      if (far && !done)
        r.push({
          h:
            'Search ' +
            [o.aud ? 'Audius' : '', o.mod && archiveKey ? 'The Mod Archive' : '']
              .filter(Boolean)
              .join(' and '),
          s: 'Or press Enter',
          act: 1,
          go: () => s.run(q),
        });
      // 5. Without a key: send the player to the website.
      if (o.mod && !archiveKey) {
        if (r.length && o.only) r.push(heading('The whole archive'));
        if (o.only) r.push(archiveWebsite(q), ...(NET ? [keyItem()] : []));
      }
      // 6. Nothing at all.
      if (!r.length) r.push({ h: 'Nothing found', s: 'Try fewer letters', act: 1, go: () => $('q').focus() });
      return r;
    },
  };
  return s;
}

// The menu item that opens it.
const searchItem = (sub, s, o) => ({ h: 'Search', s, v: '🔍', go: () => openMenu(searchMenu(sub, o)) });
