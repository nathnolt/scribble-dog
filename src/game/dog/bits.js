/*
  Everything that flies around: sand, pieces of balloon, dust, treasures and
  hearts.
*/

// Throws n pieces. o says from where, how fast, and in which colours.
const throwBits = (o) => {
  // 1. Half as many in calm mode.
  for (let i = 0, N = opt.calm ? Math.ceil(o.n / 2) : o.n; i < N; i++) {
    // 1.1 Each goes in its own direction.
    const a = Math.random() * 2 * PI;
    const u = 0.25 + 0.75 * Math.random();
    pic.s.pt.push({
      x: o.x + cos(a) * 14,
      y: o.y + sin(a) * 14,
      vx: o.vx + cos(a) * o.sx * u,
      vy: o.vy + sin(a) * o.sy * u,
      r: Math.random() * 6,
      w: (Math.random() - 0.5) * 22,
      c: o.c[i % o.c.length],
      z: o.z * (0.7 + 0.7 * Math.random()),
      t: pic.time + o.d + Math.random() * o.sp,
      ro: o.ro,
      str: o.str,
      q: i % 3,
    });
  }
  // 2. Not too many at the same time.
  if (pic.s.pt.length > 170) pic.s.pt.splice(0, pic.s.pt.length - 170);
};

// Moves and draws all of them.
function drawBits(r, b) {
  // 1. The title screen uses these drawings too.
  pic.s.pt ||= [];
  pic.s.art = { bee: drawBee, balloon: drawBalloon, emit: throwBits };
  // 2. Where are the holes? Pieces can fall into them.
  const pits = pic.s.pt.length
    ? r.notes
        .filter(
          (n) =>
            (n.dir === U || (n.pair && n.pair.includes(U) && n.pair.includes(D))) &&
            abs(n.b - b) * pic.speed < 1400,
        )
        .map((n) => DOG_X + 120 + (n.b - b) * pic.speed)
    : [];
  // 3. Forget old ones.
  pic.s.pt = pic.s.pt.filter((p) => pic.time - p.t < 3 && p.x > X0 - 40);
  // 4. Go through the pieces.
  for (const p of pic.s.pt) {
    // 4.1 This one starts later.
    const a = pic.time - p.t;
    if (a < 0) {
      p.x -= 0;
      continue;
    }
    // 4.2 How deep can it fall?
    const hole = pits.some((c) => abs(p.x - c) < 50);
    const fl = (hole ? GROUND_Y + 104 : GROUND_Y + groundWave(p.x)) - (p.ro ? p.z * 0.8 : 3);
    // 4.3 Slow down, fall, and turn.
    p.vx *= Math.exp(-pic.dt * (p.ro ? 0.6 : 1.9));
    p.vy = (p.vy + (p.ro ? 1500 : 1150) * pic.dt) * Math.exp(-pic.dt * (p.ro ? 0.1 : 0.9));
    p.x += (p.vx - (pic.s.px || 470)) * pic.dt;
    p.y += p.vy * pic.dt;
    p.r += p.w * pic.dt;
    // 4.4 It lands.
    if (p.y >= fl && (p.y < fl + 34 || hole || p.on)) {
      p.y = fl;
      if (p.vy > 130 && !p.on) {
        // 4.4.1.A Fast: bounce.
        p.vy *= -0.34;
        p.vx *= 0.45;
        p.w *= 0.5;
      } else {
        // 4.4.1.B Slow: stay there, flat on the ground.
        p.on = 1;
        p.vy = 0;
        p.vx *= Math.exp(-pic.dt * 14);
        p.w = 0;
        if (!p.ro) p.r += (Math.round(p.r / PI) * PI - p.r) * min(1, pic.dt * 12);
      }
    }
    // 4.5 Draw it.
    C.globalAlpha = clamp((3 - a) * 2);
    if (p.str) {
      // 4.6.A The string of a balloon.
      drawAt(
        p.x,
        p.y,
        () =>
          penLine(
            [[0, -22], [8, -6], [-6, 9], [3, 24]],
            3,
          ),
        p.on ? PI / 2 : sin(a * 5) * 0.4,
      );
    } else if (p.ro) {
      // 4.6.B A ball of sand.
      penCircle(p.x, p.y, p.z, p.c, 2.5, 1, 6);
    } else {
      // 4.6.C A piece of rubber.
      drawAt(
        p.x,
        p.y,
        () =>
          penLine(
            p.q === 0
              ? [[-1, -0.5], [0.2, -1], [1, 0.3], [-0.3, 0.8], [-1, -0.5]].map(([i, j]) => [i * p.z, j * p.z])
              : p.q === 1
                ? [
                  [-1.1, -0.2], [0.1, -0.6], [1.1, 0.1], [0.2, 0.6], [-1.1, -0.2],
                ].map(([i, j]) => [i * p.z, j * p.z])
                : [[-0.8, -0.7], [0.9, -0.4], [0.1, 0.9], [-0.8, -0.7]].map(([i, j]) => [i * p.z, j * p.z]),
            2.5,
            PEN,
            p.c,
          ),
        p.r,
        1,
        p.on ? 0.55 : 0.35 + 0.65 * abs(cos(a * 9 + p.z)),
      );
    }
  }
  C.globalAlpha = 1;
  // 5. The effects of the last steps.
  pic.s.fx = pic.s.fx.filter((f) => pic.time - f.t < 1.5);
  for (const f of pic.s.fx) {
    const q = pic.time - f.t;
    if (f.k === 'dust') {
      // 5.1.A Dust when he lands.
      if (q < 0.45) {
        C.globalAlpha = 1 - q / 0.45;
        penCircle(
          DOG_X - 50 + f.i * 26 + (f.i - 2) * q * 110,
          GROUND_Y + pic.bodyGround - 6 - q * 30,
          6 + q * 26,
          '#fff',
          2.5,
          1,
          8,
          '#8fa6d8',
        );
      }
      C.globalAlpha = 1;
    } else if (f.k === 'dig' || f.k === 'pit') {
      // 5.1.B Digging: sand flies, and the treasure goes to his mouth.
      const pit = f.k === 'pit';
      const T0 = pit ? 0.42 * clamp(290 / (pic.s.px || 470), 0.4, 0.62) : 0.13;
      const g = DOG_X + 104 - q * (pic.s.px || 470);
      // 5.1.B.1 Throw the sand, once.
      if (!f.did) {
        f.did = 1;
        if (pit) {
          throwBits({
            n: 16,
            x: DOG_X + 112,
            y: GROUND_Y + 50,
            c: ['#8a6038', '#8a6038', '#ffd84a'],
            vx: 0,
            sx: 170,
            vy: -430,
            sy: 170,
            z: 5,
            d: 0.09,
            sp: 0.2,
            ro: 1,
          });
        } else {
          throwBits({
            n: 18,
            x: DOG_X + 88,
            y: GROUND_Y - 10,
            c: f.no ? ['#f2d58c', '#e6c46f'] : ['#b98252', '#9c6b40'],
            vx: -120,
            sx: 200,
            vy: -330,
            sy: 200,
            z: 5,
            d: 0,
            sp: 0.22,
            ro: 1,
          });
        }
      }
      // 5.1.B.2 The treasure flies in an arc, with sparks, and disappears in his mouth.
      const z = pit ? +(q > T0) : clamp((q - T0) / 0.36);
      const o = clamp((q - 0.95) / 0.25);
      if (f.no) continue;
      if (o < 1 && q > (pit ? T0 : 0.05))
        drawAt(
          mix(pit ? DOG_X + 30 : g, pic.mouthX, ease(z)),
          mix(GROUND_Y + (pit ? 60 : 18), pic.mouthY, z) - (pit ? 0 : 150) * sin(PI * z),
          () => {
            drawTreasure(pit ? f.c || 4 : f.c);
            if (z < 1) {
              for (let i = 0; i < 6; i++) {
                const e = i * 1.05 + pic.time * 3;
                penLine(
                  [[cos(e) * 34, sin(e) * 34], [cos(e) * 46, sin(e) * 46]],
                  4,
                  '#ffb52e',
                );
              }
            }
          },
          z < 1 ? z * 6.28 : 0.1 * sin(pic.time * 9),
          1.08 * (1 - o),
          1.08 * (1 - o),
        );
      // 5.1.B.3 And a heart.
      if (q > 0.95 && q < 1.45) drawHeart(pic.mouthX + 10, pic.mouthY - 30 - (q - 0.95) * 130, 0.75);
    } else if (f.k === 'pop') {
      // 5.1.C A balloon pops: throw the pieces once, and draw a star.
      const e = clamp(q / 0.55);
      if (e < 1) {
        const X = DOG_X + 128 - q * (pic.s.px || 470) * 0.35;
        const Y = GROUND_Y + f.y;
        if (!f.did) {
          f.did = 1;
          const c = CRAYONS[f.c];
          throwBits({
            n: 26,
            x: DOG_X + 128,
            y: Y,
            c: [c, c, mixColours(c, '#ffffff', 0.45)],
            vx: (pic.s.px || 470) * 0.85,
            sx: 430,
            vy: -190,
            sy: 400,
            z: 8,
            d: 0,
            sp: 0.02,
          });
          if (f.y === -126)
            throwBits({
              n: 1,
              x: DOG_X + 128,
              y: Y + 40,
              c: [PEN],
              vx: (pic.s.px || 470) * 0.7,
              sx: 20,
              vy: -60,
              sy: 20,
              z: 1,
              d: 0,
              sp: 0,
              str: 1,
            });
        }
        if (e < 0.26)
          drawAt(X, Y, () => {
            for (let i = 0; i < 7; i++) {
              const an = i * 0.9;
              penLine(
                [
                  [cos(an) * (30 + e * 120), sin(an) * (30 + e * 120)],
                  [cos(an) * (46 + e * 190), sin(an) * (46 + e * 190)],
                ],
                4,
                '#ffb52e',
              );
            }
          });
        C.globalAlpha = 1;
      }
    } else if (f.k === 'love') {
      // 5.1.D Three hearts.
      if (q < 1.1) {
        for (let i = 0; i < 3; i++) {
          C.globalAlpha = clamp((1.1 - q) * 2);
          drawHeart(
            pic.headX - 24 + i * 26 + 8 * sin(q * 6 + i),
            pic.headY - 58 - q * (80 + i * 26),
            0.6 + 0.18 * i,
            CRAYONS[[0, 4, 1][i]],
          );
        }
      }
      C.globalAlpha = 1;
    }
  }
  // 6. Stars in the sky when it is wild.
  if (pic.trip > 0.5) {
    for (let i = 0; i < 6; i++) {
      const x = X0 + 140 + ((i * 217 + pic.dance * 30) % (X1 - X0 - 200));
      const yy = 60 + ((i * 67) % 190);
      const z = 7 + sin(pic.dance * 4 + i) * 3;
      penLine(
        [[x - z, yy], [x + z, yy]],
        4,
        '#ffb52e',
      );
      penLine(
        [[x, yy - z], [x, yy + z]],
        4,
        '#ffb52e',
      );
    }
  }
  C.globalAlpha = 1;
}
