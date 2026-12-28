/*
  Builds the game: takes everything from src/, libraries/ and music/ and makes
  the files that people play in dist/. Run it with:  npm run build

    dist/web/                 the game for a website (Neocities supporter, or your own)
    dist/scribble-dog-itch.zip   the same, ready to upload to itch.io
    dist/neocities-free/      without MP3 and tracker files, which a free Neocities
                              account doesn't accept
    dist/desktop/             to download: with a folder of songs, and online music
    dist/scribble-dog.html    the whole game in one file, songs come from the web

  All code of the game is put in one script, js/game.js, in the order of
  src/files.json. The parts share one scope: a function in one file can be used
  in every other file, without import or export.
*/

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { makeZip } = require('./zip.js');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

// The libraries that we use. The version is part of the folder name.
const LIBRARIES = {
  trackerPlayer: 'libraries/libopenmpt-0.8.11',
  instruments: 'libraries/fluidr3mono-gm',
};

// Reads a file of the project as text.
const text = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

// Reads a file as bytes.
const bytes = (p) => fs.readFileSync(path.join(ROOT, p));

// Reads a file with a list in it.
const json = (p) => JSON.parse(text(p));

// Writes a file in dist/, and makes its folder when needed.
function write(p, data) {
  fs.mkdirSync(path.dirname(path.join(DIST, p)), { recursive: true });
  fs.writeFileSync(path.join(DIST, p), data);
}

// Takes out comments and spaces, so that the game loads faster. Names stay as they are: the game sends some
// of its functions to a second thread as text, and those have to keep working.
function smaller(code, kind) {
  // 1. esbuild does the work. Without it (no "npm install") the game is just a bit bigger.
  let esbuild;
  try {
    esbuild = require('esbuild');
  } catch {
    return code;
  }
  // 2. Let it work.
  return esbuild.transformSync(code, {
    loader: kind,
    minifyWhitespace: true,
    minifySyntax: true,
    charset: 'utf8',
    legalComments: 'none',
  }).code;
}

// Compresses a file and writes it as text, because a page can only hold text.
const pack = (data) => zlib.gzipSync(data, { level: 9 }).toString('base64');

// The big files that the engine needs. This is what goes in data.js.
function bigFiles(online) {
  return {
    mptw: pack(bytes(LIBRARIES.trackerPlayer + '/libopenmpt.wasm')),
    gmb: pack(bytes(LIBRARIES.instruments + '/gm.bin')),
    // 1. The list of the free library is only useful when songs may come from the web.
    ...(online ? { lib: pack(text('src/data/library.txt')) } : {}),
  };
}

// Builds data.js out of them.
const dataJs = (online) => `/* Made by build/build.js: libopenmpt (WebAssembly) and the instruments of FluidR3 Mono GM, see LICENSES.txt */
const BIN = ${JSON.stringify(bigFiles(online), null, 1)};
`;

// Builds game.js. `lists` says which songs come with this version.
function gameJs(lists) {
  // 1. The lists of songs, as constants.
  const data = Object.entries(lists)
    .map(([name, list]) => `const ${name} = ${JSON.stringify(list)};`)
    .join('\n');
  // 2. All files of src/game, one after another.
  const code = json('src/files.json')
    .game.map((f) => text('src/game/' + f))
    .join('\n');
  // 3. In a block, so that nothing leaks into the page.
  return '/* Scribble dog, by nathnolt and Claude. The source code is in src/ */\n' + smaller(`{\n${data}\n${code}\n}`, 'js');
}

// Builds engine.js: one function, because its text is sent to a second thread.
function engineJs() {
  // 1. All files of src/engine, one after another.
  const code = json('src/files.json')
    .engine.map((f) => text('src/engine/' + f))
    .join('\n');
  // 2. Give back the two things that the game can ask.
  const all = `function ENGINE(res) {\n${code}\nreturn { load, retap };\n}`;
  return '/* Scribble dog: opens song files and finds the beat. The source code is in src/engine */\n' + smaller(all, 'js');
}

// The library that plays tracker music, with a line that says what it is.
const libraryJs = () =>
  '/* libopenmpt 0.8.11, (c) OpenMPT Project Developers and Contributors, BSD licence. Browser build from chiptune3 by DrSnuggles, MIT licence */\n' +
  text(LIBRARIES.trackerPlayer + '/libopenmpt.js') +
  '\n';

// Builds the page. The styles go inside it, so that it can be drawn at once.
function page(scripts) {
  // 1. Leave out the comments of the source, but not our two marks.
  const html = text('src/index.html').replace(/<!--(?! (?:style|scripts) -->)[\s\S]*?-->\n?/g, '');
  // 2. Fill in the styles and the scripts.
  return html
    .replace('<!-- style -->', () => '<style>\n' + smaller(text('src/style.css'), 'css') + '</style>')
    .replace('<!-- scripts -->', () => scripts);
}

// The songs that come with the game.
const allSongs = {
  SONGS: json('src/data/recordings.json'),
  MODS: json('src/data/tracker_tunes.json'),
  MIDIS: json('src/data/midi_songs.json'),
  CLASSICS: json('src/data/mod_archive_favourites.json'),
};

