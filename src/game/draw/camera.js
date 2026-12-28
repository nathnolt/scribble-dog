/*
  The camera: the page is a flat sheet that is turned a little, like a book in
  your hand. The browser does the turning (CSS 3D); the code here decides how
  far, and works out where things have to be drawn so that hills and clouds
  seem to stand behind the page.
*/

// Names of the setting, and how strong each is.
const CAMERA_NAMES = ['Still', 'Gentle', 'Swinging'];
const CAMERA_AMOUNT = [0, 1, 2.35];

// Where the camera is now, where it comes from and where it goes. ry, rx, rz = turned around the three
// directions, z = closer.
const camera = { ry: 0, rx: 0, rz: 0, z: 1, t: 0, p: -99, to: [0, 0, 0, 1], from: [0, 0, 0, 1] };

// Places where the camera can go.
const SHOTS = [
  [12, 2, -0.8, 1.01], [11, -3, 1.2, 0.97], [4, 5.5, 0, 1.03], [-5, 2.5, 1.4, 1.02], [13, 4, 0, 0.98],
  [6, -4, -1.8, 1.05],
];

// How far away the dog is seen. Fast songs show more of the road.
const distance = { z: 1 };

// Moves that slowly to where it should be.
function moveDistance(r) {
  // 1. The choice of the player, or enough road for this speed.
  const fixed = (opt.zoom || 0) / 100;
  const to = r.title || r.les ? 1 : fixed || clamp((X1 - DOG_X - 70) / (1.6 * (r.s.px || 470)), 0.55, 1);
  // 2. Go there bit by bit.
  distance.z += (to - distance.z) * 0.06;
  if (abs(to - distance.z) < 0.002) distance.z = to;
  return distance.z;
}

// What the camera looks like in this picture.
const view = { top: 0, P: 2000, on: 0, c: [0, 0, 0, 1] };

// Where a point of the page ends up on the screen, up or down.
function onScreen(dx, dy) {
  // 1. Turn it around the three directions.
  const q = PI / 180;
  const [ry, rx, rz, z] = view.c;
  const a = dx * z;
  const b = dy * z;
  const x = a * cos(rz * q) - b * sin(rz * q);
  const y = a * sin(rz * q) + b * cos(rz * q);
  const z1 = -x * sin(ry * q);
  // 2. What is further away gets smaller.
  return ((y * cos(rx * q) - z1 * sin(rx * q)) * view.P) / (view.P - y * sin(rx * q) - z1 * cos(rx * q));
}

// How high something must be drawn at x to appear m pixels below the top of the screen, however the
// page is turned.
function heightInSky(x, m) {
  const want = view.top + m - 440;
  // 1. The page is not turned: easy.
  if (!view.on) return want + 440;
  // 2. Otherwise guess, and make the guess better a few times.
  const dx = x - DOG_X - 60;
  let a = want;
  let b = want - 60;
  let fa = onScreen(dx, a);
  let fb = onScreen(dx, b);
  for (let i = 0; i < 4 && abs(fb - fa) > 0.01; i++) {
    const c = b + ((want - fb) * (b - a)) / (fb - fa);
    a = b;
    fa = fb;
    b = c;
    fb = onScreen(dx, b);
  }
  // 3. Never too high or too low.
  return clamp(b + 440, 440 - 770 / distance.z, 170);
}

// How far behind the dog the paper, the sun and the margin are.
const DEPTHS = { paper: -2100, sun: -1900, page: -70 };

// The sines and cosines for this picture, so that they are only worked out once.
const turn = {};

// Works them out.
function prepareTurn() {
  // 1. Forget the old widths.
  widths = {};
  const q = PI / 180;
  // 2. From degrees to numbers.
  const [ry, rx, rz, z] = view.c;
  Object.assign(turn, {
    cy: cos(ry * q),
    sy: sin(ry * q),
    cx: cos(rx * q),
    sx: sin(rx * q),
    cz: cos(rz * q) * z,
    sz: sin(rz * q) * z,
    sd: sin(7 * q * Math.tanh(rx / 7)),
  });
}

// Where a point at depth D has to be drawn on the page.
function placeAtDepth(x, y, D) {
  // 1. The page is not turned: no difference.
  if (!view.on) return [x, y];
  // 2. Move it back and turn it with the page.
  const P = view.P;
  const m = (P - D) / P;
  const a = (x - DOG_X - 60) * m;
  const b = (y - 440) * m;
  const x1 = a * turn.cz - b * turn.sz;
  const y1 = a * turn.sz + b * turn.cz;
  const z1 = -x1 * turn.sy + D * turn.cy;
  // 3. And from there to the sheet.
  const k = P / max(P * 0.25, P - y1 * turn.sx - z1 * turn.cx);
  return [
    DOG_X + 60 + (x1 * turn.cy + D * turn.sy) * k,
    440 + (y1 * turn.cx + x1 * turn.sy * turn.sx - D * turn.cy * turn.sd) * k,
  ];
}

