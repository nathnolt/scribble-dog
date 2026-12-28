/*
  Where the songs come from. Every song in the menu is an entry with: key (its
  own name), t and a (title and artist), url or file, lic (the licence), page
  or link (where it was found), far (it comes from the internet), mod (it is a
  file for a tracker, a music program from the nineties).
*/

// Which files are tracker music, and which are MIDI?
const TRACKER_FILE = /\.(mod|xm|it|s3m|mptm|stm|mtm|669|med|okt|ult|far|amf|dbm|umx|mo3)$/i;
const MIDI_FILE = /\.(mid|midi|kar)$/i;

// May this version get songs from the internet? The page itself says so.
const NET = !!window.NET;

// A list of songs in the folder next to the game, if there is one.
const LOCAL = window.SONGFILES || [];

// Places on the internet: a file of the OpenGameArt collection, its page, and the Audius service.
const githubUrl = (n, p) =>
  'https://raw.githubusercontent.com/zuujis-cc0/opengameart-music' +
  (n ? '-' + n : '') +
  '/HEAD/' +
  p.split('/').map(encodeURIComponent).join('/');

// The page of a song on OpenGameArt.
const pageUrl = (p) => 'https://opengameart.org/content/' + p.split('/')[0];
const PUBLIC_DOMAIN = 'public domain (CC0)';
const AUDIUS = 'https://api.audius.co/v1';
const AUDIUS_APP = 'app_name=ScribbleDog';

// Was the page opened from the disk? Then the browser doesn't let us read files next to it, except as
// scripts.
const FROM_DISK = location.protocol === 'file:';

// The songs from that folder.
const folderSongs = {};
for (const f of LOCAL) {
  folderSongs[f.id] = f;
}

// Uses the file in the folder, if it is there.
const preferFolder = (d, id) => {
  // 1. Look it up.
  const f = folderSongs[id];
  return f
    ? FROM_DISK && !/\.js$/.test(f.file)
      ? { ...d, folder: f.file.split('/').pop() }
      : { ...d, url: f.file, far: 0, js: /\.js$/.test(f.file) }
    : d;
};

// The songs that come with the game: recordings, tracker files and MIDI files.
const RECORDED = SONGS.map((s) =>
  preferFolder(
    {
      key: 's-' + s.id,
      t: s.t,
      a: s.a,
      id: s.id,
      url: NET ? githubUrl(s.n, s.p) : 'songs/' + s.id + '.mp3',
      far: NET,
      lic: PUBLIC_DOMAIN,
      page: pageUrl(s.p),
    },
    s.id,
  ),
);
const TRACKER_SONGS = MODS.map((m) =>
  preferFolder(
    {
      key: 'm-' + m.f,
      t: m.t,
      a: m.a,
      mod: 1,
      id: m.f,
      url: NET ? githubUrl(m.n, m.p) : 'tunes/' + m.f,
      far: NET,
      lic: PUBLIC_DOMAIN,
      page: pageUrl(m.p),
    },
    m.f,
  ),
);
const MIDI_SONGS = MIDIS.map((m) =>
  preferFolder(
    {
      key: 'n-' + m.f,
      t: m.t,
      a: m.a,
      id: m.f,
      url: NET ? githubUrl(m.n, m.p) : 'midi/' + m.f,
      far: NET,
      lic: PUBLIC_DOMAIN,
      page: pageUrl(m.p),
    },
    m.f,
  ),
);
const known = new Set([...SONGS.map((s) => s.id), ...MODS.map((m) => m.f), ...MIDIS.map((m) => m.f)]);

// Songs that the player has put in the folder himself.
const OWN_FOLDER = LOCAL.filter((f) => !known.has(f.id)).map((f) => ({
  key: 'x-' + f.id,
  t: f.t || f.id,
  a: f.a || 'songs folder',
  id: f.id,
  url: f.file,
  folder: FROM_DISK ? f.file.split('/').pop() : undefined,
  js: /\.js$/.test(f.file),
  mod: TRACKER_FILE.test(f.file.replace(/\.js$/, '')),
  lic: f.lic || 'from your songs folder',
}));

