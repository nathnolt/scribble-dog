/*
  How the letters of the title come in and move.
*/

// The order in which the letters jump out of the ground.
const HURRY = [3, 8, 0, 5, 10, 1, 6, 2, 9, 4, 7];

// Where letter i is, t seconds after the start. Gives back nothing when it isn't there yet. `over`
// draws something on top of it, `legs` below it.
function letterPlace(r, i, w, t, m, b) {
  // 1. Which way, and where does the letter belong?
  const a = opening.arrive;
  const art = r.s.art;
  const X = 640 + w.x;
  const g = 470;
  const none = { x: 0, y: 0, r: 0 };
  // 2. The drawings are not ready yet.
  if (!art) return a === 'pen' ? none : null;
  // 3. Written with a pen: they are at their place already (see titleWords).
  if (a === 'pen') return none;
  // 4. Bees carry them in.
  if (a === 'bees') {
    // 4.1 They come from the right, waving up and down.
    const u = (t - 0.1 - i * 0.21) / 1.05;
    if (u <= 0) return null;
    const e = 1 - (1 - clamp(u)) ** 3;
    const x = (1 - e) * (X1 - X + 140);
    const y = (1 - e) * -120 + Math.sin(u * 9 + i) * 16 * (1 - e);
    const q = u - 1;
    return {
      x,
      y,
      r: 0.22 * (1 - e) * Math.sin(u * 11),
      // The bee, holding the letter; afterwards it flies off.
      over: (px, py) => {
        if (q < 1.3)
          drawAt(
            px + (q > 0 ? q * q * 260 * (i % 2 ? 1 : -1) : 0),
            py - 62 - (q > 0 ? q * q * 420 : 0) + 4 * Math.sin(now() * 13 + i),
            () => {
              if (q <= 0) {
                C.lineWidth = 3;
                C.strokeStyle = PEN;
                C.beginPath();
                C.moveTo(-8, 14);
                C.lineTo(-10, 34);
                C.moveTo(8, 14);
                C.lineTo(10, 34);
                C.stroke();
              }
              art.bee(0.95);
            },
          );
      },
    };
  }
  // 5. They hang on balloons.
  if (a === 'balloons') {
    const G = (r.s.gone ||= {});
    // 5.1 They float up from below.
    const u = clamp((t - 0.15 - i * 0.13) / 2.3);
    const e = 1 - (1 - u) ** 3;
    if (u <= 0) return null;
    const fl = G[i] ? 0 : 1;
    const y = (1 - e) * (Y1 - 60) + fl * 9 * Math.sin((b * PI) / 2 + i * 0.8);
    const z = 24;
    // 5.2 Near the end of the song the balloons pop, one by one.
    if (b >= 8 && m >= 96 + i && m < 120 && !G[i]) {
      G[i] = now();
      art.emit({
        n: 14,
        x: X,
        y: 62,
        c: [CRAYONS[(i + 2) % 5]],
        vx: (r.s.px || 470) * 0.9,
        sx: 330,
        vy: -120,
        sy: 300,
        z: 7,
        d: 0,
        sp: 0.02,
      });
      if (r.kind === 'prev' && ac && B) {
        const T = ac.currentTime;
        noiseHit(T, 0.05, 0.16, 2600, 'highpass', B.all);
        tone(700, T, 0.06, 0.08, 'square', 220, B.all);
      }
    }
    // 5.3 Then the letter falls a bit.
    const d = G[i] ? now() - G[i] : 0;
    const drop = d && d < 0.5 ? 26 * Math.sin((d / 0.5) * PI) : 0;
    return {
      x: fl * 6 * Math.sin((b * PI) / 4 + i),
      y: y + drop,
      r: fl * 0.05 * Math.sin((b * PI) / 2 + i),
      // The balloon.
      over: (px, py) => {
        if (!G[i])
          drawAt(
            px,
            py - 88,
            () => art.balloon(CRAYONS[(i + 2) % 5], z, 30),
            0.08 * Math.sin((b * PI) / 2 + i),
          );
      },
    };
  }
  // 6. The dog digs them up.
  if (a === 'dig') {
    const G = (r.s.gone ||= {});
    // 6.1 Whose turn is it?
    const k = HURRY[i];
    const u = (t - 0.35 - k * 0.19) / 0.62;
    if (u <= 0) return null;
    // 6.2 Sand flies.
    if (!G[i]) {
      G[i] = 1;
      art.emit({
        n: 15,
        x: X,
        y: g - 8,
        c: ['#b98252', '#9c6b40', '#8a6038'],
        vx: (r.s.px || 470) * 0.9,
        sx: 210,
        vy: -380,
        sy: 200,
        z: 6,
        d: 0,
        sp: 0.12,
        ro: 1,
      });
    }
    // 6.3 The letter jumps out, turns once and bounces.
    const v = clamp(u);
    const e = 1 - (1 - v) ** 2;
    const o = u > 1 ? Math.exp(-(u - 1) * 4) * Math.sin((u - 1) * 11) * 26 : 0;
    return { x: 0, y: (1 - e) * 330 - 60 * Math.sin(v * PI) + o, r: (1 - e) * (i % 2 ? 6.28 : -6.28) };
  }
  // 7. Otherwise they walk in on two legs.
  const hx = Math.max(X, 520);
  const far = X1 + 80 - hx;
  const walk = far / 620;
  const q = t - 0.1 - i * 0.27;
  const ph = now() * 13 + i;
  if (q <= 0) return null;
  // 8. First walking, then a jump to their place.
  const jp = clamp((q - walk) / 0.5);
  const on = q < walk;
  const x = on ? hx + far * (1 - q / walk) - X : (hx - X) * (1 - jp);
  const y = on
    ? g - 228 - 7 * abs(Math.sin(ph))
    : (g - 228) * (1 - jp) - 150 * Math.sin(jp * PI) * (jp < 1 ? 1 : 0);
  return {
    x,
    y,
    r: on ? 0.07 * Math.sin(ph) : 0,
    // The legs.
    legs: () => {
      // 1. How far apart?
      const sw = on ? Math.sin(ph) * 13 : jp < 1 ? 16 : 9 * Math.sin(b * PI + i * PI);
      const k = w.w / 2;
      C.lineCap = 'round';
      C.lineWidth = 7;
      C.strokeStyle = PEN;
      // 2. Left and right.
      for (const d of [-1, 1]) {
        const fx = k + d * 9 + sw * d;
        const fy = (on ? 31 : 27) - (on ? 0 : 3 * d * Math.sin(b * PI));
        C.beginPath();
        C.moveTo(k + d * 9, 92);
        C.lineTo(fx, 92 + fy);
        C.lineTo(fx + 9, 92 + fy);
        C.stroke();
      }
    },
  };
}

