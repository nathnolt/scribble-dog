/*
  Puts the things on the road: for every step that is in the picture, the right
  thing at the right place.
*/

// Draws what belongs to each step.
function drawThings(r, b) {
  for (const n of r.notes) {
    // 1. Which arrows, and how far away? Skip what you can't see.
    const q = n.pair || [n.dir];
    const dx = walkedPixels(r, n.b) - pic.walked;
    if (dx > X1 - DOG_X + 260 || dx < -DOG_X + X0 - 260) continue;
    // 2. Was it hit already? Where is it, and in how many seconds is it there?
    const done = n.hit > 0;
    const x = DOG_X + 70 + dx;
    const h = (d) => q.includes(d);
    const UP = h(U);
    const DN = h(D);
    const LF = h(L);
    const RT = h(R);
    const sec = (n.b - b) * r.spb;
    const sway = sin(pic.dance * 2 + n.sd);
    const ago = done ? pic.time - (n.ht ||= pic.time) : 0;
    // 3. on3() draws something that stands straight on a sloping road.
    const on3 = (c, f) => {
      // 3.1 Go to the place and turn along with the road.
      C.save();
      C.translate(c, GROUND_Y + groundWave(c));
      C.rotate(slopeAt(c));
      C.translate(-c, -GROUND_Y);
      // 3.2 Draw, and go back.
      f();
      C.restore();
    };
    // 4. Go to its place.
    C.save();
    C.translate(x + 58, GROUND_Y + groundWave(x + 58));
    C.rotate(pic.wave * 0.07 * pic.calm * sin((pic.dance * PI) / 2 + n.sd));
    C.translate(-x - 58, -GROUND_Y);
    // 5. A hole.
    if (UP && (!n.pair || DN)) {
      const c = x + 50;
      C.restore();
      on3(c, () => {
        if (DN) {
          // 5.1.A Up and down at once: with a chest in it.
          drawAt(
            c - 1,
            GROUND_Y + 77,
            () => drawChest(done && ago > 0.42 * clamp(290 / (pic.s.px || 470), 0.4, 0.62), n.c),
            0,
            0.92,
            0.92,
          );
        } else {
          // 5.1.B A normal hole: a few lines on the bottom.
          for (let i = 0; i < 4; i++) {
            penLine(
              [
                [c - 36 + i * 22, GROUND_Y + 22 + (i % 2) * 8],
                [c - 44 + i * 22, GROUND_Y + 52 + (i % 2) * 8],
              ],
              3,
              '#6d80bd',
            );
          }
        }
      });
      C.save();
    }
    // 6. Something in the ground.
    if (DN && !UP && !RT) {
      const c = x + 30;
      const sand = LF;
      C.restore();
      on3(c, () => {
        // 6.1 With a bee in the sand (left and down).
        if (sand && !done)
          drawAt(
            c + 2,
            GROUND_Y - 34 + 3 * sin(pic.time * 17),
            () => drawBee(1),
            0.5 + 0.1 * sin(pic.time * 11),
          );
        // 6.2 Loose sand.
        if (sand && !done) {
          for (const [i, j] of [[-24, -9], [-4, -17], [14, -7], [30, -9]]) {
            fillEllipse(c + i, GROUND_Y + j, 2.4, 2.4, '#b98c3a');
          }
        }
        if (!sand && !done && n.c) {
          // 6.3.A The treasure sticks out.
          drawAt(c + 3, GROUND_Y - 42, () => drawTreasure(n.c), 0.22 + 0.08 * sin(pic.dance * PI));
        } else if (!sand && !done) {
          // 6.3.B Or a bone.
          drawAt(
            c + 4,
            GROUND_Y - 46,
            () => {
              penLine(
                [[-5, 24], [-6, -12]],
                5,
              );
              penLine(
                [
                  [-7, 26], [-7, -10], [-17, -14], [-15, -26], [-3, -25], [0, -20], [4, -26], [16, -25],
                  [16, -13], [7, -9], [7, 26],
                ],
                4,
                PEN,
                '#fffaf0',
              );
            },
            0.35,
          );
        }
      });
      C.save();
      C.translate(x + 58, GROUND_Y + groundWave(x + 58));
      C.translate(-x - 58, -GROUND_Y);
    }
    // 7. A balloon.
    if (RT && !done) {
      if (!n.pair || LF) {
        // 7.1.A An ordinary one, tied to a stick.
        const z = x + 58;
        const y = GROUND_Y - 124 + 6 * sway;
        penCircle(z, y, 36, CRAYONS[n.c], 5, 1.15);
        penLine(
          [[z, y + 42], [z - 6, y + 52], [z + 6, y + 52], [z, y + 42]],
          4,
          PEN,
          CRAYONS[n.c],
        );
        penLine(
          [[z, y + 52], [z + 8, y + 76], [z - 6, y + 96], [z + 3, GROUND_Y - 9], [z, GROUND_Y]],
          3,
        );
        penLine(
          [[z - 7, GROUND_Y - 3], [z, GROUND_Y - 9], [z + 7, GROUND_Y - 3]],
          4,
          '#8a5a3a',
        );
        penLine(
          [[z - 14, y - 14], [z - 8, y - 22]],
          4,
          '#fff',
        );
      } else if (UP) {
        // 7.1.B High up (right and up).
        drawAt(
          x + 58 + 16 * sway,
          GROUND_Y - 285 + 12 * sin(pic.dance * 2 + n.sd),
          () => drawBalloon(CRAYONS[n.c], 35, 0),
          0.1 * sway,
        );
      } else {
        // 7.1.C On the ground (right and down).
        // 7.1.C.1 Its shadow.
        fillEllipse(x + 58, GROUND_Y + 1, 24, 4, '#27408b22');
        drawAt(
          x + 58 + 5 * sway,
          GROUND_Y - 1,
          () => {
            C.translate(0, -41);
            drawBalloon(CRAYONS[n.c], 30, 0);
          },
          0.09 * sway,
        );
      }
    }
    // 8. A bee, or the hornet when you also have to jump.
    if (LF && !DN) {
      let u = 0;
      let z;
      let y;
      let f;
      if (done) {
        // 8.1.A He was barked at: he flies off.
        const ago = max(0, pic.time - n.ht - (RT ? 0.05 : 0));
        z = DOG_X - 105 - ago * 420;
        y = GROUND_Y + (UP ? -292 : -128) - ago * (UP ? 420 : 300);
        f = ago < 1.3 ? max(0.15, 1.05 - ago * 0.7) : 0;
      } else if (RT) {
        // 8.1.B Together with a balloon: he comes from behind it, over the dog.
        u = clamp(1 - (sec - 0.06) / 0.85);
        const e = u * u * (3 - 2 * u);
        z = x + 58 - 233 * e;
        y = mix(GROUND_Y - 190 + 6 * sway, GROUND_Y - 128, e) - 150 * sin(PI * e);
        f = 1;
      } else if (UP) {
        // 8.1.C The hornet dives down from the sky.
        u = clamp(1 - sec / 1.05);
        z = x - 175 * ease(u) + (1 - u) * (u > 0 ? 46 * sin(u * 11) : 0);
        n.sky = heightInSky(z, 56);
        y = mix(n.sky + 4 * sin(pic.time * 2.6 + n.sd), GROUND_Y - 292, u * u);
        f = mix(0.8, 1, u);
      } else {
        // 8.1.D An ordinary bee comes from above.
        u = clamp(1 - sec / 0.6);
        z = x - 175 * ease(u);
        y = mix(150, GROUND_Y - 128, u * u) + sin(pic.dance * 7 + n.sd) * 7;
        f = mix(0.5, 1.05, u);
      }
      // 8.2 The hornet leaves a trail.
      if (UP && !done && u > 0) {
        for (let i = 1; i < 6; i++) {
          const v = u - i * 0.055;
          if (v > 0)
            fillEllipse(
              x - 175 * ease(v) + (1 - v) * 46 * sin(v * 11),
              mix(n.sky, GROUND_Y - 292, v * v) - 14,
              3.4 - i * 0.35,
              3.4 - i * 0.35,
              '#27408b66',
            );
        }
      }
      // 8.3 Draw it.
      if (f)
        drawAt(
          z,
          y,
          () => (UP ? drawHornet(done) : drawBee(1, done)),
          RT && !done ? -0.5 * sin(PI * u) : 0,
          done ? -f : f,
          f,
        );
    }
    // 9. The bee from the sand was dug up.
    if (LF && DN && done && ago < 1.5) {
      const a = DOG_X - 134;
      const h = GROUND_Y - 150;
      let z;
      let y;
      let ro = 0;
      let f = 1;
      if (ago < 0.2) {
        // 9.1.A It is thrown over the dog.
        const e = ago / 0.2;
        z = mix(DOG_X + 104, a, e);
        y = mix(GROUND_Y - 44, h, e) - 150 * sin(PI * e);
        ro = -0.7 * sin(PI * e);
      } else if (ago < 0.29) {
        // 9.1.B It shakes for a moment.
        z = a + 4 * sin(pic.time * 70);
        y = h + 3 * sin(pic.time * 55);
        ro = 0.12 * sin(pic.time * 60);
      } else {
        // 9.1.C And then it flies off.
        const e = ago - 0.29;
        z = a - e * 760;
        y = h - e * 330 + e * e * 120;
        ro = -e * 15;
        f = max(0.15, 1 - e * 0.75);
        for (let i = 1; i < 4; i++) {
          fillEllipse(z + i * 20 * f, y + i * 7 * f, 4 * f, 4 * f, '#27408b55');
        }
      }
      drawAt(z, y, () => drawBee(1), ro, f, f);
    }
    C.restore();
  }
}
