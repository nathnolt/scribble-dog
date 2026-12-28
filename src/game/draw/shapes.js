/*
  Small drawing helpers. The picture is 1280 wide and 720 high. On screens with
  another shape there is more to see: X0..X1 and Y0..Y1 are its real edges.
*/

// The edges of what you can see.
let X0 = 0;
let X1 = 1280;
let Y0 = 0;
let Y1 = 720;

// A filled ellipse.
const fillEllipse = (x, y, a, b, f, r = 0) => {
  // 1. Draw it and fill it.
  C.beginPath();
  C.ellipse(x, y, abs(a), abs(b), r, 0, 7);
  C.fillStyle = f;
  C.fill();
};

// A filled rectangle with round corners.
const fillRoundRect = (x, y, w, h, r, f) => {
  // 1. Draw it and fill it.
  C.beginPath();
  C.roundRect(x, y, w, h, r);
  C.fillStyle = f;
  C.fill();
};

// A line through two points, or a curve through three.
const strokeCurve = (p, w, f) => {
  // 1. Start at the first point.
  C.beginPath();
  C.moveTo(...p[0]);
  // 2. Curve or line.
  if (p.length === 3) {
    C.quadraticCurveTo(...p[1], ...p[2]);
  } else {
    C.lineTo(...p[1]);
  }
  // 3. Draw it with round ends.
  C.lineWidth = w;
  C.lineCap = 'round';
  C.strokeStyle = f;
  C.stroke();
};

// Draws something at another place, turned and stretched. f does the drawing.
const drawAt = (x, y, f, rot = 0, sx = 1, sy = 1) => {
  // 1. Move the paper.
  C.save();
  C.translate(x, y);
  C.rotate(rot);
  C.scale(sx, sy);
  // 2. Draw, and put the paper back.
  f();
  C.restore();
};

// Writes text.
const drawText = (s, x, y, z, f, al = 'center', ff = '"Gochi Hand","Comic Sans MS",cursive', wt = 400) => {
  // 1. The letters.
  C.font = wt + ' ' + z + 'px ' + ff;
  C.textAlign = al;
  C.textBaseline = 'middle';
  // 2. Write.
  C.fillStyle = f;
  C.fillText(s, x, y);
};

// Fills the picture from colour a (top) to b (bottom).
const fillGradient = (a, b, y = 560) => {
  // 1. Make the colours.
  const g = C.createLinearGradient(0, Y0, 0, y);
  g.addColorStop(0, a);
  g.addColorStop(1, b);
  // 2. Fill.
  C.fillStyle = g;
  C.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
};

// Repeats something over the whole width, for things in the background. f gets the place and a number
// that is always the same for that copy.
const repeatAcross = (off, w, f) => {
  // 1. The first and last copy you can see.
  const s = Math.floor((X0 + off) / w) - 1;
  const e = Math.ceil((X1 + off) / w) + 1;
  // 2. Draw each one.
  for (let i = s; i <= e; i++) {
    f(i * w - off, (((i * 7919) % 13) + 13) % 13, i);
  }
};

// How far each arrow is turned.
const ARROW_ANGLES = [PI, PI / 2, -PI / 2, 0];

// Draws an arrow of size s.
function drawArrow(x, y, s, d, f, edge) {
  // 1. Turn it the right way.
  drawAt(
    x,
    y,
    () => {
      // 1.1 The shape.
      C.beginPath();
      [
        [1, 0], [0.05, -0.95], [0.05, -0.42], [-0.9, -0.42], [-0.9, 0.42], [0.05, 0.42], [0.05, 0.95],
      ].forEach(([a, b], i) => (i ? C.lineTo(a * s, b * s) : C.moveTo(a * s, b * s)));
      C.closePath();
      C.lineJoin = 'round';
      // 1.2 The edge around it.
      if (edge) {
        C.lineWidth = s * 0.35;
        C.strokeStyle = edge;
        C.stroke();
      }
      // 1.3 The colour.
      C.fillStyle = f;
      C.fill();
    },
    ARROW_ANGLES[d],
  );
}

// The four small arrows that mean "any arrow".
const drawAnyArrow = (x, y, s, f) =>
  [
    [-1, 0], [0, 1], [0, -1], [1, 0],
  ].forEach(([i, j], d) => drawArrow(x + i * s * 0.52, y + j * s * 0.52, s * 0.34, d, f));

// The small picture of a step, in the bar at the bottom.
function drawStepIcon(x, y, n, s = 26) {
  // 1. A cross: leave this one alone.
  if (n.no) {
    fillEllipse(x, y, s * 0.8, s * 0.8, '#6b5a63');
    strokeCurve(
      [[x - 10, y - 10], [x + 10, y + 10]],
      6,
      '#fff',
    );
    strokeCurve(
      [[x + 10, y - 10], [x - 10, y + 10]],
      6,
      '#fff',
    );
    return;
  }
  // 2. Two arrows next to each other.
  if (n.pair) {
    drawArrow(x - s * 0.72, y, s * 0.62, n.pair[0], arrowColour(n.pair[0]), '#fff');
    drawArrow(x + s * 0.72, y, s * 0.62, n.pair[1], arrowColour(n.pair[1]), '#fff');
    return;
  }
  // 3. One arrow.
  if (n.dir < 4) {
    drawArrow(x, y, s * 0.8, n.dir, arrowColour(n.dir), '#fff');
    return;
  }
  // 4. A jump with both feet.
  if (n.dir === JUMP && opt.jump) {
    fillRoundRect(x - s * 1.25, y - s, s * 2.5, s * 2, s * 0.6, '#ffd23f');
    drawAnyArrow(x - s * 0.52, y, s * 0.8, INK, -1);
    drawAnyArrow(x + s * 0.52, y, s * 0.8, INK);
    return;
  }
  // 5. Any arrow.
  fillEllipse(x, y, s, s, '#fff');
  drawAnyArrow(x, y, s * 0.8, INK);
}
