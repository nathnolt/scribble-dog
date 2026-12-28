/*
  The heart that beats: frame() draws one picture and asks for the next one.
  At the end of this file the game starts.
*/

// A small copy of the last picture. It shines through the paper when the page is wild.
let echo = null;
let echoTurn = 0;
const echoCanvas = document.createElement('canvas');
const echoCtx = echoCanvas.getContext('2d');

// Gives a canvas the right number of pixels.
const setSize = (c, w, h) => {
  // 1. Only when it has changed, because this also makes it empty.
  w = Math.round(w);
  h = Math.round(h);
  if (c.width !== w || c.height !== h) {
    c.width = w;
    c.height = h;
  }
};

// Draws one picture.
function drawFrame() {
  // 1. Let the list in the menu roll.
  glide();
  // 2. How big is the screen? Two pixels per point is enough.
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const dp = min(devicePixelRatio || 1, 2);
  setSize(canvas, w * dp, h * dp);
  // 3. Start clean.
  for (const c of [sheet.cb, sheet.cf, C0]) {
    c.globalAlpha = 1;
    c.setLineDash([]);
  }
  C = C0;
  // 4. Some screens have no dog: setting up, measuring.
  const alone = ['wiz', 'cal', 'tap'].includes(mode);
  // 5. Go on with the run (see rules/play.js).
  const b = !alone && run ? tick(run) : 0;
  // 6. How much of the page do we show? With the bar at the bottom it is a bit more.
  const wide = alone || (run && barOn(run));
  zoom += ((wide ? 814 : 690) - zoom) * 0.08;
  // 7. Fit it in the window, and work out where its edges are.
  const s = min((w / 1280) * (wide ? 1 : 1.06), h / zoom) || 0.1;
  X0 = 640 - w / s / 2;
  X1 = 640 + w / s / 2;
  Y0 = zoom / 2 - h / s / 2;
  Y1 = zoom / 2 + h / s / 2;
  C.setTransform(s * dp, 0, 0, s * dp, (w * dp) / 2 - 640 * s * dp, (h * dp) / 2 - (zoom / 2) * s * dp);
  // 8. Does the camera move? Then we draw on two other canvases.
  const on = !alone && run && cameraOn(run) ? 1 : 0;
  // 9. It was switched on or off.
  if (on !== sheet.on) {
    sheet.on = on;
    sheet.box.hidden = !on;
    camera.t = now();
    camera.ry = camera.rx = camera.rz = 0;
    camera.z = 1;
    camera.p = -99;
  }
  // 10. Fast enough?
  if (on) adjustSharpness();
  if (mode === 'wiz') {
    // 11.A Setting up the pad.
    drawPadSetup();
  } else if (mode === 'cal') {
    // 11.B Measuring.
    drawMeasuring();
  } else if (mode === 'tap') {
    // 11.C Tapping the beat.
    drawTapping();
  } else if (run) {
    // 11.D The dog.
    const r = run;
    // 11.D.1 On which beat are we, and how far away is the dog?
    const q = beatNow(r);
    const v = [X0, X1, Y0, Y1];
    const Z = moveDistance(r) * (h > w * 1.2 && mode === 'play' ? 1.28 : 1);
    // 11.D.2 Seen from further away the edges are further out.
    const wx = (x, a) => a + (x - a) / Z;
    const s1 = s;
    {
      const s = s1 * Z;
      [X0, X1, Y0, Y1] = [wx(X0, DOG_X), wx(X1, DOG_X), wx(Y0, 470), wx(Y1, 470)];
      // 11.D.2.1 What the drawing code has to know about the camera.
      view.top = max(Y0, -70 - 110 * (1 / Z - 1));
      view.on = on;
      view.P = max(w * 1.35, h * 1.7) / s;
      // 11.D.2.2 Without the camera: just make everything smaller, around the dog.
      if (!on) {
        C0.save();
        C0.translate(DOG_X, 470);
        C0.scale(Z, Z);
        C0.translate(-DOG_X, -470);
      }
      // 11.D.2.3 With the camera.
      if (on) {
        // 11.D.2.3.1 The turned page has to be bigger than the screen, or you would see its edges.
        const [ml, mr, mv] = opt.cam > 1 ? [0.2, 0.72, 0.44] : [0.1, 0.32, 0.2];
        const W = w * (1 + ml + mr);
        const HH = min(h * (1 + 2 * mv), (770 - Y0) * s + mv * h);
        // 11.D.2.3.2 But not too many pixels.
        const d2 = min(dp, Math.sqrt(6e6 / (W * HH))) * sheet.q;
        // 11.D.2.3.3 The point around which it turns, and from how far we look.
        const ox = (DOG_X + 60 - X0) * s;
        const oy = (440 - Y0) * s;
        const P = max(w * 1.35, h * 1.7);
        const d1 = min(dp, Math.sqrt(4.2e6 / (w * h))) * sheet.q;
        const K = [X0, X1, Y0, Y1];
        // 11.D.2.3.4 The canvas in the back is as big as the screen.
        setSize(sheet.b, w * d1, h * d1);
        sheet.cb.setTransform(s * d1, 0, 0, s * d1, -X0 * s * d1, -Y0 * s * d1);
        // 11.D.2.3.5 The one in front is bigger.
        X0 -= (ml * w) / s;
        X1 += (mr * w) / s;
        Y0 -= (mv * h) / s;
        Y1 = Y0 + HH / s;
        for (const c of [sheet.f]) {
          // 11.D.2.3.5.1 Its size and its place.
          setSize(c, W * d2, HH * d2);
          const x = c.getContext('2d');
          x.setTransform(s * d2, 0, 0, s * d2, -X0 * s * d2, -Y0 * s * d2);
          const st = c.style;
          st.left = -ml * w + 'px';
          st.top = -mv * h + 'px';
          st.width = W + 'px';
          st.height = HH + 'px';
          st.transformOrigin = `${ox + ml * w}px ${oy + mv * h}px`;
        }
        // 11.D.2.3.6 Make it empty.
        sheet.cf.clearRect(X0, Y0, X1 - X0, Y1 - Y0);
        // 11.D.2.3.7 How far is it turned now?
        const [ry, rx, rz, z] = moveCamera(r, q);
        view.c = [ry, rx, rz, z];
        // 11.D.2.3.8 Let the browser turn it.
        sheet.box.style.perspective = P + 'px';
        sheet.box.style.perspectiveOrigin = `${ox}px ${oy}px`;
        sheet.w.style.transformOrigin = `${ox}px ${oy}px`;
        sheet.w.style.transform = `rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) rotateZ(${rz.toFixed(3)}deg) scale(${z.toFixed(4)})`;
        // 11.D.2.3.9 Remember the edges of both.
        sheet.F = [X0, X1, Y0, Y1];
        [X0, X1, Y0, Y1] = K;
        sheet.K = K;
        // 11.D.2.3.10 Work out the sines for this picture.
        prepareTurn();
        // 11.D.2.3.11 Start drawing in the back.
        C0.clearRect(v[0], v[2], v[1] - v[0], v[3] - v[2]);
        C = sheet.cb;
      }
      // 11.D.2.4 In the menu the page is always a bit alive.
      if (r.demo) {
        r.heat = r.mh ?? 0.22;
        r.s.h = 8;
      }
      // 11.D.2.5 The title screen: who sings now?
      if (r.title) updateTitle(r, q);
      // 11.D.2.6 The run was replaced while we were busy: try again with the next picture.
      if (run !== r) {
        C = C0;
        requestAnimationFrame(drawFrame);
        return;
      }
      // 11.D.2.7 The dog and everything around him.
      r.g.draw(r, q);
      // 11.D.2.8 The letters of the title.
      if (r.title) drawTitle(r, q);
      // 11.D.2.9 Put the canvas back.
      if (!on) C0.restore();
    }
    if ((r.s.trip || 0) > 0.45 && (echoTurn ^= 1) && echo) {
      // 11.D.3.A Very wild: every second picture is copied for the next one.
    } else if ((r.s.trip || 0) > 0.45) {
      // 11.D.3.B Copy this one, but small.
      const a = on ? sheet.b : canvas;
      {
        const z = min(1, Math.sqrt(1.6e5 / (a.width * a.height)));
        setSize(echoCanvas, a.width * z, a.height * z);
      }
      echoCtx.drawImage(a, 0, 0, echoCanvas.width, echoCanvas.height);
      // 11.D.3.B.1 With the camera it is in two parts.
      if (on) {
        const [a0, a1, b0, b1] = sheet.K;
        const [f0, f1, g0, g1] = sheet.F;
        const kx = echoCanvas.width / (a1 - a0);
        const ky = echoCanvas.height / (b1 - b0);
        echoCtx.drawImage(sheet.f, (f0 - a0) * kx, (g0 - b0) * ky, (f1 - f0) * kx, (g1 - g0) * ky);
      }
      echo = echoCanvas;
    } else {
      // 11.D.3.C Not wild: no copy.
      echo = null;
    }
    // 11.D.4 Now the texts, in their normal place.
    [X0, X1, Y0, Y1] = v;
    C = C0;
    C.globalAlpha = 1;
    if (r.title) {
      drawTitleHint(r, q);
    } else {
      hud(r, q);
    }
  }
  // 12. And again, when the screen is ready for it.
  requestAnimationFrame(drawFrame);
}

