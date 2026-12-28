/*
  Loads a song: get the file, turn it into sound, and find its beat. The heavy
  work is done by the engine in its own thread (see song_worker.js).
*/

// Files that we have, and beats that were found, by the key of the song.
const fileCache = {};
const beatCache = {};

// The song that is loaded now.
let track = null;

// Goes up when we start something else, so that old work can see that it is no longer needed.
let jobNumber = 0;
let laterTimer;
let fetchStop = null;

// Gets the file of a song.
async function fetchBytes(d) {
  // 1. A file of the player.
  if (d.file) return d.file.arrayBuffer();
  // 2. We have it already.
  if (fileCache[d.key]) return fileCache[d.key].slice(0);
  // 3. The browser doesn't allow it.
  if (d.folder && FROM_DISK && !d.far) throw 6;
  const t9 = now();
  let b;
  let next = 2e5;
  if (d.js) {
    // 4.A Packed in a script.
    b = await loadAsScript(d);
  } else {
    // 4.B From the web.
    fetchStop = new AbortController();
    // 4.B.1 Ask for it.
    const r = await fetch(d.url, { signal: fetchStop.signal }).catch(() => {
      throw 4;
    });
    if (!r.ok) throw 4;
    // 4.B.2 Read it bit by bit.
    const n = +r.headers.get('Content-Length') || 0;
    const rd = r.body.getReader();
    const p = [];
    let got = 0;
    for (;;) {
      const { done, value } = await rd.read().catch(() => {
        throw 4;
      });
      // 4.B.2.1 That was all.
      if (done) break;
      p.push(value);
      got += value.length;
      // 4.B.2.2 Too big.
      if (got > 6e7) throw 5;
      // 4.B.2.3 A slow connection: let you hear the part that is here already.
      if (got > next && !d.mod && !MIDI_FILE.test(d.url) && n !== got && now() - t9 > 0.15) {
        next = got * 3.5;
        new Blob(p)
          .arrayBuffer()
          .then((x) => ac.decodeAudioData(x))
          .then(
            (x) =>
              x.duration > 1 &&
              wantedSong === d.key &&
              loadingSong === d.key &&
              !earlySound?.full &&
              playWhole(d.key, x, 1),
            () => {},
          );
      }
      // 4.B.2.4 Say how far we are.
      if (d.key === wantedSong && earlySound?.key !== d.key)
        toast(
          'Loading ' +
            d.t +
            (n && n >= got ? ' ' + Math.round((100 * got) / n) + '%' : ' ' + (got / 1e6).toFixed(1) + ' MB'),
          0,
        );
    }
    b = await new Blob(p).arrayBuffer();
  }
  {
    // 4.1 Keep the last ten files.
    fileCache[d.key] = b;
    cachedKeys.push(d.key);
    while (cachedKeys.length > 10) {
      delete fileCache[cachedKeys.shift()];
    }
  }
  return b.slice(0);
}
const cachedKeys = [];

// The song that we want to have, the song that has to start when it is ready, and the one that is
// being loaded.
let wantedSong = null;
let playWhenReady = null;
let loadingSong = null;

// What went wrong, in words.
const LOAD_ERRORS = {
  1: 'I could not find a steady beat in that song.',
  3: 'That tune is too short to play.',
  4: 'That song did not arrive. Check the internet connection, or pick another one.',
  5: 'That file is too big.',
  6: 'A page that was opened with a double click may not read this file by itself. Pick “Add your own songs” first, and there the folder “songs”.',
};

// Waits until the next picture was drawn, so that the game goes on smoothly.
const nextPicture = () =>
  new Promise((r) => {
    // 1. Or a tenth of a second, when the page is not visible.
    const z = setTimeout(r, 120);
    requestAnimationFrame(() => {
      clearTimeout(z);
      setTimeout(r);
    });
  });

// Does a big job in small pieces of 4 milliseconds.
async function inPieces(n, f) {
  for (let a = 0; a < n;) {
    // 1. Work for a moment.
    const t = now();
    do {
      f(a, min(n, a + 65536));
      a += 65536;
    } while (a < n && now() - t < 0.004);
    // 2. And let the picture be drawn.
    await nextPicture();
  }
}

