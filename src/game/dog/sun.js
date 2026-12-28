/*
  The sun. It shows how you are doing: it smiles, laughs, puts on sunglasses
  when you hit sixteen in a row, and looks sad after a miss.
*/

// How does the sun feel?
function sunMood(r) {
  // 1. What we remember about it.
  pic.sun = pic.s.sun ||= { sad: 0, joy: 0, off: 0 };
  pic.playing = !r.demo && !r.title;
  const go3 = (k, to, v) => (pic.sun[k] += (to - pic.sun[k]) * v);
  // 2. The combo, and how long ago the last miss was.
  const run3 = pic.playing ? r.streak || 0 : 0;
  const bad3 = pic.playing ? pic.time - (pic.s.bad ?? -9) : 9;
  if (run3 >= 16 && !pic.sun.on && !r.dead) {
    // 3.A Sixteen in a row: glasses on.
    pic.sun.on = 1;
    pic.sun.t = pic.time;
  } else if (pic.sun.on && ((run3 < 1 && pic.playing) || !pic.playing || r.dead)) {
    // 3.B Missed: glasses off.
    pic.sun.on = 0;
    pic.sun.off = pic.time;
  }
  // 4. Get sad fast and happy slowly.
  go3('sad', pic.playing && (r.dead || bad3 < 1.4 || (r.dmg || 0) > 1) ? 1 : 0, bad3 < 1.4 ? 0.3 : 0.08);
  go3('joy', clamp((run3 - 5) / 6), 0.08);
  // 5. Where the sun is.
  pic.sunX = 1010;
}

// Draws the sun.
function drawSun(r) {
  {
    // 1. Not where a hill or a cloud is in front of it.
    const o = placeAtDepth(pic.sunX, 120, DEPTHS.sun);
    C.save();
    for (const q of pic.things) {
      if (q[4] && abs(placeAtDepth(q[1], q[2], q[0])[0] - o[0]) < 330) {
        drawAtDepth(q[1], q[2], q[0], q[4]);
        C.rect(X0 - 900, Y0 - 900, X1 - X0 + 1800, Y1 - Y0 + 1800);
        C.clip('evenodd');
      }
    }
    drawAtDepth(pic.sunX, 120, DEPTHS.sun, () => {
      // 2. Work from its middle. L3() draws a line or a curve.
      C.save();
      C.translate(pic.sunX, 120);
      const m = pic.sun;
      const ink = '#0b0b0e';
      const yel = mixColours('#ffd84a', '#ffe998', m.sad);
      const L3 = (p, w = 4) => {
        // 2.1 A curve through three points, or a line.
        C.beginPath();
        if (p.length === 3) {
          C.moveTo(...p[0]);
          C.quadraticCurveTo(...p[1], ...p[2]);
        } else {
          p.forEach((q, i) => (i ? C.lineTo(...q) : C.moveTo(...q)));
        }
        // 2.2 Draw it.
        C.lineWidth = w;
        C.strokeStyle = ink;
        C.stroke();
      };
      // 3. Sad and happy, from 0 to 1.
      const sd = m.sad;
      const jo = m.joy * (1 - m.sad);
      // 4. Ten beams.
      for (let i = 0; i < 10; i++) {
        const a = i * 0.628 + pic.dance * (0.1 + 0.5 * pic.trip);
        const z = 1 - 0.13 * m.sad;
        C.beginPath();
        C.moveTo(cos(a) * 62, sin(a) * 62);
        C.lineTo(cos(a) * 84 * z, sin(a) * 84 * z);
        C.lineWidth = 6;
        C.strokeStyle = yel;
        C.stroke();
      }
      // 5. The face.
      C.beginPath();
      C.arc(0, 0, 48, 0, 7);
      C.fillStyle = yel;
      C.fill();
      C.lineWidth = 5;
      C.strokeStyle = ink;
      C.stroke();
      // 6. The eyes; behind the glasses you don't see them.
      if (m.on === 1 && pic.time - m.t > 0.3) {
      } else {
        for (const e of [-1, 1]) {
          if (jo > 0.55) {
            // 6.1.A Laughing: closed, pointing up.
            L3([[e * 15 - 7, -3], [e * 15, -15], [e * 15 + 7, -3]]);
          } else if (r.dead) {
            // 6.1.B The song has stopped: closed, pointing down.
            L3([[e * 15 - 6, -5], [e * 15, -2], [e * 15 + 6, -5]]);
          } else {
            // 6.1.C Normal.
            fillEllipse(e * 15 - 1.5, -6 + 2 * sd, 4, 5.5, ink);
          }
        }
      }
      if (jo > 0.4 || m.on) {
        // 7.A A laughing mouth.
        const w = 18;
        const h = 16;
        C.beginPath();
        C.moveTo(-w, 9);
        C.quadraticCurveTo(0, 9 + h * 2, w, 9);
        C.closePath();
        C.lineWidth = 4;
        C.lineJoin = 'round';
        C.strokeStyle = ink;
        C.stroke();
      } else if (sd > 0.5 && pic.playing && (r.dead || (r.dmg || 0) >= 4 || r.life < 0.15)) {
        // 7.B It goes really bad: an open, unhappy mouth.
        C.beginPath();
        C.moveTo(-17, 25);
        C.quadraticCurveTo(0, -7, 17, 25);
        C.closePath();
        C.lineWidth = 4;
        C.lineJoin = 'round';
        C.strokeStyle = ink;
        C.stroke();
      } else {
        // 7.C A smile that can turn into a frown.
        L3([[-13, mix(10, 20, sd)], [0, mix(21, 8, sd)], [13, mix(10, 20, sd)]]);
      }
      // 8. The sunglasses fall on, or fly off.
      const on = m.on;
      const q = on ? pic.time - m.t : pic.time - m.off;
      if (on || (m.off && q < 0.8)) {
        C.save();
        if (on) {
          // 8.1.A Coming down.
          const u = clamp(q / 0.42);
          const e = 1 - (1 - u) ** 3;
          C.translate(0, -60 * (1 - e));
          C.globalAlpha = clamp(u * 3);
        } else {
          // 8.1.B Going up.
          C.translate(0, -75 * q);
          C.globalAlpha = clamp(1 - q * 3);
        }
        // 8.2 The bar between the glasses.
        C.fillStyle = '#0b0b0e';
        C.strokeStyle = '#0b0b0e';
        C.lineJoin = 'round';
        C.lineWidth = 4;
        C.beginPath();
        C.moveTo(-43, -15);
        C.lineTo(43, -15);
        C.stroke();
        // 8.3 The two glasses.
        for (const e of [-1, 1]) {
          C.beginPath();
          [
            [3, -16], [36, -16], [34, -2], [27, 5], [12, 5], [5, -3],
          ].forEach(([x, y], i) => (i ? C.lineTo(e * x, y) : C.moveTo(e * x, y)));
          C.closePath();
          C.fill();
          C.stroke();
        }
        C.restore();
      }
      C.restore();
    });
    C.restore();
  }
}
