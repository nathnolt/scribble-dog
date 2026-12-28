/*
  The menus where you choose the music.
*/

// The built-in tunes as a list.
const builtInTunes = () =>
  GAMES[cur].lv.map((l, i) => ({
    lv: i,
    key: 't' + i,
    t: l[0],
    a: 'Built-in tune, ' + (STYLE_NAMES[l[1]] || ''),
  }));
const MOREINFO =
  'This web page may not fetch music from other sites. The downloaded game can: it streams a big free library, The Mod Archive and Audius, and all of them can be searched.';

// "Choose the music": the first menu, with all places where songs come from.
const musicMenu = () => ({
  t: 'Choose the music',
  sub: '',
  i: openedSongs.length + OWN_FOLDER.length ? 0 : 1,
  L: () => [
    {
      h: 'Your music',
      vid: 0,
      s:
        openedSongs.length + OWN_FOLDER.length
          ? openedSongs.length + OWN_FOLDER.length + ' songs'
          : 'Nothing yet, add some at the bottom',
      go: () => openMenu(ownMusicMenu()),
      info: 'Your own songs, sorted by the folders they came from.',
    },
    {
      h: 'Default songs',
      vid: 2,
      s:
        RECORDED.length +
        MIDI_SONGS.length +
        TRACKER_SONGS.length +
        GAMES[cur].lv.length +
        ' that come with the game',
      go: () => openMenu(defaultSongsMenu()),
      info: 'Recorded songs, MIDI songs, tracker songs and built-in tunes, by mood or by kind.',
    },
    heading('API'),
    ...(NET
      ? [
          {
            h: 'Free library',
            vid: 1,
            s: LIBRARY.length.toLocaleString('en') + ' public domain songs',
            go: () => openMenu(libraryMenu()),
            info: 'Streamed as you pick them. Browse by style or artist, or search.',
          },
          ...(opt.vid
            ? []
            : [
                {
                  h: 'The Mod Archive',
                  vid: 0,
                  s: 'Tracker music since the Amiga',
                  go: () => openMenu(archiveMenu()),
                  info: "The members' favourites from the biggest collection of tracker music, a surprise out of the whole archive, or your own search.",
                },
                {
                  h: 'Audius',
                  vid: 0,
                  s: 'New music, by style or search',
                  go: () => openMenu(audiusMenu()),
                  info: 'Independent artists share their music here. See what is trending, or search for an artist, song or mood.',
                },
              ]),
        ]
      : [
          ...(opt.vid
            ? []
            : [
                {
                  h: 'The Mod Archive',
                  vid: 0,
                  s: ARCHIVE.length + ' tracker classics, to download there',
                  go: () =>
                    openMenu({
                      t: 'The Mod Archive',
                      sub: 'Opens their page. Download it, then drop it here',
                      L: () => [
                        archiveWebsite(),
                        ...ARCHIVE.map((d) => ({ song: 1, h: d.t, s: d.a, go: () => openWeb(d.link) })),
                      ],
                    }),
                  info: 'These classics may be downloaded, but not packed into this game. In the downloaded game they play by themselves.',
                },
              ]),
          {
            h: 'Free library and Audius',
            s: 'In the downloaded game',
            go: () => toast(MOREINFO, 9000),
            info: MOREINFO,
          },
        ]),
    heading('Anywhere'),
    searchItem('Everywhere', 'In all the music above', {
      loc: () => [
        ...(opt.vid ? [] : [...openedSongs, ...OWN_FOLDER]),
        ...RECORDED,
        ...MIDI_SONGS,
        ...TRACKER_SONGS,
        ...builtInTunes(),
        ...LIBRARY,
        ...(NET && !opt.vid ? ARCHIVE : []),
      ],
      aud: NET && !opt.vid,
      mod: NET && !opt.vid,
    }),
    {
      h: 'Random song',
      s: 'From anywhere',
      v: '▶',
      roll: randomSong,
      go() {
        // 1. The random song.
        pickSong(this.d, randomFrom?.includes(this.d) ? randomFrom : [this.d]);
      },
    },
    ...(recentList().length
      ? [
          {
            h: 'Recently heard',
            s: 'Find a song again, also a random one',
            go: () =>
              openMenu({
                ...songsMenu('Recently heard', 'The last one first', recentList),
                i: 0,
                L: () => recentList().map((d) => songItem(d, recentList())),
              }),
          },
        ]
      : []),
    freeSongsItem(),
    addItem(),
  ],
});

