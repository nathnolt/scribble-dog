/*
  Reads a MIDI file. That is a list of notes: which one, when, how hard, and on
  which instrument. There is no sound in it.
*/

// Gives back the notes, the beats, the bends and the title.
function readMidi(raw) {
  // 1. Helpers: read a byte, and read a number that can be several bytes long.
  const D = new DataView(raw);
  let p = 0;
  const u8 = () => D.getUint8(p++);
  const vl = () => {
    // 1.1 Seven bits at a time; the highest bit says that there is more.
    let v = 0;
    let c;
    do {
      c = u8();
      v = (v << 7) | (c & 127);
    } while (c & 128);
    return v;
  };
  // 2. Is it really a MIDI file?
  if (D.getUint32(0) !== 0x4d546864) throw 2;
  // 3. How many tracks, and how many ticks in a beat?
  const nt = D.getUint16(10);
  const div = D.getUint16(12);
  if (div & 0x8000) throw 2;
  p = 8 + D.getUint32(4);
  // 4. Everything that happens, all bends of the pitch, and all changes of tempo.
  const ev = [];
  const bend0 = [];
  const tp = [[0, 500000]];
  let name = '';
  let ord = 0;
  // 5. Go through the tracks.
  for (let k = 0; k < nt && p + 8 <= D.byteLength; k++) {
    // 5.1 Skip what isn't a track.
    const id = D.getUint32(p);
    const len = D.getUint32(p + 4);
    p += 8;
    const e = min(D.byteLength, p + len);
    if (id !== 0x4d54726b) {
      p = e;
      continue;
    }
    let t = 0;
    let st = 0;
    // 5.2 Go through what happens in it.
    while (p < e) {
      // 5.2.1 When? Always counted from the last thing.
      t += vl();
      // 5.2.2 What? When it is the same kind as before, it is left out.
      let c = D.getUint8(p);
      if (c & 128) {
        p++;
        if (c < 240) st = c;
      } else {
        c = st;
      }
      if (c === 255) {
        // 5.2.3.A Something about the song: the tempo or the title.
        const y = u8();
        const n = vl();
        if (y === 81) tp.push([t, (D.getUint8(p) << 16) | D.getUint16(p + 1)]);
        if (y === 3 && !name && k < 2) {
          for (let i = 0; i < n; i++) {
            name += String.fromCharCode(D.getUint8(p + i));
          }
        }
        p += n;
        if (y === 47) break;
      } else if (c === 240 || c === 247) {
        // 5.2.3.B A message for one kind of machine: skip it.
        p += vl();
      } else {
        // 5.2.3.C A note or a setting of a channel.
        const h = c >> 4;
        const ch = c & 15;
        const x = u8();
        const y = h === 12 || h === 13 ? 0 : u8();
        if (h === 14) {
          bend0.push([t, ch, x | (y << 7), ord++]);
        } else {
          ev.push([t, h === 9 && !y ? 8 : h, ch, x, y, ord++]);
        }
      }
    }
    p = e;
  }
  // 6. sec() turns ticks into seconds, with all changes of tempo.
  tp.sort((a, b) => a[0] - b[0]);
  // 7. For each tempo: when does it start?
  const seg = [];
  let s = 0;
  tp.forEach(([t, u], i) => {
    if (i) s += ((t - tp[i - 1][0]) * tp[i - 1][1]) / div / 1e6;
    seg.push([t, s, u]);
  });
  // 8. Look up the right one.
  const sec = (t) => {
    let i = seg.length - 1;
    while (i && seg[i][0] > t) {
      i--;
    }
    return seg[i][1] + ((t - seg[i][0]) * seg[i][2]) / div / 1e6;
  };
  // 9. Now play it in thought, to find out when each note stops.
  ev.sort((a, b) => a[0] - b[0] || a[5] - b[5]);
  // 10. What each channel looks like: instrument, loudness, left or right, pedal.
  const on = {};
  const pr = Array(16).fill(0);
  const vo = Array(16).fill(100);
  const pan = Array(16).fill(64);
  const su = Array(16).fill(false);
  const notes = [];
  const held = Array.from({ length: 16 }, () => []);
  let end = 0;
  const off = (n, t) => {
    if (n.e === undefined) n.e = t;
  };
  const ex = Array(16).fill(127);
  // 11. Go through everything.
  for (const [t, h, c, x, y] of ev) {
    const z = sec(t);
    const k = c * 128 + x;
    end = max(end, t);
    if (h === 12) {
      // 11.1.A Another instrument.
      pr[c] = x;
    } else if (h === 11) {
      // 11.1.B A setting: loudness, left or right, pedal.
      if (x === 7) vo[c] = y;
      if (x === 10) pan[c] = y;
      if (x === 11) ex[c] = y;
      if (x === 64) {
        su[c] = y > 63;
        if (!su[c]) {
          held[c].forEach((n) => off(n, z));
          held[c] = [];
        }
      }
    } else if (h === 9) {
      // 11.1.C A note begins.
      if (on[k]) off(on[k], z);
      notes.push(
        (on[k] = {
          t: z,
          c,
          n: x,
          v: ((((y / 127) * vo[c]) / 127) * ex[c]) / 127,
          p: pr[c],
          a: pan[c] / 127,
        }),
      );
    } else if (h === 8 && on[k]) {
      // 11.1.D A note ends, unless the pedal is down.
      if (su[c]) {
        held[c].push(on[k]);
      } else {
        off(on[k], z);
      }
      delete on[k];
    }
  }
  // 12. The beats, and the end of notes that were never stopped.
  const last = sec(end);
  const bt = [];
  for (let q = 0; q <= end / div; q++) {
    bt.push(sec(q * div));
  }
  notes.forEach((n) => off(n, last));
  // 13. The bends, for each channel.
  const bend = Array.from({ length: 16 }, () => []);
  for (const [t, c, v] of bend0.sort((a, b) => a[0] - b[0] || a[3] - b[3])) {
    if (v !== 8192 || bend[c].length) bend[c].push([sec(t), (v - 8192) / 4096]);
  }
  return { notes, bt, bend, end: last, title: name.replace(/[^\x20-\x7e]/g, '').trim() };
}