// Draws all letters.
function drawTitle(r, b) {
  // 1. How much time has passed, and the wobble of the pen (see dog/pen.js).
  const dt = min(0.05, now() - (r.s.lt || now()));
  r.s.lt = now();
  const s = r.s;
  const m = r.m;
  const A = opt.calm ? 0.35 : 1;
  const t = now() - r.born;
  const T0 = Math.floor(now() * 2.5);
  const Tu = smoothStep(now() * 2.5 - T0);
  const J = (i, k) => (mix(roughness(i, T0), roughness(i, T0 + 1), Tu) - 0.5) * k * 2;
  // 2. Is there anything to draw?
  const al = 1;
  if (al > 0.02) {
    // 2.1 One by one.
    TITLE.forEach((w, i) => {
      // 2.1.1 How much of it was written, and where is it?
      const born = opening.arrive === 'pen' || opt.calm ? clamp((t - 0.12 - i * 0.1) / 0.45) : 1;
      if (born <= 0) return;
      const v0 = opt.calm ? { x: 0, y: 0, r: 0 } : letterPlace(r, i, w, t, m, b);
      if (!v0) return;
      // 2.1.2 How does it dance? hop = up, tilt = turned, big = bigger.
      let hop = 0;
      let tilt = 0;
      let big = 0;
      // 2.1.3 It jumps when it sings.
      for (const v of r.vox) {
        const e = (m - v.b) * opening.spb;
        // 2.1.3.1 In the long howl they all go up.
        if (v.how) {
          const q = clamp(e * 2) * clamp((v.b + v.d + 0.6 - m) * 2);
          hop += q * (16 + 15 * sin(b * PI - i * 0.55));
          tilt -= 0.12 * q;
          big += 0.1 * q;
          continue;
        }
        // 2.1.3.2 Is this voice ours?
        const mine =
          v.g === w.g ||
          (v.g === 3 && !v.hum && i % 3 === Math.round(v.b * 4) % 3) ||
          (v.hum && i % 4 === Math.floor(v.b) % 4);
        if (!mine) continue;
        // 2.1.3.3 A little jump.
        const q = (e - (v.g < 3 ? 0.02 * (i % 5) : 0)) / 0.34;
        if (q > 0 && q < 1) hop += (v.hum ? 16 : 40) * 4 * q * (1 - q);
        if (q > 0 && q < 0.8) big += 0.07 * sin((q * PI) / 0.8);
      }
      // 2.1.4 All of them move with the beat.
      const be = 0.5 + 0.5 * cos(b * PI * 2);
      const wk = b >= 8 && m >= 32 && m < 64 ? 1 : 0;
      hop += 7 * be;
      tilt += 0.035 * sin((b * PI) / 2 + i * 0.7);
      // 2.1.5 Go there softly.
      const L = ((s.let ||= [])[i] ||= { h: hop, r: tilt, z: big, k: wk });
      const go = 1 - Math.exp(-dt * 30);
      L.h += (hop - L.h) * go;
      L.r += (tilt - L.r) * go;
      L.z += (big - L.z) * go;
      L.k += (wk - L.k) * (1 - Math.exp(-dt * 3));
      // 2.1.6 The height, the size, and flatter on the beat.
      const y = 150 - (L.h + L.k * 9 * sin(b * PI + i * PI)) * A + J(i, 0.6);
      const sq = 1 + L.z * A;
      const g = (1 - be) * 0.025 * A;
      tilt = L.r;
      // 2.1.7 Go to its place.
      C.save();
      C.globalAlpha = al;
      C.translate(640 + w.x + v0.x, y + 45 + v0.y);
      C.rotate(tilt * A + v0.r);
      C.scale(sq * (1 + g), sq * (1 - g));
      C.translate(-w.w / 2, -90);
      // 2.1.8 The legs go behind it.
      if (v0.legs) v0.legs();
      // 2.1.9 The line of the letter, with some wobble.
      C.beginPath();
      w.p.forEach(([x, z], j) => {
        // 2.1.9.1 Where does this point go, with the wobble?
        const e = i * 31 + x * 3 + z * 7;
        const q = x + J(e, 1.2);
        const n = z + J(e + 500, 1.2);
        // 2.1.9.2 Draw to it.
        if (j) {
          C.lineTo(q, n);
        } else {
          C.moveTo(q, n);
        }
      });
      C.lineCap = C.lineJoin = 'round';
      // 2.1.10 Not finished yet: only a part of the line.
      if (born < 1) C.setLineDash([w.l * born * 1.02, 999]);
      // 2.1.11 First the thick blue line, then the colour in it.
      C.lineWidth = 27;
      C.strokeStyle = PEN;
      C.stroke();
      C.lineWidth = 16;
      C.strokeStyle = CRAYONS[i % 5];
      C.stroke();
      C.restore();
      // 2.1.12 What goes over it.
      v0.over?.(640 + w.x + v0.x, y + v0.y, L.r);
    });
  }
  // 3. Notes come out of the mouth of the dog.
  const P = s.P;
  if (P) {
    // 3.1 For each voice.
    for (const v of r.vox) {
      const e = m - v.b;
      const u = e / (v.d + 1.5);
      if (u < 0 || u > 1) continue;
      const k = v.how ? 3 : 1;
      // 3.1.1 A long howl gives three.
      for (let i = 0; i < k; i++) {
        // 3.1.1.1 They go up and to the side.
        const q = u * 1.25 - i * 0.14;
        if (q < 0 || q > 1) continue;
        const x = DOG_X + P.hx + 78 + q * 120 + 14 * sin(q * 9 + v.b);
        const y = 467 + P.hy - 14 - q * 105 - i * 8;
        // 3.1.1.2 Draw a note.
        C.save();
        C.globalAlpha = clamp((1 - q) * 2.5);
        C.translate(x, y);
        C.rotate(0.2 * sin(q * 8));
        C.lineCap = 'round';
        C.lineWidth = 4;
        C.strokeStyle = PEN;
        C.beginPath();
        C.moveTo(6, 0);
        C.lineTo(8, -26);
        C.lineTo(20, -20);
        C.stroke();
        C.beginPath();
        C.ellipse(0, 1, 7.5, 5.5, -0.3, 0, 7);
        C.fillStyle = CRAYONS[Math.floor(v.b * 2 + i) % 5];
        C.fill();
        C.lineWidth = 3;
        C.stroke();
        C.restore();
      }
    }
  }
}

// Asks for a press, because without one the browser doesn't allow music.
function drawTitleHint(r) {
  // 1. Not needed.
  if (titleMusic() || opt.song === 0 || !topMenu()?.home) return;
  // 2. The text in a box.
  const s = 'Press any arrow for the music';
  C.font = '600 27px Outfit,sans-serif';
  const w = C.measureText(s).width + 52;
  const y = Y1 - 84;
  fillRoundRect(636 - w / 2, y - 4, w + 8, 66, 19, PEN);
  fillRoundRect(640 - w / 2, y, w, 58, 16, '#fff');
  drawText(s, 640, y + 30, 27, PEN, 'center', 'Outfit,sans-serif', 600);
}