// The songs that come with the game, sorted by feeling. The names are the keys from songs/sources.js.
const MOODS = {
  'Synthwave and night':
    's-runner s-eighties s-collisions s-robotic s-daydreams s-prowler s-danced s-cyber s-drama s-retro m-midnight_drive.xm n-vaporwave.mid n-andromeda.mid n-neutron_stars.mid n-the_berggren_malde_complex.mid',
  'Dance and electronic':
    's-skytrance s-discobits s-happy s-boogie s-breath n-gods_of_trance.mid n-rhythmove.mid m-PCM_AKKORD3.mptm m-headspin.xm m-Brute_VII_2.it m-SketchB_1.mptm',
  'Chiptune and games':
    's-meowsic s-misty s-hardmode s-legends m-8bitMelody.xm m-puppylandCLEAN.it m-doggoCLEAN.it m-haydenCLEAN.it m-Menu_Song.xm m-the_fridge_is_hungry.xm m-which_brand_of_mustard_shall_i_buy.xm m-raspberry_jam.xm n-theme_song.mid',
  'Adventure and battle':
    's-lobsters n-airship.mid n-battle_2.mid n-chase.mid n-pirates.mid n-town.mid n-the_journey_continues.mid n-fountain_of_the_fairies.mid n-history.mid m-Evil_boss.xm m-Wander_in_a_dungeon.xm m-CaveHubTrash2Game.mptm s-puppet',
  Chill:
    'm-my_street.xm m-blue_intermission.xm m-napping_on_a_cloud.xm n-casual_afternoon.mid n-rainy_streets.mid n-chrissy.mid n-valentin.mid n-the_invisible_gardener.mid',
};

// Gives each song its mood.
for (const k in MOODS) {
  // 1. Write it on the songs.
  const s = new Set(MOODS[k].split(' '));
  for (const d of [...RECORDED, ...MIDI_SONGS, ...TRACKER_SONGS]) {
    if (s.has(d.key)) d.c = k;
  }
}

// Songs that are fun but have no steady beat to walk on. They are kept apart.
const UNSTEADY = new Set(
  's-solitude s-universe s-danced s-retro s-cyber n-pirates.mid n-theme_song.mid n-ambiguity.mid n-casual_afternoon.mid n-the_invisible_gardener.mid n-rainy_streets.mid n-gods_of_trance.mid m-midnight_drive.xm m-doggoCLEAN.it m-CaveHubTrash2Game.mptm m-puppylandCLEAN.it m-Brute_VII_2.it m-The_Great_Hazelnut_Disaster.it m-ChildMaurice.mptm m-SketchB_1.mptm m-PCM_AKKORD3.mptm'.split(
    ' ',
  ),
);

// Songs with the clearest beat, the best first. This was measured.
const BEST_KEYS =
  's-runner s-skytrance t15 s-meowsic s-drama s-discobits m-which_brand_of_mustard_shall_i_buy.xm s-lobsters t13 s-eighties n-chase.mid s-boogie s-hardmode m-headspin.xm t8 s-happy s-misty m-raspberry_jam.xm s-robotic t18 n-rhythmove.mid s-collisions m-haydenCLEAN.it s-daydreams t23 s-prowler n-battle_2.mid s-legends m-the_fridge_is_hungry.xm t7 m-Wander_in_a_dungeon.xm s-puppet'.split(
    ' ',
  );

// Leaves out the songs of LOW.
const steadyOnly = (L) => L.filter((d) => !UNSTEADY.has(d.key));

// The best songs as a list.
const bestSongs = () => {
  // 1. Look them up.
  const m = new Map([...RECORDED, ...MIDI_SONGS, ...TRACKER_SONGS, ...builtInTunes()].map((d) => [d.key, d]));
  return BEST_KEYS.map((k) => m.get(k)).filter(Boolean);
};

