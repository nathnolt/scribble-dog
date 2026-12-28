/*
  The engine opens song files. It turns tracker music and MIDI into sound, and
  it finds the beat of every song. The build puts all files of this folder in
  one function, ENGINE(res), because its text is sent to a second thread
  (see src/game/songs/song_worker.js). So nothing in this folder may use
  anything from outside it. `res` holds the two big files as text.
*/

// Short names for the maths.
const PI = Math.PI;
const sin = Math.sin;
const cos = Math.cos;
const abs = Math.abs;
const min = Math.min;
const max = Math.max;

// Reads one of the two big files.
const $ = (i) => ({ textContent: res[i] });

// Lets other work go first for a moment.
const nap = () => new Promise((r) => setTimeout(r));

// Unpacks a big file: from text to bytes, and then unzip.
const unpack = async (id) => {
  // 1. From text to bytes.
  const s = atob($(id).textContent.trim());
  const b = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) {
    b[i] = s.charCodeAt(i);
  }
  // 2. Unzip.
  return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
};