// Loads song d and makes it ready to play.
async function loadSong(d, again) {
  // 1. We have it, or we are busy with it.
  wantedSong = d.key;
  if (track?.sid === d.key) return track;
  if (loadingSong === d.key && !again) return;
  // 2. Stop everything else.
  loadingSong = d.key;
  const me = ++jobNumber;
  const gone = () => me !== jobNumber;
  audio();
  engine.stop();
  fetchStop?.abort();
  fetchStop = null;
  // 3. say() shows a message, unless you hear the song already.
  const say = (s) => {
    if (!gone() && (earlySound?.key !== d.key || playWhenReady === d.key)) toast(s, 0);
  };
  try {
    // 4.A Do it.
    // 4.A.1 Get the file.
    say('Fetching ' + d.t + '…');
    const raw = await fetchBytes(d);
    if (gone()) return;
    // 4.A.2 What kind of file is it? Did we find its beat before?
    const nm = d.file?.name || '';
    const H = new Uint8Array(raw, 0, min(4, raw.byteLength));
    const midi = MIDI_FILE.test(nm) || String.fromCharCode(...H) === 'MThd';
    const mod = !midi && (d.mod || TRACKER_FILE.test(nm));
    const known = beatCache[d.key];
    let buf;
    let o;
    const prog = (p) =>
      say(p === 'beat' ? 'Finding the beat…' : 'Playing the notes… ' + Math.round(p * 100) + '%');
    if (midi || mod) {
      // 4.A.3.A MIDI or tracker music: the engine plays the notes and also knows the beat.
      say('Playing the notes…');
      // 4.A.3.A.1 The first seconds can be heard at once.
      o = await engine.load(
        { key: d.key, kind: midi ? 'midi' : 'mod', raw, sr: ac.sampleRate, known: !!known },
        [raw],
        prog,
        (l, r, at) => {
          if (!gone()) playPiece(d.key, l, r, at, ac.sampleRate);
        },
      );
      if (!o || gone()) return;
      // 4.A.3.A.2 Copy the sound to where the browser can play it.
      buf = ac.createBuffer(2, o.l.length, ac.sampleRate);
      for (const [i, x] of [o.l, o.r].entries()) {
        await inPieces(x.length, (a, z) => buf.copyToChannel(x.subarray(a, z), i, a));
      }
      if (gone()) return;
    } else {
      // 4.A.3.B A recording: the browser unpacks it.
      say('Unpacking…');
      // 4.A.3.B.1 Unpack a small part first, to have something to hear.
      if (earlySound?.key !== d.key && raw.byteLength > 6e5 && stillWanted(d.key)) {
        const x = await ac.decodeAudioData(raw.slice(0, 25e4)).catch(() => null);
        if (gone()) return;
        if (x && x.duration > 1) playWhole(d.key, x, 1);
      }
      // 4.A.3.B.2 Then all of it.
      buf = await ac.decodeAudioData(raw);
      if (gone()) return;
      playWhole(d.key, buf);
      if (earlySound?.key === d.key) earlySound.full = 1;
      // 4.A.3.B.3 Let the engine find the beat.
      if (!known) {
        const ch = [];
        // 4.A.3.B.3.1 It gets a copy of the sound.
        for (let i = 0; i < min(2, buf.numberOfChannels); i++) {
          const x = buf.getChannelData(i);
          const y = new Float32Array(x.length);
          await inPieces(x.length, (a, z) => y.set(x.subarray(a, z), a));
          ch.push(y);
        }
        if (gone()) return;
        o = await engine.load(
          { key: d.key, kind: 'pcm', ch, sr: buf.sampleRate },
          ch.map((c) => c.buffer),
          prog,
        );
        if (!o || gone()) return;
      }
    }
    // 4.A.4 Remember the beat.
    const a = (beatCache[d.key] = known || o.a);
    if (midi || mod) playWhole(d.key, buf);
    loadingSong = null;
    // 4.A.5 For a surprise: now we know the title.
    if (d.rnd) {
      d.rnd = 0;
      if (o?.title) d.t = o.title.slice(0, 40);
      if (o?.artist) d.a = o.artist.slice(0, 40);
    }
    // 4.A.6 Write down what we know.
    d.len = buf.duration;
    d.b = a.bpm;
    d.exact = a.exact;
    // 4.A.7 This is the song now.
    track = {
      ...a,
      buf,
      sid: d.key,
      name: d.t,
      artist: d.a,
      lic: d.lic,
      link: d.link,
      own: !!d.file && !d.folder,
    };
    rememberSong(d);
    toast(
      a.conf < 0.5 && !a.exact ? 'I am not sure about the beat here. If it feels off, use Tap the beat' : '',
      5000,
    );
    // 4.A.8 Is the player still looking at it?
    if (mode === 'levels' && chosenSong()?.key === d.key) {
      // 4.A.8.1 Work out the steps bit by bit, so that the menu stays smooth.
      if (playWhenReady !== d.key) {
        await nextPicture();
        if (gone() && wantedSong !== d.key) return track;
        const w = track;
        newRun(GAMES[cur], songTune(GAMES[cur]), currentDifficulty(), 'stat', atSpeed(track));
        await nextPicture();
        if (track === w) statsOf(currentDifficulty(), undefined, d);
        await nextPicture();
        if (track !== w || mode !== 'levels' || chosenSong()?.key !== d.key) return track;
      }
      // 4.A.8.2 He has already chosen it: start.
      if (playWhenReady === d.key) {
        playWhenReady = null;
        return playSong(songTune(GAMES[cur]), 'play', track);
      }
      drawMenu();
    }
    return track;
  } catch (e) {
    // 4.B It didn't work.
    if (me === jobNumber) {
      // 4.B.1 The engine has started again: try once more.
      if (e === 'redo' && !again) return loadSong(d, 1);
      loadingSong = null;
      // 4.B.2 A surprise that doesn't exist: try another one.
      if (d.rnd > 1 && ac) {
        const id = 33000 + Math.floor(Math.random() * 179000);
        const n = archiveSong(id, d.t, 'Number ' + id);
        Object.assign(d, n, { rnd: d.rnd - 1 });
        if (mode === 'levels') drawMenu();
        return loadSong(d);
      }
      // 4.B.3 Tell what went wrong.
      playWhenReady = null;
      toast(
        LOAD_ERRORS[e] ||
          'That file could not be opened as music. Try MP3, WAV, OGG, FLAC, MIDI or a tracker file.',
        6000,
      );
    }
  }
}
