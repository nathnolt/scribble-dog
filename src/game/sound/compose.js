/*
  Writes the built-in tunes. From a style, a key and a row of chords it makes a
  list of notes for all instruments, 32 bars long. The same tune always comes
  out the same, because the "random" choices start from its name.
*/

// Random numbers that are the same every time for the same start s.
function seededRandom(s) {
  // 1. The well known "mulberry32": shuffle the bits, give a number from 0 to 1.
  return () => {
    // 1.1 Shuffle.
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// One random thing out of a list.
const pickOne = (R, a) => a[Math.floor(R() * a.length)];

// Reads a pattern like "x--x-x.." into notes with a start (s), a length (len) and the letter (c).
const readPattern = (s) => {
  // 1. Look at every step.
  const a = [];
  for (let i = 0; i < s.length; i++) {
    // 1.1 A letter starts a note.
    if (s[i] !== '.' && s[i] !== '-') {
      // 1.1.1 Every dash after it makes the note longer.
      let j = i + 1;
      while (j < s.length && s[j] === '-') {
        j++;
      }
      a.push({ s: i, len: j - i, c: s[i] });
    }
  }
  return a;
};

// Tunes that were already written.
const composedTunes = {};

// Writes one tune. L is its line in the song list: name, style, root note, scale, tempo and the chords
// of the two parts.
function composeTune(id, L) {
  // 1. Written before: use that.
  if (composedTunes[id]) return composedTunes[id];
  // 2. Look up the style and the scale, and start the random numbers from the name.
  const y = STYLES[L[1]];
  const root = L[2];
  const sc = SCALES[L[3]];
  const R = seededRandom([...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7));
  // 3. 32 bars; dm() turns "step d of the scale" into a real note.
  const N = 32;
  const dm = (d, o = 0) => root + o + 12 * Math.floor(d / 7) + sc[((d % 7) + 7) % 7];
  // 4. ev = what is played at each step, pr = a simple loop for the lessons.
  const ev = Array.from({ length: N * 16 + 17 }, () => []);
  const pr = Array.from({ length: 64 }, () => []);
  // 5. The chords of part A and part B, each twice.
  const loopA = [...L[5], ...L[5]];
  const loopB = [...L[6], ...L[6]];
  loopA[7] = 4;
  // 6. The form: A (8 bars), B (8), a break K (4), A again (4) and a big finish F (8). chord() gives the
  // chord of a bar.
  const sec = (b) => (b < 8 ? 'A' : b < 16 ? 'B' : b < 20 ? 'K' : b < 24 ? 'A2' : 'F');
  const chord = (b) =>
    b < 8 ? loopA[b] : b < 16 ? loopB[b - 8] : b < 20 ? L[6][b - 16] : b < 24 ? L[5][b - 20] : loopA[b - 24];
  // 7. The notes of a chord, moved to where they sound good.
  const voice = (d, n) =>
    Array.from({ length: n }, (_, i) => {
      // 7.1 Every second note of the scale.
      let m = dm(d + i * 2);
      // 7.2 Move it up or down until it is in the middle of the piano.
      while (m < 57) {
        m += 12;
      }
      while (m >= 69) {
        m -= 12;
      }
      return m;
    }).sort((a, b) => a - b);
  // 8. Writes a melody of 8 bars over a row of chords. `hi` makes it higher.
  const theme = (loop, hi) => {
    // 8.1 Choose two rhythms, one for the ending, and a way to walk up and down.
    const c = [pickOne(R, MELODY_RHYTHMS[y.cell]), pickOne(R, MELODY_RHYTHMS[y.cell])];
    const e = pickOne(R, LAST_BAR_RHYTHMS);
    const walk = c.map((q) => readPattern(q).map(() => pickOne(R, [-2, -1, -1, 1, 1, 1, 2])));
    const bars = [];
    let p = hi ? 11 : 7;
    // 8.2 Go through the bars.
    for (let b = 0; b < 8; b++) {
      // 8.2.1 Which rhythm and which walk belong to this bar?
      const q = b % 4;
      const ce = q === 3 ? e : c[q === 1 ? 1 : 0];
      const wk = q === 3 ? [-1, -1, -1] : walk[q === 1 ? 1 : 0];
      const ch = loop[b];
      // 8.2.2 snap() moves a note to the nearest one of the chord.
      const snap = (x) => {
        let z = x;
        let s = 9;
        // 8.2.2.1 Look at the notes nearby and keep the closest that is in the chord.
        for (let i = x - 3; i <= x + 3; i++) {
          const m = (((i - ch) % 7) + 7) % 7;
          if ((m === 0 || m === 2 || m === 4) && abs(i - x) < s) {
            s = abs(i - x);
            z = i;
          }
        }
        return z;
      };
      // 8.2.3 Start the bar on a note of the chord.
      p = snap(p);
      // 8.2.4 Then place its notes.
      const bar = readPattern(ce).map((n, i) => {
        // 8.2.4.1 Walk one step on.
        if (i) p += wk[i % wk.length];
        // 8.2.4.2 Stay inside a range that sounds good.
        if (p > (hi ? 16 : 13)) p -= 3;
        if (p < (hi ? 7 : 4)) p += 3;
        // 8.2.4.3 Strong and long notes go on the chord.
        if (n.s % 4 === 0 || n.len > 2) p = snap(p);
        // 8.2.4.4 The very last note goes home, to the root.
        let d = p;
        if (b === 7 && n.len > 4) d = p = Math.round(p / 7) * 7;
        return { s: n.s, len: n.len, d };
      });
      bars.push(bar);
    }
    // 8.3 Eight bars are done.
    return bars;
  };
  // 9. The melody of A and of B.
  const tA = theme(loopA, false);
  const tB = theme(loopB, true);
  // 10. `lift` moves everything up near the end; add() puts a note at a step.
  let lift = 0;
  const add = (st, ...a) => {
    if (st >= 0 && st < ev.length) ev[st].push(a);
  };
  // 11. Plays one bar of the band: drums, bass and chords.
  const groove = (put, b, ch, q) => {
    // 11.1 Where the bar starts, and the notes of its chord.
    const o = b * 16;
    const cy = voice(ch, y.sev ? 4 : 3).map((m) => m + lift);
    // 11.2 Kick and snare.
    if (q.dr) {
      [...((b % 2 && y.k2) || y.k)].forEach((c, i) => c === 'x' && put(o + i, 'kick', 1));
      [...y.s].forEach(
        (c, i) => c !== '.' && put(o + i, c === 'g' ? 'snare' : y.sn || 'snare', c === 'g' ? 0.22 : 1),
      );
      // 11.2.1 Extra drums.
      if (q.p)
        (y.p || []).forEach(([n, s]) =>
          [...s].forEach((c, i) => c === 'x' && put(o + i, n, i % 4 ? 0.7 : 1)),
        );
    }
    // 11.3 Hi-hat.
    if (q.h)
      [...y.h].forEach((c, i) => c !== '.' && put(o + i, c === 'o' ? 'ohat' : 'hat', i % 4 === 0 ? 1 : 0.7));
    // 11.4 Bass.
    if (q.b) {
      if (y.bass === 'walk') {
        // 11.4.1.A Walking bass: three notes of the chord, then one that leads to the next chord.
        const nx = chord(min(N - 1, b + 1));
        [ch, ch + 2, ch + 4].forEach((d, i) => put(o + i * 4, 'bass', dm(d, -12) + lift, 3.4, y.bk));
        put(o + 12, 'bass', dm(nx + (nx > ch ? -1 : 1), -12) + lift, 3.4, y.bk);
      } else {
        // 11.4.1.B Otherwise follow the bass pattern of the style.
        readPattern(y.bass).forEach((n) => {
          // 11.4.1.B.1 The letter says which note of the chord.
          const d = { 0: 0, 3: 2, 5: 4, 7: 6, 8: 7 }[n.c];
          // 11.4.1.B.2 Keep it low.
          let m = dm(ch + d, -12) + lift;
          if (m > root + 7) m -= 12;
          // 11.4.1.B.3 Play it.
          put(o + n.s, 'bass', m, max(1.6, n.len * 0.92), y.bk);
        });
      }
    }
    // 11.5 Chords.
    if (q.c) {
      readPattern(y.comp).forEach((n, i, a) => {
        // 11.5.1 Hold the chord as long as the pattern says.
        const len = y.comp.includes('-') ? n.len : min(3, (a[i + 1]?.s ?? 16) - n.s);
        if (L[1] === 'latin' && y.ck === 'piano') {
          // 11.5.2.A Latin piano: the low note and the high notes take turns.
          put(o + n.s, 'chord', i % 2 ? [cy[0]] : cy.slice(1), 1, 'piano', 1.15);
        } else {
          // 11.5.2.B All other styles: the whole chord at once.
          put(o + n.s, 'chord', cy, len, y.ck, q.c);
        }
      });
    }
    // 11.6 Long soft chords.
    if (q.pad && y.pad) put(o, 'chord', cy, 15.5, y.pad, q.pad);
    // 11.7 Fast broken chords.
    if (q.arp && y.arp) {
      // 11.7.1 How fast?
      const st = y.arp === 'chip' ? 1 : 2;
      // 11.7.2 Up and down through the chord.
      for (let i = 0; i < 16; i += st) {
        const k = (i / st) % (cy.length * 2 - 2);
        const j = k < cy.length ? k : cy.length * 2 - 2 - k;
        put(o + i, 'arp', cy[j] + 12, y.arp, i % 4 ? 0.75 : 1);
      }
    }
  };
  // 12. Now write the 32 bars.
  for (let b = 0; b < N; b++) {
    // 12.1 Which part are we in, and which chord?
    const s = sec(b);
    const ch = chord(b);
    const K = s === 'K';
    // 12.2 The last part goes two notes up.
    if (b === 24) lift = 2;
    // 12.3 The band. In the break the drums are silent; quiet parts have less.
    groove(add, b, ch, {
      dr: !K,
      p: s !== 'A' || b > 3,
      h: 1,
      b: !K || b > 17,
      c: K ? 0 : s === 'A' && b < 4 ? 0.8 : 1,
      pad: K ? 1.6 : s === 'B' || s === 'F' ? 1 : 0.0,
      arp: K || s === 'B' || s === 'F',
    });
    // 12.4 In the break: only a kick and two ticks.
    if (K) {
      [0, 8].forEach((i) => add(b * 16 + i, 'kick', 0.7));
      add(b * 16 + 4, 'rim', 1);
      add(b * 16 + 12, 'rim', 1);
    }
    // 12.5 The melody of this bar.
    const T = s === 'B' ? tB[b - 8] : s === 'K' ? null : tA[b < 8 ? b : b < 24 ? b - 20 : b - 24];
    // 12.6 Play it (the tunes that were made for dashing have none).
    if (T) {
      T.forEach((n) => {
        // 12.6.1 The note itself, softer in the first bars.
        const m = dm(n.d, 12) + lift;
        const soft = s === 'A' && b < 4 ? 0.75 : 1;
        add(b * 16 + n.s, 'lead', m, n.len, y.lead, soft);
        // 12.6.2 The big finish gets a second voice.
        if (s === 'F') add(b * 16 + n.s, 'lead', dm(n.d - 2, 12) + lift, n.len, y.lead, 0.5);
        // 12.6.3 And a bell on the first beat.
        if (s === 'F' && n.s === 0) add(b * 16, 'lead', m + 12, 2, 'bell', 0.35);
      });
    }
    // 12.7 The end of every fourth bar gets a drum fill.
    if (b % 4 === 3 && b !== 31) {
      if (b === 19) {
        // 12.7.1.A Out of the break: a roll that gets louder, and a rising sound.
        for (let i = 0; i < 16; i++) {
          add(b * 16 + i, 'snare', 0.15 + i * 0.05);
        }
        add(b * 16, 'rise', 16);
      } else if (b % 8 === 7) {
        // 12.7.1.B End of a part: down over the toms.
        [12, 13, 14, 15].forEach((i, k) => add(b * 16 + i, 'tom', [260, 220, 170, 130][k], 0.8));
      } else {
        // 12.7.1.C Otherwise three quick snares.
        [13, 14, 15].forEach((i, k) => add(b * 16 + i, 'snare', 0.35 + k * 0.2));
      }
    }
    // 12.8 A cymbal at the start of a part.
    if (b % 8 === 0 || b === 20) add(b * 16, 'crash', 1);
  }
  // 13. xt holds the extra sounds that make it big; the step list doesn't look at these.
  const xt = Array.from({ length: N * 16 + 17 }, () => []);
  const xa = (st, ...a) => xt[st].push(a);
  // 14. Which kind of style is it?
  const S = L[1];
  const EL = 'tech house disco synth brk chip'.includes(S);
  const HORN = 'funk ska latin samba swing reggae'.includes(S);
  const CALM = 'bossa lofi box'.includes(S);
  // 15. Again through the 32 bars.
  for (let b = 0; b < N; b++) {
    // 15.1 The part, the chord, and what kind of moment this is.
    const s = sec(b);
    const o = b * 16;
    const up = b >= 24 ? 2 : 0;
    const cy = voice(chord(b), 3).map((m) => m + up);
    const top = cy[2] + 12;
    const F = s === 'F';
    const hot = F || s === 'B';
    const late = b % 4 === 3;
    // 15.2 A deep boom at the start of a part.
    if ((b && b % 8 === 0 && b !== 16) || b === 20) xa(o, 'boom', CALM ? 0.4 : 0.85);
    // 15.3 A rising sound before the next part.
    if ((b === 7 || b === 23) && !CALM) xa(o, 'rise', 16);
    // 15.4 Strings in the loud parts.
    if (hot && S !== 'chip') xa(o, 'chord', [cy[1] + 12, top], 15.5, 'str2', CALM ? 0.6 : 0.85);
    // 15.5 Claps, and open hi-hats between the beats.
    if (!CALM && (F || s === 'A2')) {
      for (const i of [4, 12]) {
        xa(o + i, 'clap', 0.6);
      }
      for (let i = 2; i < 16; i += 4) {
        if (y.h[i] !== 'o') xa(o + i, 'ohat', F ? 0.7 : 0.45);
      }
    }
    // 15.6 A ride cymbal in the finish.
    if (F && !CALM) {
      for (let i = 0; i < 16; i += 2) {
        xa(o + i, 'ride', i % 4 ? 0.6 : 1);
      }
    }
    // 15.7 Electronic styles: stabs of chords.
    if (EL && S !== 'chip' && hot)
      [...(late ? 'x..x..x.x.x.x.x.' : 'x..x..x...x.x...')].forEach(
        (c, i) =>
          c === 'x' &&
          xa(
            o + i,
            'chord',
            cy.map((m) => m + 12),
            2,
            'sq',
            F ? 0.95 : 0.7,
          ),
      );
    // 15.8 And running notes.
    if (EL && (s === 'A2' || (s === 'A' && b > 3))) {
      for (let i = 0; i < 16; i += S === 'chip' ? 1 : 2) {
        xa(
          o + i,
          'arp',
          cy[[0, 1, 2, 1][(i >> (S === 'chip' ? 0 : 1)) % 4]] + 12,
          S === 'chip' ? 'chip' : 'saw',
          i % 4 ? 0.5 : 0.75,
        );
      }
    }
    // 15.9 Styles with brass: short hits of the horns.
    if (HORN && hot)
      [...(late ? 'x..x..x.x.......' : 'x..x............')].forEach(
        (c, i) =>
          c === 'x' && cy.forEach((m) => xa(o + i, 'lead', m, i === 8 ? 3 : 1.6, 'brass', F ? 0.55 : 0.42)),
      );
    // 15.10 Rock: a long guitar chord.
    if (S === 'rock' && hot) xa(o, 'chord', [cy[0] + 12], 15.5, 'gtr', 0.7);
    // 15.11 Old styles: an organ under the finish.
    if (S === 'swing' || S === 'barn' || S === 'march') {
      if (F) {
        for (const i of [0, 8]) {
          xa(
            o + i,
            'chord',
            cy.map((m) => m - 12),
            6,
            'organ',
            0.5,
          );
        }
      }
    }
    // 15.12 The break: a soft pad with a few notes of the melody.
    if (s === 'K') {
      xa(
        o,
        'chord',
        cy.map((m) => m - 12),
        15.5,
        'pad',
        0.9,
      );
      tA[b - 16].forEach(
        (n, i) => n.s % 4 === 0 && xa(o + n.s, 'lead', dm(n.d, 12), 4, S === 'chip' ? 'chip' : 'bell', 0.5),
      );
    }
    // 15.13 Calm styles: two small bells.
    if (CALM && hot) {
      for (const i of [6, 14]) {
        xa(o + i, 'lead', top + (i > 8 ? 0 : -0), 2, 'bell', 0.22);
      }
    }
  }
  // 16. One last boom.
  xa(N * 16, 'boom', CALM ? 0.4 : 0.9);
  // 17. The end: everybody plays one long chord.
  const e = N * 16;
  add(e, 'crash', 1);
  add(e, 'kick', 1);
  add(
    e,
    'chord',
    voice(0, 3).map((m) => m + lift),
    10,
    y.pad || y.ck,
    2,
  );
  add(
    e,
    'chord',
    voice(0, 3).map((m) => m + lift),
    6,
    y.ck,
    1.3,
  );
  add(e, 'bass', dm(0, -12) + lift, 8, y.bk);
  // 18. Write the loop for the lessons: four bars without a melody.
  lift = 0;
  for (let b = 0; b < 4; b++) {
    groove((s, ...a) => pr[s].push(a), b, L[5][b], { dr: 1, h: 1, b: 1, c: 0.5 });
  }
  // 19. All notes of the melody; the steps of the player play these.
  const tune = [tA, tB].flat(2).map((n) => dm(n.d, 12));
  // 20. Remember the tune, with how the band should mix it: drums, how much the music ducks for the
  // kick, room, loudness.
  return (composedTunes[id] = {
    id,
    xt,
    bk: {
      set: CALM || S === 'samba' || S === 'reggae' ? 'soft' : EL || S === 'rock' ? 'big' : 'live',
      duck: { tech: 0.62, house: 0.62, disco: 0.5, synth: 0.55, brk: 0.34, chip: 0.3, rock: 0.2 }[S] ?? 0.12,
      sweep: { tech: 4, house: 4, synth: 4, disco: 3 }[S] || 0,
      room: { box: 2.2, lofi: 1.9, synth: 2.1, bossa: 1.7 }[S] || 1.35,
      v: STYLE_LOUDNESS[S] || 0.5,
    },
    ev,
    pr,
    sw: y.sw || 0,
    root,
    pent: PENTATONIC[L[3]],
    tune,
    bars: N,
  });
}
