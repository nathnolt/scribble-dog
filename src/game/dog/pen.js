/*
  The pen: lines that look as if they were drawn by hand. Every line wobbles a
  little and is drawn again 2.5 times per second.
*/

// How much point i of a line is out of place right now.
const jitter = (i, k = 2) =>
  (mix(roughness(i, pic.redraw), roughness(i, pic.redraw + 1), pic.redrawStep) - 0.5) * k * 2;

// A colour for things far away: c on a normal page, a rainbow colour when it is wild.
const softColour = (c, h, l = 80) => (pic.trip < 0.12 ? c : rainbow(h + pic.colour * 3, 85, l));

// A line through points. With `cl` it is closed and filled with that colour.
const penLine = (p, w = 5, c = PEN, cl) => {
  // 1. Go to each point, with a bit of wobble.
  C.beginPath();
  p.forEach(([i, j], q) => {
    // 1.1 In the wild parts far away things wave too.
    const u =
      i + jitter(q + i, 1.4) + (pic.wobble ? pic.wobble * 0.7 * sin(j * 0.021 + (pic.dance * PI) / 4) : 0);
    const v =
      j +
      jitter(q + j * 3, 1.4) +
      (pic.wobble ? pic.wobble * sin(i * 0.012 + (pic.dance * PI) / 2 + j * 0.01) : 0);
    if (q) {
      C.lineTo(u, v);
    } else {
      C.moveTo(u, v);
    }
  });
  // 2. Fill it.
  if (cl) {
    C.closePath();
    C.fillStyle = cl;
    C.fill();
  }
  // 3. Draw the line.
  C.lineWidth = w;
  C.strokeStyle = c;
  C.stroke();
};

// The same, but with smooth curves.
const penCurve = (p, w, c, cl, open) => {
  // 1. The points with their wobble; m() is the point in the middle of two.
  const n = p.length;
  const q = p.map(([x, y], i) => [x + jitter(i * 7 + x, 0.9), y + jitter(i * 3 + y, 0.9)]);
  const m = (a, z) => [(a[0] + z[0]) / 2, (a[1] + z[1]) / 2];
  // 2. Curve from middle to middle.
  C.beginPath();
  if (open) {
    // 3.A An open line starts and ends at its own points.
    C.moveTo(...q[0]);
    for (let i = 1; i < n - 1; i++) {
      const e = i < n - 2 ? m(q[i], q[i + 1]) : q[n - 1];
      C.quadraticCurveTo(...q[i], ...e);
    }
    if (n === 2) C.lineTo(...q[1]);
  } else {
    // 3.B A closed one goes around.
    C.moveTo(...m(q[n - 1], q[0]));
    for (let i = 0; i < n; i++) {
      C.quadraticCurveTo(...q[i], ...m(q[i], q[(i + 1) % n]));
    }
    C.closePath();
  }
  // 4. Fill it.
  if (cl) {
    C.fillStyle = cl;
    C.fill();
  }
  // 5. Draw the line.
  if (w) {
    C.lineWidth = w;
    C.strokeStyle = c;
    C.stroke();
  }
};

// A circle, out of n straight pieces.
const penCircle = (cx, cy, q, cl, w = 5, sy = 1, n = 14, c = PEN) =>
  penLine(
    Array.from({ length: n + 1 }, (_, i) => [
      cx + cos((i / n) * 2 * PI) * q,
      cy + sin((i / n) * 2 * PI) * q * sy,
    ]),
    w,
    c,
    cl,
  );

// A small heart.
const drawHeart = (x, y, z, c = '#ff7f9c') =>
  drawAt(
    x,
    y,
    () =>
      penCurve(
        [[0, 14], [-17, 0], [-15, -16], [-2, -13], [0, -6], [2, -13], [15, -16], [17, 0]],
        3,
        PEN,
        c,
      ),
    sin(pic.time * 5 + x) * 0.15,
    z,
    z,
  );