// "Default songs": everything that comes with the game.
const defaultSongsMenu = () => {
  // 1. The lists, and the menu.
  const all = steadyOnly([...RECORDED, ...MIDI_SONGS, ...TRACKER_SONGS]);
  const low = [...RECORDED, ...MIDI_SONGS, ...TRACKER_SONGS].filter((d) => UNSTEADY.has(d.key));
  const top = bestSongs();
  const MO = [...Object.keys(MOODS), 'Odd ones'];
  return {
    t: 'Default songs',
    sub: '',
    i: 0,
    L: () => [
      {
        h: 'Best to play',
        vid: 2,
        s: top.length + ' songs with a beat you can feel',
        info: 'Every song in the game was measured. These have the clearest, steadiest beat, and some speed.',
        go: () =>
          openMenu({
            ...songsMenu('Best to play', 'Default songs', () => top),
            L: () => [
              randomItem(
                [
                  ...top.filter((d) => d.lv === undefined),
                  ...top.filter((d) => d.lv !== undefined).map((d) => d.lv),
                ],
                'Any of these ' + top.length,
              ),
              ...songRows(top, 'Best to play'),
            ],
          }),
      },
      searchItem('Default songs', 'By name or artist', { loc: () => [...all, ...low, ...builtInTunes()] }),
      randomItem([...all, ...GAMES[cur].lv.keys()], 'Any of the ' + (all.length + GAMES[cur].lv.length)),
      heading('By mood'),
      ...groupRows(all, (d) => d.c || 'Odd ones', 'Default songs', MO),
      heading('By kind'),
      ...(RECORDED.length
        ? [
            {
              h: 'Recorded songs',
              vid: 2,
              s: steadyOnly(RECORDED).length + ' songs, synthwave and beats',
              info: 'Ordinary recordings. The game finds the beat by listening.',
              go: () => openMenu(songsMenu('Recorded songs', 'Default songs', () => steadyOnly(RECORDED))),
            },
          ]
        : []),
      {
        h: 'MIDI songs',
        vid: 2,
        s: steadyOnly(MIDI_SONGS).length + " songs, played by the page's own band",
        info: 'The file holds the notes, and the game plays them on sampled instruments. Everything you press is checked against those notes.',
        go: () => openMenu(songsMenu('MIDI songs', 'Default songs', () => steadyOnly(MIDI_SONGS))),
      },
      ...(TRACKER_SONGS.length
        ? [
            {
              h: 'Tracker songs',
              vid: 2,
              s: steadyOnly(TRACKER_SONGS).length + ' songs, like on the Amiga',
              info: 'The file holds the notes and the instruments. Everything you press is checked against those notes.',
              go: () => openMenu(songsMenu('Tracker songs', 'Default songs', () => steadyOnly(TRACKER_SONGS))),
            },
          ]
        : []),
      {
        h: 'Built-in tunes',
        vid: 2,
        s: GAMES[cur].lv.length + ' tunes, played by the page itself',
        go: () => openMenu(tunesMenu()),
        info: 'No download at all: the page has a band of its own that plays these.',
      },
      heading('Less steady'),
      {
        h: 'Slower and odd ones',
        vid: 2,
        s: low.length + ' songs, never picked by chance',
        info: 'Songs with a vague beat, long quiet parts or a loose tempo. Nice to hear, harder to play.',
        go: () => openMenu(songsMenu('Slower and odd ones', 'Default songs', () => low)),
      },
    ],
  };
};

// The menu item to add your own songs, and the menu behind it.
const addItem = () => ({
  h: 'Add your own songs',
  s: 'Files or whole folders',
  add: 1,
  v: '+',
  go: () => openMenu(addMenu()),
  info: 'MP3, WAV, OGG, FLAC, MIDI and tracker files. You can also drop files and folders anywhere on the page.',
});

// The menu behind it.
const addMenu = () => ({
  t: 'Add your own songs',
  sub: 'They stay on this device',
  L: () => [
    {
      h: 'Add a folder',
      s: 'With all the folders inside it',
      add: 1,
      v: '+',
      go: () => $('dir').click(),
      info: 'Every folder becomes a category under Your music. Add as many as you like, one after another, or drop several on the page at once.',
    },
    { h: 'Add songs', s: 'Pick one or more files', add: 1, v: '+', go: () => $('file').click() },
    ...(FROM_DISK && Object.keys(folderSongs).length
      ? [
          {
            h: 'Play the default songs offline',
            s: [...RECORDED, ...TRACKER_SONGS, ...MIDI_SONGS].some((d) => d.file)
              ? 'They are ready'
              : 'Pick the folder “songs” next to the game',
            go: () => $('dir').click(),
            info: 'A browser may not read files next to a page by itself. Pick that folder once, and no internet is needed.',
          },
        ]
      : []),
  ],
});