// For testing: lets you look inside the game from the console of the browser.
window.__faa = {
  ground: walkedPixels,
  footing,
  win: timingWindow,
  step: pressArrow,
  stretch: stretchSound,
  atSpeed,
  get ac() {
    return ac;
  },
  far: distance,
  setOwn: saveOwnMix,
  ownOf: ownMix,
  levelOf,
  get lab() {
    return lab;
  },
  get ear() {
    return earlySound;
  },
  RECENT: recentSongs,
  ALLS: allSongs,
  timing: analyseTiming,
  timLog: timingLog,
  songOff: songOffsets,
  DRILLS,
  drillR: drillRecipe,
  drillOf: currentDrill,
  labText,
  labNow,
  nav: menus,
  CAREER,
  car: career,
  newRun,
  cam: camera,
  SHOTS,
  eng: engine,
  stats: countSong,
  taught,
  get run() {
    return run;
  },
  get mode() {
    return mode;
  },
  get trk() {
    return track;
  },
  beat: beatNow,
  opt,
  GAMES,
  compile: composeTune,
  mine: openedSongs,
  hop: nextSong,
};

// Start with the main menu.
home();
if (!load('vidq', 0)) {
  // 1.A A new player: first two questions.
  menus.push(freeSongsMenu(1));
  drawMenu();
} else if (load('tutq', 0)) {
  // 1.B He stopped after the first one.
  menus.push(tutorialMenu());
  drawMenu();
}

// Tell it when nothing can be remembered here.
setTimeout(warnAboutForgetting, 4000);

// Go!
drawFrame();

// Get the engine that opens songs when nothing else is happening, so that the first song starts fast.
setTimeout(
  () =>
    (window.requestIdleCallback || setTimeout)(() => {
      for (const i of [1, 2]) {
        countSong(GAMES[0], i, 1);
      }
    }),
  2500,
);