// Draws something at depth D. f does the drawing.
function drawAtDepth(x, y, D, f) {
  // 1. The page is not turned: just draw.
  if (!view.on) return f();
  // 2. Where do this point and two points next to it end up?
  const h = 24;
  const o = placeAtDepth(x, y, D);
  // 3. Out of the picture.
  if (o[0] < X0 - 420 || o[0] > X1 + 420) return;
  const u = placeAtDepth(x + h, y, D);
  const v = placeAtDepth(x, y - h, D);
  // 4. From that follows how it is stretched and slanted.
  const a = (u[0] - o[0]) / h;
  const b = (u[1] - o[1]) / h;
  const c = (o[0] - v[0]) / h;
  const d = (o[1] - v[1]) / h;
  // 5. Draw it like that.
  C.save();
  C.transform(a, b, c, d, o[0] - a * x - c * y, o[1] - b * x - d * y);
  f();
  C.restore();
}

// How much extra width is needed at each depth.
let widths = {};

// Works that out: things far away have to go on further to the left and right.
function extraWidth(D) {
  if (!view.on) return 0;
  // 1. We have it already.
  let e = widths[D];
  if (e === undefined) {
    // 1.1 Make it wider until it covers the screen.
    e = 60;
    while (
      e < 7000 &&
      (placeAtDepth(X1 + e, 440, D)[0] < X1 + 90 || placeAtDepth(X0 - e, 440, D)[0] > X0 - 90)
    ) {
      e += 140;
    }
    widths[D] = e;
  }
  return e;
}

// Like repeatAcross(), for something at depth D.
function repeatAtDepth(D, off, w, f) {
  // 1. Make the picture wider for a moment.
  const a = X0;
  const z = X1;
  const e = extraWidth(D);
  X0 -= e;
  X1 += e;
  repeatAcross(off, w, f);
  X0 = a;
  X1 = z;
}

// Does the camera move? Not in lessons and not in calm mode.
const cameraOn = (r) => (opt.cam || opt.drift) && !opt.calm && r && !r.les && !helping(r);

// Works out how the page is turned at beat b.
function moveCamera(r, b) {
  // 1. Which part of the song is it? Every 16 beats there is a new shot.
  const dt = min(0.05, now() - camera.t);
  camera.t = now();
  const A = CAMERA_AMOUNT[opt.cam || 0];
  const k = Math.floor((b - (r.main < NEVER ? r.main : 0)) / 16);
  // 2. Choose one.
  if (k !== camera.p) {
    camera.p = k;
    // 2.1 By chance, but the same every time. Half of the time the page lies straight.
    const g = seededRandom(r.seed * 31 + k * 7);
    const i = Math.floor(g() * SHOTS.length);
    const flat = r.demo ? false : k < 1 || (k % 2 === 0 && g() < 0.75);
    camera.from = [camera.ry, camera.rx, camera.rz, camera.z];
    camera.u = 0;
    // 2.2 Loud music: turn further.
    const l = r.song?.lo;
    const j = l && Math.floor(b - r.main);
    const q = l ? clamp(0.55 + (0.5 * (l[j + 8] || 0)) / (l[l.length >> 1] || 1), 0.6, 1.15) : 1;
    // 2.3 Remember where we come from and where we go.
    const s = SHOTS[i];
    camera.to = flat ? [0, 0, 0, 1] : [s[0] * A * q, s[1] * A * q, s[2] * A * q, 1 + (s[3] - 1) * A];
  }
  // 3. Move there in six beats, with a soft start and end.
  camera.u = min(1, (camera.u || 0) + dt / r.spb / 6);
  const e = camera.u * camera.u * (3 - 2 * camera.u);
  const v = camera.from.map((a, i) => mix(a, camera.to[i], e));
  // 4. A small bump with every hit.
  const h = clamp(1 - (now() - (r.last2 || -9)) / 0.2);
  const d = (b * PI) / 16;
  camera.ry = v[0];
  camera.rx = v[1];
  camera.rz = v[2];
  camera.z = v[3];
  // 5. The slow turn that goes on all the time.
  camera.dr = (camera.dr || 0) + ((opt.drift ? 1 : 0) - (camera.dr || 0)) * min(1, dt * 0.8);
  camera.c = (camera.c || 0) + dt;
  const g2 = camera.dr * (1 - 0.45 * min(1, abs(v[0]) / 12));
  // 6. Add it all up.
  const c = camera.c * 2 * PI;
  return [
    v[0] + 1.1 * A * sin(d) + 8 * g2 * sin(c / 27),
    v[1] + 0.7 * A * sin(d * 1.7) + 2.6 * g2 * sin(c / 19 + 1),
    v[2] + 0.35 * A * sin(d * 0.8) + 0.6 * g2 * sin(c / 33),
    v[3] + 0.006 * A * h * h,
  ];
}

// The two canvases for the turned page: one for the back, one for what stands in front.
const sheet = { on: 0, q: 1, b: $('wb'), f: $('wf'), box: $('cam'), w: $('world') };
sheet.cb = sheet.b.getContext('2d');
sheet.cf = sheet.f.getContext('2d');

// From here on draw on the canvas in front.
const drawInFront = () => {
  if (sheet.on) {
    C = sheet.cf;
    [X0, X1, Y0, Y1] = sheet.F;
    C.globalAlpha = 1;
    C.setLineDash([]);
    C.lineCap = C.lineJoin = 'round';
  }
};
