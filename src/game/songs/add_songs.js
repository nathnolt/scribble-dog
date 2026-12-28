/*
  Your own songs: with the button, a whole folder, or dropped on the page.
*/

// Can we play this file?
const isMusic = (f) =>
  /^audio\//.test(f.type) ||
  /\.(mp3|wav|ogg|oga|opus|m4a|aac|flac|webm|mp4)$/i.test(f.name) ||
  TRACKER_FILE.test(f.name) ||
  MIDI_FILE.test(f.name);

// Adds files to "Your music".
function addSongs(fs) {
  // 1. Only music, by name.
  const l = fs.filter(isMusic).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
  if (!l.length) return toast('No music in there. MP3, WAV, OGG, FLAC, MIDI and tracker files work.', 5000);
  let one;
  let home1 = 0;
  const tops = new Set();
  // 2. Go through them.
  for (const f of l) {
    // 2.1 One of our own songs, from the folder of the game: use it for that song.
    const k = [...RECORDED, ...MIDI_SONGS, ...TRACKER_SONGS, ...OWN_FOLDER].find((x) => x.folder === f.name);
    if (k) {
      k.file = f;
      k.far = 0;
      home1++;
      continue;
    }
    // 2.2 In which folder was it?
    const dir = (f.webkitRelativePath || f.rel || '').split('/').slice(0, -1);
    const pa = dir.join('/');
    // 2.3 Two songs can have the same name in other folders.
    let key = 'own-' + f.name;
    const m0 = openedSongs.find((m) => m.key === key);
    if (m0 && folderOf(m0).join('/') !== pa) key = 'own-' + pa + '/' + f.name;
    // 2.4 Make an entry for it, or replace the old one.
    const d = {
      key,
      t: f.name.replace(/\.[^.]+$/, '').slice(0, 60),
      a: dir[dir.length - 1] || 'Your music',
      c: pa,
      dir,
      file: f,
    };
    const i = openedSongs.findIndex((m) => m.key === d.key);
    if (i < 0) {
      openedSongs.push(d);
    } else {
      openedSongs[i] = d;
    }
    // 2.5 Forget what we knew about the old file.
    delete beatCache[d.key];
    delete fileCache[d.key];
    if (track?.sid === d.key) track = null;
    tops.add(dir[0] || '');
    one = d;
  }
  // 3. Only songs that we knew already.
  if (home1 && !one) {
    toast(home1 + ' default songs are ready now');
    return mode === 'levels' ? drawMenu() : 0;
  }
  // 4. The song lab is open: show it there.
  if (lab) return labSong(one);
  // 5. Open "Your music".
  padSetup = measuring = tapping = null;
  audio();
  while (menus.length > 1 && !['Choose the music', 'Pick a game'].includes(topMenu().t)) {
    menus.pop();
  }
  if (topMenu().home) openMenu(musicMenu());
  if (topMenu().t === 'Pick a game') openMenu(musicMenu());
  openMenu(ownMusicMenu());
  // 6. All from one folder: open that too.
  if (tops.size === 1 && ![...tops].includes('') && l.length > 1) openMenu(ownMusicMenu([...tops]));
  if (l.length === 1) {
    // 7.A One song: go on to the difficulty.
    pickSong(one, openedSongs);
  } else {
    // 7.B More: just tell it.
    toast(l.length + ' songs added');
  }
}

// The two file buttons.
$('file').onchange = $('dir').onchange = (e) => {
  // 1. Take the files, and make the button empty for next time.
  const f = [...e.target.files];
  e.target.value = '';
  if (f.length) addSongs(f);
};

// All files in a folder that was dropped, also in the folders inside it.
const filesInside = async (e) => {
  // 1. A file.
  if (e.isFile) {
    const f = await new Promise((r, j) => e.file(r, j)).catch(() => null);
    if (!f) return [];
    f.rel = e.fullPath.replace(/^\//, '');
    return [f];
  }
  // 2. A folder: the browser gives its files in portions.
  const rd = e.createReader();
  const o = [];
  for (;;) {
    const l = await new Promise((r) => rd.readEntries(r, () => r([])));
    if (!l.length) break;
    for (const x of l) {
      o.push(...(await filesInside(x)));
    }
  }
  return o;
};
let dragT;

// Is somebody dragging files (and not, for example, text)?
const dragsFiles = (e) => [...(e.dataTransfer?.types || [])].includes('Files');

// Shows or hides the big "drop it here".
const showDropHint = (on) => {
  clearTimeout(dragT);
  $('drop').hidden = !on;
  // 1. Hide it when nothing moves any more.
  if (on) dragT = setTimeout(() => showDropHint(false), 700);
};

// Files are dragged over the page.
for (const k of ['dragenter', 'dragover']) {
  addEventListener(k, (e) => {
    // 1. Show that they are welcome.
    if (!dragsFiles(e)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    showDropHint(true);
  });
}

// Files were dropped.
addEventListener('drop', async (e) => {
  // 1. Take them, also when there are folders.
  if (!dragsFiles(e)) return;
  e.preventDefault();
  showDropHint(false);
  const it = [...e.dataTransfer.items].map((i) => i.webkitGetAsEntry?.()).filter(Boolean);
  const fs = [...e.dataTransfer.files];
  addSongs(it.some((x) => x.isDirectory) ? (await Promise.all(it.map(filesInside))).flat() : fs);
});