// In which folders a song of the player was, and all songs in a folder.
const folderOf = (d) => d.dir || [];

// All songs in the folder p, also in the folders inside it.
const songsIn = (p) => openedSongs.filter((d) => p.every((x, i) => folderOf(d)[i] === x));

// "Your music": the songs of the player, folder by folder. p is the folder we are in.
function ownMusicMenu(p = []) {
  return {
    t: p.length ? p[p.length - 1] : 'Your music',
    sub: p.length > 1 ? p.slice(0, -1).join(' / ') : p.length ? 'Your music' : 'Stays on this device',
    mine: 1,
    dir: p,
    i: openedSongs.length ? 1 : 0,
    L: () => {
      // 1. Which songs are here, which folders, and which songs that are not in a folder?
      const all = songsIn(p);
      const n = p.length;
      const subs = [
        ...groupBy(
          all.filter((d) => folderOf(d).length > n),
          (d) => folderOf(d)[n],
        ),
      ].sort((a, b) => a[0].localeCompare(b[0], undefined, { numeric: true, sensitivity: 'base' }));
      const loose = all.filter((d) => folderOf(d).length === n);
      const X = n ? [] : OWN_FOLDER;
      // 2. Put it together.
      return [
        ...(all.length > 9
          ? [searchItem(n ? p[n - 1] : 'Your music', 'By name or folder', { loc: () => songsIn(p) })]
          : []),
        ...(all.length > 1 ? [randomItem(all, 'Any of these ' + all.length)] : []),
        ...(X.length
          ? [
              {
                h: 'Songs folder',
                vid: 0,
                s: X.length + ' listed in songs.js',
                go: () => openMenu(songsMenu('Songs folder', 'Your music', () => X)),
              },
            ]
          : []),
        ...subs.map(([k, l]) => {
          // 2.1 How many folders are in this one?
          const q = new Set(l.filter((d) => folderOf(d).length > n + 1).map((d) => folderOf(d)[n + 1])).size;
          return {
            h: k,
            vid: 0,
            s:
              l.length +
              (l.length === 1 ? ' song' : ' songs') +
              (q ? `, ${q} ${q === 1 ? 'folder' : 'folders'} inside` : ''),
            go: () => openMenu(ownMusicMenu([...p, k])),
          };
        }),
        ...(subs.length && loose.length ? [heading('Songs')] : []),
        ...songRows(loose, n ? p[n - 1] : 'Your music'),
        ...(all.length || X.length
          ? []
          : [
              {
                h: 'Nothing here yet',
                s: 'Add a file or a whole folder',
                act: 1,
                go: () => openMenu(addMenu()),
              },
            ]),
        addItem(),
      ];
    },
  };
}

// The kinds of music in the free library.
const LIBRARY_KINDS = [
  'Jazz and swing', 'Lo-fi and chill', 'Synthwave and electronic', 'Chiptune', 'Rock and metal',
  'Battle and boss', 'Dungeon and spooky', 'Town, fields and adventure', 'Happy and funny',
  'Piano and orchestra', 'All the others',
];

// The songs that were checked by hand (they are in the list from the start).
for (const d of LIBRARY) {
  d.ok = 1;
}

// The library itself is packed in the page. It is unpacked when the game is running.
if (NET) {
  engine.lib = async () => {
    try {
      // 1.A Unpack it.
      // 1.A.1 From text to bytes, and then unzip.
      const z = atob((typeof BIN === 'undefined' ? $('lib').textContent : BIN.lib).trim());
      const b = new Uint8Array(z.length);
      for (let i = 0; i < z.length; i++) {
        b[i] = z.charCodeAt(i);
      }
      const T = await new Response(
        new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip')),
      ).text();
      const have = new Map(LIBRARY.map((d) => [d.key, d]));
      // 1.A.2 One song on each line.
      for (const l of T.split('\n')) {
        const [n, p, t, a, c] = l.split('\t');
        const k = 'l-' + n + p;
        const o = have.get(k);
        if (o) {
          o.k = LIBRARY_KINDS[c];
        } else {
          LIBRARY.push({
            key: k,
            t,
            a,
            k: LIBRARY_KINDS[c],
            c: LIBRARY_KINDS[c],
            url: githubUrl(n, p),
            far: 1,
            lic: PUBLIC_DOMAIN,
            page: pageUrl(p),
            mod: TRACKER_FILE.test(p) ? 1 : undefined,
          });
        }
      }
      // 1.A.3 Songs without a kind.
      for (const d of LIBRARY) {
        d.k ||= LIBRARY_KINDS[10];
      }
      // 1.A.4 Show it, if the player is looking at a menu.
      if (mode === 'levels' && menus.length > 1 && document.activeElement !== $('q')) drawMenu();
    } catch (e) {
      // 1.B It didn't work; the game goes on without it.
      console.warn('library', e);
    }
  };
}

