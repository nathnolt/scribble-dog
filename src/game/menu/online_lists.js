/*
  Lists of songs that come from the internet: Audius and The Mod Archive. They
  come in pages, and "More" gets the next one.
*/

// The list that the last random song came from.
let randomFrom = null;

// A random song from everything. First a random list, then a song from it, so that the big lists don't
// win every time.
const randomSong = () => {
  // 1. Which lists may we use?
  const V = opt.vid;
  const F = LIBRARY.filter((d) => d.ok);
  const I1 = steadyOnly(RECORDED);
  const T1 = steadyOnly(TRACKER_SONGS);
  const N1 = steadyOnly(MIDI_SONGS);
  const p = (V ? [I1, T1, N1] : [I1, I1, T1, N1, F, F, ARCHIVE, openedSongs, OWN_FOLDER]).filter(
    (l) => l.length,
  );
  // 2. Choose.
  randomFrom = p.length ? randomOf(p) : TRACKER_SONGS;
  return randomOf(randomFrom);
};

// Plays one.
function playRandom() {
  // 1. Choose and play.
  const d = randomSong();
  pickSong(d, randomFrom);
}

// A list that is loaded page by page. ask1 gets one page.
const pager = (ask1) => {
  const a = {
    L: [],
    n: undefined,
    busy: 0,
    err: 0,
    end: 0,
    show() {
      // 1. Show it, if the player is still looking.
      if (mode === 'levels' && topMenu().pg?.includes(a)) drawMenu();
    },
    async get() {
      // 1. Busy already.
      if (a.busy) return;
      // 2. Ask for the next page.
      a.busy = 1;
      a.err = 0;
      a.show();
      try {
        // 3.A Add what is new.
        const r = await ask1(a.n);
        a.n = r.next;
        a.end = r.end;
        const have = new Set(a.L.map((d) => d.key));
        a.L.push(...r.L.filter((d) => !have.has(d.key)));
      } catch (e) {
        // 3.B It didn't work.
        a.err = e === 'key' ? 2 : 1;
      }
      // 4. Show it.
      a.busy = 0;
      a.show();
    },
  };
  return a;
};

// Such a list as menu items, with a last line that says how it goes.
const pageRows = (a, who) => [
  ...a.L.map((d) => songItem(d, a.L)),
  a.busy
    ? { h: 'Looking…', s: 'Asking ' + who, go() {}, act: 1 }
    : a.err === 2
      ? { h: 'The key does not work', s: who + ' does not know it', go: () => openMenu(keyMenu()), act: 1 }
      : a.err
        ? { h: 'Try again', s: who + ' did not answer. Are you online?', go: a.get, act: 1 }
        : a.end
          ? { h: a.L.length ? 'That is all' : 'Nothing found', s: who, go() {}, act: 1 }
          : { h: 'More from ' + who, s: 'The next songs', go: a.get, act: 1 },
];

// A menu with such a list.
const onlineMenu = (t, who, f) => {
  const a = pager(f);
  const s = {
    t,
    sub: who,
    pg: [a],
    i: 0,
    L: () => [...(a.L.length ? [randomItem(a.L, 'One of these')] : []), ...pageRows(a, who)],
  };
  // 1. Get the first page after the menu is on screen.
  setTimeout(async () => {
    await a.get();
    if (a.L.length && s.i === s.bk) {
      s.i++;
      s.rl = null;
      a.show();
    }
  });
  return s;
};

// Pages of Audius.
const audiusPages = (q, g) => (n) => askAudius(q, g, n || 0);

// The Mod Archive only lets you search with a personal key.
let archiveKey = load('mak', '');

// Its kinds of music, with their numbers.
const ARCHIVE_GENRES = [
  ['Chiptune', 54], ['Demo style', 55], ['Electronic', 1], ['House', 10], ['Techno', 7], ['Trance', 71],
  ['Drum and bass', 6], ['Breakbeat', 9], ['Dance', 3], ['Ambient', 2], ['Chillout', 106], ['Synth pop', 61],
  ['Pop', 12], ['Disco', 58], ['Funk', 32], ['Jazz', 29], ['Rock', 13], ['Metal', 36], ['Hip-hop', 22],
  ['Reggae', 27], ['Ska', 24], ['Orchestral', 50], ['Piano', 59], ['Video game', 8], ['Comedy', 45],
  ['Christmas', 72], ['Halloween', 82],
];

