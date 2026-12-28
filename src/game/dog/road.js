/*
  The road that the dog walks on. It is one line of the pen, that also goes
  down into the holes and up over the little hills.
*/

// How steep the ground is at x.
const slopeAt = (x) => Math.atan((groundWave(x + 26) - groundWave(x - 26)) / 52);

// Three blades of grass.
const drawGrass = (x, i, z = 1) => {
  // 1. Where the ground is, and how they bend.
  const g = GROUND_Y + groundWave(x) + 1;
  const w = sin((pic.dance * PI) / 2 + i) * 2.5 * (1 + pic.wave);
  // 2. Draw them.
  for (const [a, h] of [[-6, 10], [0, 15], [6, 9]]) {
    penLine(
      [[x + a * 0.5, g], [x + a + w, g - h * z]],
      3,
      pic.trip < 0.12 ? '#4d9a4a' : rainbow(118 + 20 * sin(i), 50, 46),
    );
  }
};

// The shapes in the road: a hole, a hill with something in it, and a hill that was dug up.
const HOLE_SHAPE = [
  [-88, 0], [-74, -4], [-62, 2], [-54, 38], [-60, 70], [-40, 104], [-4, 112], [34, 106], [56, 72], [52, 36],
  [62, 2], [74, -4], [88, 0],
];
const HEAP_SHAPE = [[-60, 0], [-45, -6], [-26, -22], [4, -30], [30, -20], [47, -5], [62, 0]];
const DUG_SHAPE = [[-60, 0], [-42, -8], [-25, -6], [3, 10], [29, -6], [45, -8], [62, 0]];

// Draws the road.
function drawRoad(r, b) {
  // 1. Coloured stripes below it when the page is wild.
  if (pic.trip > 0.06) {
    for (let i = 0; i < 5; i++) {
      C.globalAlpha = clamp((pic.trip - 0.06) * 2);
      paperLine(
        GROUND_Y + 62 + i * 36,
        10 + 16 * pic.trip,
        20,
        rainbow(i * 60 - pic.colour * 4, 95, 72),
        DEPTHS.page,
      );
    }
  }
  // 2. From here on things stand in front (see draw/camera.js).
  C.globalAlpha = 1;
  drawInFront();
  // 3. Look for holes and hills that are in the picture.
  const bumps = [];
  for (const n of r.notes) {
    // 3.1 Which arrows, and how far away?
    const q = n.pair || [n.dir];
    const dx = walkedPixels(r, n.b) - pic.walked;
    n.sd ??= n.b;
    if (dx > X1 - DOG_X + 260 || dx < -DOG_X + X0 - 260) continue;
    const up = q.includes(U);
    const dn = q.includes(D);
    const rt = q.includes(R);
    if (up && (!n.pair || dn)) {
      // 3.2.A A jump: a hole.
      bumps.push({ n, c: DOG_X + 120 + dx, hole: 1, p: HOLE_SHAPE });
    } else if (dn && !up && !rt) {
      // 3.2.B Digging: a hill, that gets flat when it was dug up.
      const e = n.hit > 0 ? ease((pic.time - (n.ht ||= pic.time)) / 0.16) : 0;
      bumps.push({
        n,
        c: DOG_X + 100 + dx,
        sand: q.includes(L),
        p: HEAP_SHAPE.map(([x, y], i) => [x, mix(y, DUG_SHAPE[i][1], e)]),
      });
    }
  }
  // 4. From left to right.
  bumps.sort((a, z) => a.c - z.c);
  // 5. Move each shape to its place on the road.
  for (const h of bumps) {
    h.q = h.p.map(([x, y], i) => [
      h.c + x + jitter(i * 5 + h.n.c, 1.2),
      GROUND_Y + groundWave(h.c + x) + y + jitter(i * 7 + h.n.c, 1.2),
    ]);
  }
  // 6. The points of the road without them.
  const gp = [];
  const road = [];
  for (let x = Math.floor(X0 / 40) * 40 - 40; x <= X1 + 40; x += 40) {
    gp.push([x, GROUND_Y + groundWave(x) + jitter(x, 1.3)]);
  }
  {
    // 6.1 Now one line: road, hole, road, hill, road.
    let i = 0;
    let last = -1e9;
    for (const h of bumps) {
      // 6.2 First the road up to this shape.
      const a = h.q[0][0];
      const z = h.q[h.q.length - 1][0];
      while (i < gp.length && gp[i][0] < a - 8) {
        if (gp[i][0] > last + 8) road.push(gp[i]);
        i++;
      }
      // 6.3 Then the shape.
      h.q.forEach((p, j) => {
        if (j > 1 || p[0] > last) road.push(p);
      });
      last = z;
    }
    // 6.4 And the road after the last one.
    for (; i < gp.length; i++) {
      if (gp[i][0] > last + 8) road.push(gp[i]);
    }
  }
  // 7. Colours below the line.
  if (pic.trip > 0.2) {
    for (let i = 3; i > 0; i--) {
      penLine(
        gp.map(([x, y]) => [x, y + i * 9 * pic.trip]),
        5,
        rainbow(pic.colour * 5 + i * 60, 95, 68, 0.7),
      );
    }
  }
  // 8. Short strokes below the road.
  C.beginPath();
  repeatAcross(pic.s.od, 48, (x) => {
    const o = groundWave(x);
    C.moveTo(x + jitter(x, 1.4), GROUND_Y + 14 + o);
    C.lineTo(x - 10 + jitter(x + 9, 1.4), GROUND_Y + 30 + o);
  });
  C.lineWidth = 3;
  C.strokeStyle = '#9db0dc';
  C.stroke();
  // 9. Fill the holes and hills.
  for (const h of bumps) {
    C.beginPath();
    h.q.forEach((p, i) => (i ? C.lineTo(...p) : C.moveTo(...p)));
    if (!h.hole) {
      for (let x = 48; x >= -46; x -= 16) {
        C.lineTo(h.c + x, GROUND_Y + groundWave(h.c + x) + 10 + 5 * cos(x * 0.05) + jitter(x, 2));
      }
    }
    C.closePath();
    C.fillStyle = h.hole ? '#1c2a5c' : h.sand ? '#f2d58c' : '#b98252';
    C.fill();
  }
  // 10. The line itself.
  C.beginPath();
  road.forEach((p, i) => (i ? C.lineTo(...p) : C.moveTo(...p)));
  C.lineWidth = 6 + 3 * pic.trip;
  C.strokeStyle = PEN;
  C.stroke();
  // 11. Grass at the edges.
  for (const h of bumps) {
    const c = h.c;
    const i = h.n.sd * 3;
    if (h.hole) {
      // 11.1.A Next to a hole.
      drawGrass(c - 92, i, 0.9);
      drawGrass(c + 90, i + 2);
    } else {
      // 11.1.B Next to a hill, with a few crumbs on it.
      drawGrass(c - 60, i);
      if (h.n.c % 2) drawGrass(c + 62, i + 1, 0.8);
      for (const [a, z] of [[-24, 3], [10, 5], [30, 1]]) {
        fillEllipse(c + a, GROUND_Y + groundWave(c + a) + z, 2.6, 2.2, h.sand ? '#b98c3a' : '#8a5a34');
      }
    }
  }
}
