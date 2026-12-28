/*
  The instruments for MIDI songs. They come from the FluidR3 Mono sound bank,
  made much smaller: 4 bits for each sample instead of 16.
*/

// The bank, once it was unpacked.
let bank = null;

// The tables of the packing method (IMA ADPCM).
const STEP_SIZES = [
  7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80, 88, 97,
  107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724,
  796, 876, 963, 1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026,
  4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500,
  20350, 22385, 24623, 27086, 29794, 32767,
];
const STEP_CHANGES = [-1, -1, -1, -1, 2, 4, 6, 8];

// Unpacks the bank.
const openBank = () =>
  (bank ||= (async () => {
    // 1. First a list with all instruments, then the sounds.
    const b = await unpack('gmb');
    const n = new DataView(b).getUint32(0, true);
    const H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n)));
    const D = new Uint8Array(b, 4 + n);
    // 2. get() unpacks one sound when it is needed.
    H.get = (i) => {
      const h = H.s[i];
      // 2.1 Done before.
      if (h.y) return h;
      const N = h[1];
      const o = new Float32Array(N + 2);
      let p = 0;
      let x = 20;
      // 2.2 Each 4 bits say how much to go up or down; the step size changes along.
      for (let k = 0; k < N; k++) {
        const c = (D[h[0] + (k >> 1)] >> (k & 1 ? 4 : 0)) & 15;
        const s = STEP_SIZES[x];
        let q = s >> 3;
        if (c & 4) q += s;
        if (c & 2) q += s >> 1;
        if (c & 1) q += s >> 2;
        p = max(-32768, min(32767, c & 8 ? p - q : p + q));
        x = max(0, min(88, x + STEP_CHANGES[c & 7]));
        o[k] = p / 32768;
      }
      // 2.3 The end of a loop has to go on smoothly.
      if (h[4]) {
        o[N] = o[h[3]];
        o[N + 1] = o[h[3] + 1];
      }
      h.y = o;
      return h;
    };
    return H;
  })().catch((e) => {
    // 3. Try again next time.
    bank = null;
    throw e;
  }));