// Pages of The Mod Archive.
const archivePages =
  (type, q) =>
  async (n = 1) => {
    // 1. Ask. The answer is XML.
    const r = await fetch(
      `https://modarchive.org/data/xml-tools.php?key=${encodeURIComponent(archiveKey)}&request=search&type=${type}&query=${encodeURIComponent(q)}&page=${n}`,
    );
    if (!r.ok) throw 0;
    const x = new DOMParser().parseFromString(await r.text(), 'text/xml');
    // 2. one() reads one field.
    const one = (e, t) => e.getElementsByTagName(t)[0]?.textContent.trim() || '';
    // 3. Did it say that something is wrong?
    const er = one(x, 'error');
    if (er) {
      if (/key/i.test(er)) throw 'key';
      if (/no results|not found/i.test(er)) return { L: [], end: 1 };
      throw 0;
    }
    // 4. Make our own entries, and leave out files that we can't open.
    const L = [];
    for (const m of x.getElementsByTagName('module')) {
      const f = one(m, 'filename');
      const id = +one(m, 'id');
      const A = m.getElementsByTagName('artist')[0];
      const a = A ? one(A, 'alias') : one(m, 'alias');
      if (id && (!f || TRACKER_FILE.test(f)))
        L.push(archiveSong(id, (one(m, 'songtitle') || f).slice(0, 60), a.slice(0, 40)));
    }
    return { L, next: n + 1, end: n >= (+one(x, 'totalpages') || 1) };
  };

// Opens a page in a new tab.
const openWeb = (u) => {
  // 1. The browser stopped it: show the address.
  if (!window.open(u, '_blank', 'noopener'))
    toast('Open this page yourself: ' + u.replace('https://', ''), 9000);
};

// A menu item that searches on their website.
const archiveWebsite = (q) => ({
  h: 'Search on their website',
  s: 'Download a song there, then drop it here',
  go: () =>
    openWeb(
      'https://modarchive.org/index.php?request=search&search_type=filename_or_songtitle&submit=Find&query=' +
        encodeURIComponent(q || ''),
    ),
});

// The menu item for the search key.
const keyItem = () => ({
  h: archiveKey ? 'Your search key' : 'Search the whole archive in here',
  s: archiveKey ? 'Change it or take it out' : 'Needs a key from The Mod Archive',
  go: () => openMenu(keyMenu()),
  act: 1,
});

// The menu where you put in that key.
const keyMenu = () => ({
  t: 'Search key',
  sub: 'The Mod Archive',
  find: 'Paste your key, then Enter',
  i: 0,
  run(v) {
    // 1. Save the key.
    archiveKey = v.replace(/[^\w-]/g, '').slice(0, 80);
    save('mak', archiveKey);
    $('q').value = '';
    toast(archiveKey ? 'Saved in this browser. Search is ready to try' : 'That is not a key', 4000);
    // 2. Go back, or let the player try again.
    if (archiveKey) {
      goBack();
    } else {
      drawMenu();
    }
  },
  card: () =>
    '<h2>A key for The Mod Archive</h2><p>They only let programs search with a personal key. Ask for one on their forum: say it is a dance pad game that you play yourself, and that it is not for sale. Someone there looks at it by hand.</p><p class="dim">The key stays in this browser and only goes to The Mod Archive.</p>',
  L: () => [
    {
      h: 'Ask for a key',
      s: 'Opens their forum',
      go: () => openWeb('https://modarchive.org/forums/index.php?topic=1950.0'),
    },
    ...(archiveKey
      ? [
          {
            h: 'Take my key out',
            s: 'Searching here stops working',
            act: 1,
            go: () => {
              // 1. Take it out.
              archiveKey = '';
              save('mak', '');
              toast('Your key is gone');
              goBack();
            },
          },
        ]
      : []),
  ],
});