// Makes a version for a website: a page, scripts, and the songs as files next to it.
function buildWebsite(folder, lists) {
  // 1. The page. The engine is loaded after the game is on screen.
  write(
    folder + '/index.html',
    page('<script src="js/game.js" data-later="js/data.js js/libopenmpt.js js/engine.js"></script>'),
  );
  // 2. The scripts.
  write(folder + '/js/game.js', gameJs({ ...lists, LIB: [] }));
  write(folder + '/js/data.js', dataJs(false));
  write(folder + '/js/libopenmpt.js', libraryJs());
  write(folder + '/js/engine.js', engineJs());
  // 3. The songs.
  for (const s of lists.SONGS) write(`${folder}/songs/${s.id}.mp3`, bytes(`music/recordings/${s.id}.mp3`));
  for (const s of lists.MODS) write(`${folder}/tunes/${s.f}`, bytes('music/tracker/' + s.f));
  for (const s of lists.MIDIS) write(`${folder}/midi/${s.f}`, bytes('music/midi/' + s.f));
  // 4. The licences.
  write(folder + '/LICENSES.txt', text('THIRD-PARTY-LICENSES.txt'));
}

// Makes the version to download: it may also get songs from the web.
function buildDesktop() {
  const lists = { ...allSongs, LIB: json('src/data/library_checked.json') };
  // 1. The page and the scripts.
  write(
    'desktop/scribble-dog.html',
    page(`<script>window.NET = 1</script>
    <script src="songs.js"></script>
    <script src="js/game.js" data-later="js/data.js js/libopenmpt.js js/engine.js"></script>`),
  );
  write('desktop/js/game.js', gameJs(lists));
  write('desktop/js/data.js', dataJs(true));
  write('desktop/js/libopenmpt.js', libraryJs());
  write('desktop/js/engine.js', engineJs());
  write('desktop/LICENSES.txt', text('THIRD-PARTY-LICENSES.txt'));
  // 2. The songs, with a name that people can read, and a line in songs.js for each.
  const list = [];
  const add = (id, song, from) => {
    const name = song.t.toLowerCase().replace(/\W+/g, '-').replace(/^-|-$/g, '') + path.extname(from);
    write('desktop/songs/' + name, bytes(from));
    list.push({ id, t: song.t, a: song.a, file: 'songs/' + name });
  };
  for (const s of lists.SONGS) add(s.id, s, `music/recordings/${s.id}.mp3`);
  for (const s of lists.MODS) add(s.f, s, 'music/tracker/' + s.f);
  for (const s of lists.MIDIS) add(s.f, s, 'music/midi/' + s.f);
  // 3. That list, with how to use it.
  write(
    'desktop/songs.js',
    `/* The songs that sit next to the game, one line each.

   Take a line out and that song streams from the web instead.
   Add your own:  {"id":"my-song","t":"My song","a":"Artist","file":"songs/my-song.mp3"},
   MP3, OGG, FLAC, WAV, MIDI and tracker files work.

   Opened with a double click, a browser does not let a page read files by itself. Then these songs stream from
   the web, or pick Quick play, Add your own songs, Play the default songs offline, once. On a web server they are
   simply read from here:
   python3 -m http.server   in this folder, and open http://localhost:8000/scribble-dog.html */
window.SONGFILES = [
${list.map((s) => '  ' + JSON.stringify(s)).join(',\n')}
];
`,
  );
}

// Makes the version in one single file.
function buildSingleFile() {
  // 1. A script inside a page may not contain the end of a script.
  const safe = (code) => code.replace(/<\/script/g, '<\\/script');
  // 2. The big files are pieces of text in the page.
  const texts = Object.entries({ licences: '\n' + text('THIRD-PARTY-LICENSES.txt'), ...bigFiles(true) })
    .map(([id, t]) => `<script type="text/plain" id="${id}">${t}</script>`)
    .join('\n');
  // 3. Put it all in the page.
  const game = gameJs({ ...allSongs, LIB: json('src/data/library_checked.json') });
  write(
    'scribble-dog.html',
    page(`<script>window.NET = 1</script>
<script>
${safe(game)}</script>
${texts}
<script>
${safe(libraryJs() + engineJs())}</script>`),
  );
}

// All files in a folder of dist/, for the zip.
function filesIn(folder) {
  return fs.readdirSync(path.join(DIST, folder), { recursive: true, withFileTypes: true }).flatMap((f) => {
    // 1. Only files; the zip makes the folders by itself.
    if (!f.isFile()) return [];
    const full = path.join(f.parentPath, f.name);
    return [{ name: path.relative(path.join(DIST, folder), full).split(path.sep).join('/'), data: fs.readFileSync(full) }];
  });
}

// Start with an empty dist/, and build all versions.
fs.rmSync(DIST, { recursive: true, force: true });
buildWebsite('web', allSongs);
buildWebsite('neocities-free', { ...allSongs, SONGS: [], MODS: [] });
buildDesktop();
buildSingleFile();
write('scribble-dog-itch.zip', makeZip(filesIn('web')));

// Tell what was made, and how big it is.
for (const f of fs.readdirSync(DIST, { withFileTypes: true })) {
  const files = f.isDirectory() ? filesIn(f.name).map((x) => x.data.length) : [fs.statSync(path.join(DIST, f.name)).size];
  const size = files.reduce((a, b) => a + b, 0) / 1e6;
  console.log(`dist/${f.name}`.padEnd(30), size.toFixed(1).padStart(6) + ' MB', files.length + (files.length > 1 ? ' files' : ' file'));
}