// The big free library. Each line is [collection, path, title, artist, tempo, category].
const LIBRARY = NET
  ? LIB.map(([n, p, t, a, b, c]) => ({
      key: 'l-' + n + p,
      t,
      a,
      b,
      c,
      url: githubUrl(n, p),
      far: 1,
      lic: PUBLIC_DOMAIN,
      page: pageUrl(p),
    }))
  : [];

// An entry for a song of The Mod Archive.
const archiveSong = (id, t, a) => ({
  key: 'a-' + id,
  t,
  a: a || 'The Mod Archive',
  mod: 1,
  far: 1,
  url: 'https://api.modarchive.org/downloads.php?moduleid=' + id,
  lic: 'from The Mod Archive',
  link: 'https://modarchive.org/module.php?' + id,
});
const ARCHIVE = CLASSICS.map((c) => archiveSong(...c));

// Songs that the player opened himself.
const openedSongs = [];

// A random song of The Mod Archive.
const randomArchiveSong = () => {
  // 1. They have numbers.
  const id = 33000 + Math.floor(Math.random() * 179000);
  const d = archiveSong(id, 'Mystery tune', 'Number ' + id);
  d.rnd = 6;
  return d;
};

// The kinds of music on Audius.
const GENRES = [
  'Electronic', 'House', 'Techno', 'Trance', 'Drum & Bass', 'Dubstep', 'Disco', 'Funk', 'Hip-Hop/Rap', 'Pop',
  'Rock', 'Metal', 'Jazz', 'Lo-Fi',
];

// Asks Audius for a page of songs: by search text q, or the most played ones of genre g.
async function askAudius(q, g, off) {
  const N = 20;
  // 1. Ask.
  const r = await fetch(
    q
      ? `${AUDIUS}/tracks/search?${AUDIUS_APP}&query=${encodeURIComponent(q)}&limit=${N}&offset=${off}`
      : `${AUDIUS}/tracks/trending?${AUDIUS_APP}&time=month${g ? '&genre=' + encodeURIComponent(g) : ''}&limit=${N}&offset=${off}`,
  );
  if (!r.ok) throw 0;
  // 2. Only songs that may be played, of a normal length.
  const d = (await r.json()).data || [];
  return {
    end: !d.length,
    next: off + N,
    L: d
      .filter(
        (t) =>
          t.is_streamable !== false &&
          !t.is_stream_gated &&
          t.access?.stream !== false &&
          t.duration >= 60 &&
          t.duration <= 420,
      )
      .map((t) => ({
        key: 'u-' + t.id,
        t: String(t.title).slice(0, 60),
        a: String(t.user?.name || '').slice(0, 40),
        b: t.bpm,
        url: `${AUDIUS}/tracks/${encodeURIComponent(t.id)}/stream?${AUDIUS_APP}`,
        far: 1,
        lic: 'streamed from Audius',
        link: /^\/[^/]/.test(t.permalink || '') ? 'https://audius.co' + t.permalink : '',
      })),
  };
}

// Songs that came in as a script (see DISK) say SONG(id, data).
const boxed = {};
window.SONG = (id, b64) => {
  boxed[id] = b64;
};

// Loads such a song.
const loadAsScript = (d) =>
  new Promise((ok, no) => {
    // 1. Add a script tag.
    const s = document.createElement('script');
    s.src = d.url;
    // 2. It has arrived: take the text and turn it into bytes.
    s.onload = () => {
      s.remove();
      const t = boxed[d.id];
      delete boxed[d.id];
      // 2.1 Nothing in it.
      if (!t) return no(4);
      const z = atob(t);
      const b = new Uint8Array(z.length);
      for (let i = 0; i < z.length; i++) {
        b[i] = z.charCodeAt(i);
      }
      ok(b.buffer);
    };
    s.onerror = () => no(4);
    document.head.append(s);
  });
