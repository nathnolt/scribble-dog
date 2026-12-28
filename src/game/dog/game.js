/*
  The game with the dog: which steps there are in a song, and how the dog
  reacts to them.

  How the steps are chosen: chart() looks at every beat of the song and gives
  each moment a value for how loud and important it is. lay() then takes the
  most important moments first and adds more until the difficulty is reached.
  So an easy song still follows the notes that you hear the best.
*/

// lead = beats before a lesson starts, lv = the built-in tunes (see sound/compose.js: name, style,
// root note, scale, tempo, chords of part A and B, colours), les = the lessons.
const ribbon = {
  id: 'rib',
  name: 'Scribble dog',
  acc: '#ffb52e',
  at: [620, 585],
  lead: 4,
  skip: (i, lv) => i === 2 && lv !== 2 && !opt.dbl,
  ink: '#27408b',
  lv: [
    ['First page', 'swing', 48, 'maj', 104, [0, 5, 1, 4], [3, 4, 2, 5], '#fff', '#fff'],
    ['Margin notes', 'bossa', 52, 'dor', 112, [0, 3, 0, 4], [5, 3, 6, 4], '#fff', '#fff'],
    ['Two at once', 'latin', 57, 'min', 116, [0, 5, 6, 4], [3, 6, 2, 5], '#fff', '#fff'],
    ['Last bell', 'brk', 55, 'min', 126, [0, 6, 5, 4], [5, 6, 0, 2], '#fff', '#fff'],
    ['Puddle hop', 'ska', 53, 'maj', 132, [0, 3, 4, 3], [5, 3, 1, 4], '#fff', '#fff'],
    ['Sunday nap', 'lofi', 50, 'dor', 84, [0, 3, 6, 2], [5, 4, 3, 4], '#fff', '#fff'],
    ['Beach ball', 'reggae', 55, 'maj', 88, [0, 4, 5, 3], [3, 0, 1, 4], '#fff', '#fff'],
    ['Left sock blues', 'funk', 52, 'mix', 102, [0, 0, 3, 0], [3, 6, 4, 4], '#fff', '#fff'],
    ['Paper planes', 'disco', 57, 'min', 118, [0, 5, 2, 6], [3, 4, 5, 6], '#fff', '#fff'],
    ['Squeaky toy', 'chip', 48, 'maj', 138, [0, 4, 5, 3], [5, 2, 3, 4], '#fff', '#fff'],
    ['Barn door', 'barn', 50, 'maj', 126, [0, 3, 0, 4], [3, 0, 1, 4], '#fff', '#fff'],
    ['Pencil parade', 'march', 53, 'maj', 116, [0, 4, 0, 4], [5, 1, 3, 4], '#fff', '#fff'],
    ['Music box', 'box', 57, 'maj', 92, [0, 5, 3, 4], [2, 5, 1, 4], '#fff', '#fff'],
    ['Night bus', 'synth', 52, 'min', 108, [0, 5, 2, 6], [5, 6, 0, 4], '#fff', '#fff'],
    ['Hot pavement', 'samba', 50, 'maj', 112, [0, 1, 4, 0], [5, 1, 3, 4], '#fff', '#fff'],
    ['Rubber boots', 'house', 55, 'min', 122, [0, 2, 6, 3], [5, 6, 3, 4], '#fff', '#fff'],
    ['Chalk storm', 'rock', 52, 'min', 134, [0, 5, 6, 0], [3, 5, 2, 6], '#fff', '#fff'],
    ['Lamp post tango', 'latin', 50, 'min', 104, [0, 4, 0, 4], [3, 0, 5, 4], '#fff', '#fff'],
    ['Blinking cursor', 'tech', 53, 'dor', 130, [0, 0, 6, 3], [5, 5, 3, 4], '#fff', '#fff'],
    ['Slow river', 'bossa', 55, 'maj', 96, [0, 5, 1, 4], [2, 5, 1, 4], '#fff', '#fff'],
    ['Biscuit thief', 'swing', 57, 'min', 128, [0, 3, 0, 4], [3, 6, 2, 4], '#fff', '#fff'],
    ['Cat next door', 'brk', 50, 'dor', 134, [0, 2, 3, 6], [5, 3, 1, 4], '#fff', '#fff'],
    ['Moon homework', 'lofi', 57, 'maj', 78, [0, 2, 3, 4], [5, 2, 1, 4], '#fff', '#fff'],
    ['Zoomies', 'chip', 55, 'min', 152, [0, 6, 5, 6], [3, 2, 5, 4], '#fff', '#fff'],
  ],
  les: [
    [
      ['A hole: jump over it ▲', 'UU'],
      ['Something is buried: dig it up ▼', 'DD'],
      ['A balloon: pop it ▶', 'RR'],
      ['A bee dives from above: bark at it ◀', 'LL'],
    ],
    [],
    [
      ['Balloon up high: jump and pop, ▲ ▶ together', '00'],
      ['A bee in the sand: dig and bark, ▼ ◀ together', '11'],
      ['A hornet from the very top: jump and bark, ▲ ◀ together', '22'],
      ['Balloon on the ground: duck and pop, ▼ ▶ together', '33'],
      ['A balloon and a bee: pop and bark at once, ◀ ▶ together', '44'],
      ['Treasure in the pit: jump in and grab it, ▲ ▼ together', '55'],
    ],
    [],
  ],
  // Adds one step at beat b, with a soft sound one beat before it, that tells what is coming.
  add(r, b, d, pair) {
    // 1. The step.
    r.n(b, pair ? JUMP : d, { pair, lab: pair ? 'Both' : '', c: Math.floor(r.R() * 5) });
    // 2. The sound: a buzz for the hornet, up for a hole, down for something in the ground, a ping for a
    // balloon.
    (pair || [d]).forEach((q) =>
      r.cue(b - 1, (t) =>
        q === L
          ? (tone(430, t, r.spb * 0.8, 0.05, 'sawtooth', 300),
            tone(441, t, r.spb * 0.8, 0.05, 'sawtooth', 306))
          : q === U
            ? tone(noteToHz(r.pc(4)), t, 0.12, 0.12, 'sine', noteToHz(r.pc(4)) * 1.5)
            : q === D
              ? tone(noteToHz(r.pc(2)), t, 0.1, 0.14, 'triangle', noteToHz(r.pc(2)) * 0.8)
              : tone(noteToHz(r.pc(9)), t, 0.1, 0.1, 'triangle'),
      ),
    );
  },
  // Adds the steps of a lesson. t says which kind of lesson.
  put(r, t, b, les) {
    // 1. Helpers: one step, or two arrows at the same time.
    const one = (o) => this.add(r, b + o, r.dir(0.6), 0);
    const two = (o, k) => {
      r.last = -1;
      this.add(r, b + o, 0, PAIRS[k]);
    };
    // 2. A lesson about one arrow: do it twice.
    if (les && DIR[t] !== undefined) {
      this.add(r, b, DIR[t], 0);
      this.add(r, b + 2, DIR[t], 0);
      return;
    }
    // 3. A lesson about a pair of arrows: do it twice.
    if (les && PAIRS[t]) {
      two(0, t);
      two(2, t);
      return;
    }
    // 4. All four arrows, one after another.
    if (t === 'x') {
      [U, D, R, L].forEach((d, i) => this.add(r, b + i, d, 0));
      return;
    }
    // 5. Two pairs.
    if (t === 'A') {
      two(0, Math.floor(r.R() * 6));
      two(2, Math.floor(r.R() * 6));
      return;
    }
    // 6. Two single steps and a pair.
    if (t === 'B') {
      one(0);
      one(1);
      two(2, Math.floor(r.R() * 6));
      return;
    }
    // 7. Otherwise a rhythm.
    LESSON_RHYTHMS[t].split(' ').forEach((x) => one(+x));
  },
  // Finds all moments in a song where a step could be. Each gets an importance e and a place in the bar
  // g (0 = first beat, 5 = halfway, 9 = in between).
  chart(r, m) {
    const c = [];
    // 1. Only keep moments where something happens.
    const put = (b, e, g) => {
      if (e > 0) c.push({ b, e, g });
    };
    // 2. Beats 1 and 3 of a bar matter more than 2 and 4.
    const grid = [1.1, 0.35, 0.75, 0.3];
    if (r.song) {
      // 3.A A real recording: use what the beat finder heard on each beat, half beat and quarter beat.
      // 3.A.1 What is normal for this song?
      const { on, half, q1, q3, lo, bar } = r.song;
      const lm = [...lo].sort((a, b) => a - b)[lo.length >> 1] || 1;
      const s = on.filter((v) => v > 0).sort((a, b) => a - b);
      const u = s[Math.floor(s.length * 0.6)] || 1;
      // 3.A.2 Go through the beats.
      for (let i = 4; i < on.length - 2; i++) {
        // 3.A.2.1 Silence: no steps here.
        if (lo[i] < lm * 0.2) {
          if (LAB && (on[i] || half[i])) LAB.c.push({ b: m + i, e: on[i] / u, g: 0, why: 'quiet' });
          continue;
        }
        // 3.A.2.2 Louder parts count more.
        const g = (i - bar + 8) % 4;
        const w = clamp(lo[i] / lm, 0.55, 1.25);
        const q = (v) => Math.min(1.6, v / u) * w;
        // 3.A.2.3 The beat, the half beat, and the two quarter beats.
        if (on[i]) put(m + i, q(on[i]) + grid[g], g);
        if (half[i]) put(m + i + 0.5, q(half[i]) * 0.85, 5);
        if (q1[i]) put(m + i + 0.25, q(q1[i]) * 0.5, 9);
        if (q3[i]) put(m + i + 0.75, q(q3[i]) * 0.55, 9);
      }
    } else {
      // 3.B A built-in tune: here we know exactly which instrument plays when.
      // 3.B.1 How important each instrument is.
      const W = {
        lead: 1,
        kick: 0.75,
        snare: 0.75,
        clap: 0.75,
        tom: 0.7,
        bass: 0.35,
        chord: 0.35,
        rim: 0.3,
        cow: 0.2,
        cgh: 0.25,
        cgl: 0.25,
        crash: 0.4,
      };
      // 3.B.2 Go through the steps of the tune.
      for (let k = 0; k < 512; k++) {
        // 3.B.2.1 Add up what plays now.
        let e = 0;
        for (const a of r.mus.ev[k] || []) {
          e +=
            (W[a[0]] || 0) * (a[0] === 'lead' || a[0] === 'snare' ? (a[0] === 'lead' ? 1 : min(1, a[1])) : 1);
        }
        const p = k % 4;
        // 3.B.2.2 Give moments on the beat some extra.
        if (e > 0.3)
          put(
            m + (k + (k % 2 ? r.mus.sw : 0)) / 4,
            p === 0 ? e * 0.6 + grid[(k >> 2) % 4] : p === 2 ? e * 0.55 : e * 0.33,
            p === 0 ? (k >> 2) % 4 : p === 2 ? 5 : 9,
          );
      }
    }
    // 4. Choose from these moments.
    this.lay(r, c, m);
  },
  // Chooses which moments become steps.
  lay(r, l, m) {
    // 1. An exercise or the player's own mix has its own way of choosing (see practice/drills.js).
    if (r.own?.mix) {
      const k = drillNotes(r, l, m);
      // 1.1 For the song lab: write down why each note was kept or left out.
      if (LAB) {
        const on = new Set(k);
        const T = k.flatMap((n) => (n.pair ? [n.t, n.t] : [n.t]));
        const pg = r.own.pg || 0.3;
        for (const n of l) {
          const by = on.has(n)
            ? null
            : k.find((q) => abs(q.t - n.t) < (q.pair || n.pair ? pg : 0.085) - 0.012);
          n.why = on.has(n) ? 'on' : by ? 'close' : 'plan';
          if (by) {
            n.by = by.t;
            n.need = by.pair || n.pair ? pg : 0.085;
          }
        }
        LAB.c.push(...l);
        LAB.X = [
          Math.max(1, ...T.map((t) => T.filter((x) => x >= t && x < t + 1).length)),
          +(T.length / max(1, (r.end - m) * r.spb * r.rate)).toFixed(2),
          r.own.mix[2] ? 0.085 : (r.spb * r.rate) / (r.own.mix[1] ? 2 : 1),
        ];
      }
      return this.steps(r, k);
    }
    // 2. The limits: how many presses in one second (X[0]), on average (X[1]), and the shortest time
    // between two (gap).
    const df = r.df;
    const cs = r.cs;
    const o = r.own;
    const X = o
      ? [max(o.a < 1 ? 1 : 2, Math.round(o.a * 2)), o.a, 0.1]
      : cs
        ? [cs.peak, cs.avg, cs.gap]
        : [[2, 1.15, 0.46], [3, 2.05, 0.27], [5, 3.25, 0.17], [9, 5, 0.105]][df];
    const gap = MIN_GAPS[opt.gap] || X[2];
    // 3. May there be two arrows at once?
    const dbl = opt.dbl || (r.lv === 2 && !r.song);
    // 4. And how often? On every so many beats.
    const per = o
      ? min(
          o.a * r.spb * r.rate,
          (l.filter((n) => (o.q === 0 ? n.g % 2 === 0 : n.g < [0, 4, 4, 9, 9, 99][o.q])).length /
            max(1, r.end - r.main)) *
            (o.q === 2 || o.q === 4 ? 1.15 : 1),
        )
      : 0;
    const every = o
      ? ((s) =>
          s
            ? [2, 4, 8, 16, 32].reduce((a, b) =>
                abs(Math.log(b * s * per)) < abs(Math.log(a * s * per)) ? b : a,
              )
            : 0)(OWN_DOUBLES_SHARE[o.d])
      : cs
        ? cs.every
        : [0, 16, 8, 4][df];
    const keep = [];
    const all = l;
    // 5. The time of each moment.
    for (const n of l) {
      n.t = beatToSeconds(r, n.b) * r.rate;
    }
    // 6. Leave out what is too fine for this level: for beginners only whole beats, then half beats, then
    // everything.
    if (o) {
      l = l.filter((n) => (o.q === 0 ? n.g === 0 || n.g === 2 : n.g < [0, 4, 9, 9, 99, 99][o.q]));
    } else if (cs ? cs.i < 4 : df === 0) {
      l = l.filter((n) => n.g < 4);
    } else if (cs ? cs.i < 19 || r.mus.sw > 0.15 : df === 1) {
      l = l.filter((n) => n.g < 9);
    }
    // 7. For the song lab.
    if (LAB) {
      const s = new Set(l);
      for (const n of all) {
        if (!s.has(n)) n.why = 'fine';
      }
      LAB.c.push(...all);
      LAB.X = [X[0], X[1], gap];
    }
    // 8. Choose the places for two arrows: on the first beat of a bar.
    const bars = [...new Set(l.filter((n) => n.g === 0 || (every === 2 && n.g === 2)).map((n) => n.b))].sort(
      (a, b) => a - b,
    );
    const ev = every === 2 ? 1 : every / 4;
    if (dbl && every)
      l.forEach((n) => {
        if ((n.g === 0 || (every === 2 && n.g === 2)) && bars.indexOf(n.b) % ev === ev >> 1) {
          n.pair = 1;
          n.e += 0.8;
        }
      });
    // 9. near() counts the presses around a moment.
    const near = (t, w) => {
      let c = 0;
      for (const k of keep) {
        if (abs(k.t - t) <= w) c += k.pair ? 2 : 1;
      }
      return c;
    };
    // 10. peak() counts the busiest second if we would add this one.
    const peak = (n) => {
      // 10.1 All steps within a second.
      const q = [];
      for (const k of keep) {
        if (abs(k.t - n.t) < 1.0) q.push(k);
      }
      q.push(n);
      q.sort((a, b) => a.t - b.t);
      // 10.2 Slide over them.
      let best = 0;
      for (let i = 0; i < q.length; i++) {
        let c = 0;
        for (let j = i; j < q.length && q[j].t - q[i].t < 1.0; j++) {
          c += q[j].pair ? 2 : 1;
        }
        best = max(best, c);
      }
      return best;
    };
    // 11. How long the song is, and how loud a normal moment is.
    let quick = 0;
    let few = 0;
    const long = l.length ? Math.max(...l.map((n) => n.t)) - Math.min(...l.map((n) => n.t)) : 0;
    const es = l.map((n) => n.e).sort((a, b) => a - b);
    const md = es[es.length >> 1] || 1;
    // 12. The most important moments first.
    l.sort((a, b) => b.e - a.e || a.b - b.b).forEach((n) => {
      // 12.1 A loud moment may be a bit busier.
      const f = clamp(0.75 + (0.3 * n.e) / md, 0.85, 1.2);
      // 12.2 Is there a step too close to it?
      const need = (k) =>
        k.pair || n.pair
          ? max(gap, o ? [0.5, 0.36, 0.26][o.f] : cs ? cs.pg : [0.6, 0.5, 0.38, 0.3][df])
          : gap;
      const by = keep.find((k) => abs(k.t - n.t) < need(k) - 0.012);
      // 12.3 no() remembers the reason for the song lab.
      const no = (why, o) => {
        if (LAB) Object.assign(n, { why }, o);
      };
      if (by) return no('close', { by, need: need(by) });
      // 12.4 Is it full here?
      const q4 = near(n.t, 2) + 1;
      if (q4 > X[1] * 4 * f) return no('full', { have: q4 - 1, max: X[1] * 4 * f });
      // 12.5 Would this second get too busy?
      const pk = peak(n);
      if (pk > X[0]) return no('peak', { have: pk, max: X[0] });
      // 12.6 The player's own mix wants only a few of these.
      if (o && ((o.q === 2 && n.g === 5) || (o.q === 4 && n.g === 9))) {
        if (few >= (o.q === 2 ? 0.13 : 0.09) * o.a * long) return no('few');
        few++;
      }
      // 12.7 In the career: how many quick steps in a row are allowed?
      if (cs) {
        // 12.7.1 Count back from this one.
        let c = 1;
        let t = n.t;
        const ts = keep.map((k) => k.t).sort((a, b) => a - b);
        for (let i = ts.length - 1; i >= 0; i--) {
          if (ts[i] < t) {
            if (t - ts[i] < 0.3) {
              c++;
              t = ts[i];
            } else {
              break;
            }
          }
        }
        // 12.7.2 And forward.
        t = n.t;
        for (const z of ts) {
          if (z > t) {
            if (z - t < 0.3) {
              c++;
              t = z;
            } else {
              break;
            }
          }
        }
        // 12.7.3 Too many: leave it out.
        if (c > 1 && (c > cs.row || quick >= cs.fast * cs.avg * long)) return no('quick');
        if (c > 1) quick++;
      }
      // 12.8 Keep it.
      no('on');
      keep.push(n);
    });
    // 13. Choose the arrows.
    this.steps(
      r,
      keep.sort((a, b) => a.b - b.b),
    );
  },
  // Gives every chosen moment its arrow, and decides how fast the page moves.
  steps(r, keep) {
    const df = r.df;
    const cs = r.cs;
    // 1. The arrows: easyFeet() makes sure that your feet can do it (see dog/feet.js).
    easyFeet(r, keep, r.ft).forEach((d, i) =>
      this.add(
        r,
        keep[i].b,
        d.length > 1 ? 0 : d[0],
        d.length > 1 ? PAIRS.find((p) => p.includes(d[0]) && p.includes(d[1])) : 0,
      ),
    );
    // 2. The closer the steps are together, the faster the page has to move, or else they stand on top of
    // each other.
    const g = keep
      .slice(1)
      .map((n, i) => (n.t - keep[i].t) / r.rate)
      .sort((a, b) => a - b);
    const tight = g[Math.floor(g.length * 0.06)] || 1;
    r.s.apx = clamp((cs ? 200 : 175) / tight, 470, df > 2 ? 1080 : 820);
    r.s.px = chosenSpeed() || r.s.apx;
  },
  // A press that didn't belong to a step: the dog does the move, without a result.
  stray(r, d, b, secs) {
    // 1. Not in the middle of a real move.
    const o = r.s.act;
    if (!(o?.ok && b - o.b < o.du)) r.s.act = { b, sh: [d], du: secs / r.spb };
    // 2. A dull thud.
    playThud(r);
  },
  // Sets up what the drawing code remembers.
  init(r) {
    r.s.h = 3;
    r.s.fx = [];
    r.s.px = chosenSpeed() || 470;
  },
  // A step was hit: start the move of the dog, the effects and the sounds.
  hit(r, n, b) {
    const s = r.s;
    // 1. Which arrows?
    const w = n.pair || [n.dir];
    const H = (d) => w.includes(d);
    // 2. A wave goes through the lines of the page.
    s.rip = (s.rip || []).slice(-7);
    s.rip.push({ t: now(), x: DOG_X + 30, a: n.hit === 2 ? 1 : 0.55 });
    // 3. A perfect step makes him happy.
    if (n.hit === 2) s.joy = now();
    s.h = min(10, s.h + (n.hit === 2 ? 0.3 : 0.18));
    // 4. The move, and how long it takes (a jump has to be long enough to get over the hole).
    s.act = {
      b: n.hb,
      sh: w,
      ok: 1,
      pair: !!n.pair,
      du:
        (H(U) && H(D)
          ? clamp(290 / (s.px || 470), 0.4, 0.62)
          : H(L) && H(R)
            ? 0.46
            : H(L) && H(D)
              ? 0.66
              : H(U)
                ? n.pair
                  ? 0.56
                  : clamp(240 / (s.px || 470), 0.36, 0.52)
                : H(D)
                  ? 0.52
                  : 0.36) / r.spb,
    };
    // 5. What there is to see.
    const f = (k, o) => s.fx.push({ t: now(), k, c: n.c, ...o });
    if (H(U) && H(D)) {
      // 6.A Down into the hole and out again.
      f('pit');
    } else {
      // 6.B A balloon pops, sand flies.
      if (H(R)) f('pop', { y: H(U) ? -285 : H(D) ? -40 : -126 });
      if (H(D) && !H(R)) f('dig', { no: H(L) });
    }
    // 7. A few hearts, now and then.
    if (r.streak % 8 === 0) f('love');
    // 8. The sounds of the dog.
    const v = STEP_SOUND_VOLUMES[opt.sfx || 0];
    const P = n.hit === 2;
    if (opt.dogfx) {
      r.snd((t) => {
        const k = P ? 1 : 0.75;
        // 8.1 Jump, dig, pop, bark; when two happen at once, one waits a moment.
        if (H(U)) dogSounds.jump(t, k);
        if (H(D) && !H(R)) dogSounds.dig(t + (H(U) ? 0.1 : 0), k);
        if (H(R)) dogSounds.pop(t, k);
        if (H(L)) dogSounds.yap(t + (H(D) ? 0.21 : H(R) ? 0.05 : H(U) ? 0.07 : 0), k);
      });
    }
    // 9. The notes of the step.
    if (v) {
      r.snd((t) => {
        // 9.1 A little run of notes.
        const up = (a, z = 0, l = 0.1, g = 0.05) =>
          a.forEach((i, k) => {
            tone(noteToHz(r.pc(i)), t + z + k * g, 0.2, l * v, 'triangle');
            tone(noteToHz(r.pc(i)) * 2, t + z + k * g, 0.12, l * 0.45 * v, 'sine');
          });
        if (P) {
          // 9.2.A Perfect: with a shimmer.
          if (H(D) && !H(R))
            up(H(U) ? [10, 12, 14, 17, 19] : [10, 12, 14], H(U) ? 0.22 : 0.17, H(U) ? 0.11 : 0.08);
          up([10, 12, 14], 0, n.pair ? 0.13 : 0.1, 0.055);
          noiseHit(t + 0.03, 0.16, 0.045 * v, 8500);
        } else {
          // 9.2.B Great or good: one note.
          tone(noteToHz(r.pc(7)), t, 0.11, 0.09 * v, 'triangle');
        }
        // 9.3 And a soft kick below it.
        kickSound(t, (P ? 0.25 : 0.14) * v);
      });
    }
  },
  // A step was missed: he looks sad for a moment.
  miss(r, n) {
    r.s.h = max(0, r.s.h - 1);
    r.s.bad = now();
    (r.s.rip ||= []).push({ t: now(), x: DOG_X + 30, a: -0.7, j: 1 });
    // 1. A missed hole: he falls in, and climbs out.
    if (!n.pair && n.dir === U) {
      r.s.fall = now();
      r.snd((t) => tone(260, t, 0.35, 0.12 * STEP_SOUND_VOLUMES[opt.sfx || 0], 'sine', 80));
    }
  },
  // Draws everything.
  draw(r, b) {
    drawDog(r, b);
  },
};