// The menu of the free library.
const libraryMenu = () => {
  // 1. The checked songs first, then everything by kind and by artist.
  const ok = LIBRARY.filter((d) => d.ok);
  return {
    t: 'Free library',
    sub: 'Public domain, streamed from the web',
    i: 0,
    L: () => [
      searchItem('Free library', 'By song, artist or style', { loc: () => LIBRARY }),
      randomItem(ok, 'One of the checked songs'),
      {
        h: 'Checked songs',
        vid: 1,
        s: ok.length + ' with a clear beat',
        info: 'Songs that the beat finder follows well.',
        go: () =>
          openMenu({
            t: 'Checked songs',
            sub: 'Free library',
            i: 1,
            L: () => [
              randomItem(ok, 'Any of the ' + ok.length),
              ...groupRows(ok, (d) => d.c, 'Checked songs'),
            ],
          }),
      },
      {
        h: 'Artists',
        s: 'From A to Z',
        go: () =>
          openMenu({
            t: 'Artists',
            sub: 'Free library',
            L: () =>
              splitList(
                [...groupBy(LIBRARY, (d) => d.a || 'Unknown')].map(([t, l]) => ({ t, l })).sort(byName),
                'Artists',
                (x) => ({
                  h: x.t,
                  vid: groupLabel(x.l),
                  s: x.l.length + (x.l.length === 1 ? ' song' : ' songs'),
                  go: () => openMenu(songsMenu(x.t, 'Artists', () => x.l)),
                }),
              ),
          }),
      },
      heading('By style'),
      ...groupRows(LIBRARY, (d) => d.k, 'Free library', LIBRARY_KINDS),
    ],
  };
};

// The menu of The Mod Archive.
const archiveMenu = () => ({
  t: 'The Mod Archive',
  sub: 'Tracker music since the Amiga',
  i: 1,
  L: () => [
    searchItem(
      'The Mod Archive',
      archiveKey ? 'The whole archive' : 'The favourites here, or their website',
      { loc: () => ARCHIVE, mod: 1, only: 1, name: 'Favourites' },
    ),
    {
      h: 'Surprise me',
      s: 'Any tune out of the archive',
      v: '▶',
      roll: randomArchiveSong,
      go() {
        // 1. Play the surprise.
        pickSong(this.d, [this.d]);
        loadSong(this.d);
      },
    },
    {
      h: "Members' favourites",
      vid: 0,
      s: ARCHIVE.length + ' classics',
      go: () => openMenu(songsMenu('Favourites', 'The Mod Archive', () => ARCHIVE)),
    },
    ...(archiveKey
      ? [
          heading('By style'),
          ...ARCHIVE_GENRES.map(([h, id]) => ({
            h,
            vid: 0,
            s: 'From the archive',
            go: () => openMenu(onlineMenu(h, 'The Mod Archive', archivePages('genre', id))),
          })),
        ]
      : []),
    keyItem(),
  ],
});

// The menu of Audius.
const audiusMenu = () => ({
  t: 'Audius',
  sub: 'Music by independent artists',
  i: 1,
  L: () => [
    searchItem('Audius', 'Artist, song or mood', { aud: 1 }),
    {
      h: 'Trending now',
      vid: 0,
      s: 'In every style',
      go: () => openMenu(onlineMenu('Trending now', 'Audius', audiusPages('', ''))),
    },
    heading('By style'),
    ...GENRES.map((g) => ({
      h: g,
      vid: 0,
      s: 'Trending this month',
      go: () => openMenu(onlineMenu(g, 'Audius', audiusPages('', g))),
    })),
  ],
});
