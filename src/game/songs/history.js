/*
  The songs that were played last, and where each song can be found in the menu.
*/

// Songs that were played, the last one first.
const recentSongs = load('recent', []).filter((d) => d && d.key && d.t);

// Puts a song on top of that list.
function rememberSong(d) {
  // 1. Take it out of its old place.
  const i = recentSongs.findIndex((x) => x.key === d.key);
  if (i === 0) return;
  if (i > 0) recentSongs.splice(i, 1);
  // 2. And put it on top. Forty at most.
  recentSongs.unshift(d);
  if (recentSongs.length > 40) recentSongs.pop();
  // 3. Save only what is needed to find it again.
  save(
    'recent',
    recentSongs
      .filter((x) => !x.file || x.folder)
      .map(({ key, t, a, url, far, mod, id, lic, link, b, c, folder, js }) => ({
        key,
        t,
        a,
        url,
        far,
        mod,
        id,
        lic,
        link,
        b,
        c,
        folder,
        js,
      })),
  );
}

// All songs that we know.
const allSongs = () => [
  ...RECORDED,
  ...MIDI_SONGS,
  ...TRACKER_SONGS,
  ...OWN_FOLDER,
  ...LIBRARY,
  ...ARCHIVE,
  ...openedSongs,
];

// The list for the menu.
const recentList = () => {
  // 1. Use the entry of today if there still is one, and leave out what can't be played now.
  const m = new Map(allSongs().map((d) => [d.key, d]));
  return recentSongs
    .map((d) => m.get(d.key) || d)
    .filter((d) => (NET || !d.far) && (!opt.vid || freeToUse(d)));
};

// In which menu is this song?
const whereIs = (d) =>
  ({
    s: 'Default songs, Recorded songs',
    n: 'Default songs, MIDI songs',
    m: 'Default songs, Tracker songs',
    x: 'Your music, Songs folder',
    l: 'Free library' + (d.ok ? ', Checked songs' : '') + (d.c ? ', ' + d.c : ''),
    a: 'The Mod Archive' + (ARCHIVE.some((x) => x.key === d.key) ? ", Members' favourites" : ', a surprise'),
    o: ['Your music', ...(d.dir || [])].join(', '),
  })[d.key.split('-')[0][0]] || '';
