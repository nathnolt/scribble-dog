/*
  Hills, clouds, trees and flowers behind the dog. They stand at different
  depths, so that they shift when the camera moves.
*/

// Remembers something to draw at depth D. `shape` is only its outline, for hiding the sun behind it.
const placeThing = (D, x, y, f, shape) => pic.things.push([D, x, y, f, shape]);

// Draws everything behind the ground.
function drawScenery(r, b) {
  // 1. Far things wave with the music.
  pic.wobble = 17 * pic.wave * pic.calm;
  pic.things = [];
  // 2. Everything below the ground is hidden: draw only above the line of the road.
  C.save();
  const dp = min(84, 95 * pic.wave) * (view.on ? clamp(1 + turn.sd * 14) : 1);
  {
    // 2.1 The shape of the sky, with the road as its lower edge.
    C.beginPath();
    C.moveTo(X1 + 900, Y0 - 900);
    C.lineTo(X0 - 900, Y0 - 900);
    const e = extraWidth(0);
    for (let x = X0 - e - 200, q = 0; x <= X1 + e + 200; x += 40) {
      const p = placeAtDepth(x, GROUND_Y + groundWave(x), 0);
      if (!q++) C.lineTo(X0 - 900, p[1]);
      C.lineTo(...p);
    }
    C.lineTo(X1 + 900, Y1);
    C.closePath();
    C.clip();
    // 2.2 When we look from above, you see the paper behind the road.
    if (view.on && turn.sd < -0.004) {
      // 2.2.1 F() gives the left and the right end of a line at some depth.
      const F = (D) => {
        const e = extraWidth(D) + 300;
        return [placeAtDepth(X0 - e, GROUND_Y, D), placeAtDepth(X1 + e, GROUND_Y, D)];
      };
      const n = F(0);
      const f = F(-1800);
      // 2.2.2 The paper.
      C.beginPath();
      for (const p of [n[0], n[1], f[1], f[0]]) {
        C.lineTo(...p);
      }
      C.closePath();
      C.fillStyle = pic.trip > 0.03 ? rainbow(pic.colour, 95, 99 - 13 * pic.trip) : PAPER;
      C.fill();
      // 2.2.3 With its lines.
      for (let i = 1; i <= 9; i++) {
        const [a, z] = F(-22 * i * i);
        C.beginPath();
        C.moveTo(...a);
        C.lineTo(...z);
        C.lineWidth = 2 + 2 * pic.trip;
        C.strokeStyle =
          pic.trip < 0.02 ? '#bcd7f2' : rainbow(212 + i * 30 * pic.trip + pic.colour * 3, 75, 78);
        C.stroke();
      }
    }
  }
  // 3. The hills.
  repeatAtDepth(-1700, pic.dance * 22, 420, (x, q, n) =>
    placeThing(
      -1150 - q * 45,
      x + 150,
      GROUND_Y,
      () =>
        penLine(
          [
            [x - dp * 0.55, GROUND_Y + dp], [x, GROUND_Y], [x + 50, GROUND_Y - 90],
            [x + 90, GROUND_Y - 150 - q * 5 - pic.lift], [x + 130, GROUND_Y - 110],
            [x + 190, GROUND_Y - 190 - q * 4 - pic.lift * 1.6], [x + 245, GROUND_Y - 95],
            [x + 300, GROUND_Y], [x + 300 + dp * 0.58, GROUND_Y + dp],
          ],
          3,
          '#8fa6d8',
          softColour('#cfe9c9', n * 67),
        ),
      () => {
        C.beginPath();
        [
          [x, GROUND_Y], [x + 50, GROUND_Y - 90], [x + 90, GROUND_Y - 150 - q * 5 - pic.lift],
          [x + 130, GROUND_Y - 110], [x + 190, GROUND_Y - 190 - q * 4 - pic.lift * 1.6],
          [x + 245, GROUND_Y - 95], [x + 300, GROUND_Y],
        ].forEach((p, i) => (i ? C.lineTo(...p) : C.moveTo(...p)));
        C.closePath();
      },
    ),
  );
  // 4. The clouds.
  repeatAtDepth(-1370, pic.dance * 50, 560, (x, q, n) => {
    // 4.1 How high, and its shape.
    const y = 110 + q * 7;
    placeThing(
      -650 - ((q * 5) % 13) * 60,
      x + 70,
      y,
      () =>
        penCurve(
          [
            [x - 4, y + 4], [x + 10, y - 28], [x + 42, y - 30], [x + 66, y - 54], [x + 100, y - 32],
            [x + 134, y - 26], [x + 148, y + 4], [x + 70, y + 10],
          ],
          4,
          '#8fa6d8',
          softColour('#e6f3ff', n * 90, 86),
        ),
      () =>
        penCurve(
          [
            [x - 4, y + 4], [x + 10, y - 28], [x + 42, y - 30], [x + 66, y - 54], [x + 100, y - 32],
            [x + 134, y - 26], [x + 148, y + 4], [x + 70, y + 10],
          ],
          0,
        ),
    );
  });
  // 5. Trees and flowers.
  repeatAtDepth(-560, pic.dance * 130, 330, (x, q, n) =>
    placeThing(q % 2 ? -240 - q * 24 : -50 - q * 24, x, GROUND_Y, () => {
      // 5.1 They sway.
      const w = sin(pic.dance * PI) * 18 * pic.wave;
      if (q % 2) {
        // 5.2.A A tree.
        penLine(
          [[x, GROUND_Y + dp], [x, GROUND_Y], [x + 2 + w * 0.6, GROUND_Y - 70]],
          6,
          '#8a5a3a',
        );
        penCircle(
          x + 2 + w,
          GROUND_Y - 104 - pic.lift * 0.5,
          40 + q + 8 * pic.pulse * pic.wave,
          pic.trip < 0.12 ? '#8ed081' : rainbow(118 + 26 * sin(pic.dance * 0.4 + n), 55, 66),
          4,
          1,
          10,
        );
      } else {
        // 5.2.B A flower with five petals.
        penLine(
          [[x, GROUND_Y + dp], [x, GROUND_Y], [x + w * 0.5, GROUND_Y - 34]],
          4,
          '#4d9a4a',
        );
        for (let i = 0; i < 5; i++) {
          penCircle(
            x + w * 0.5 + cos(i * 1.257 + pic.dance * pic.trip * 2) * (11 + 8 * pic.trip * pic.pulse),
            GROUND_Y - 42 + sin(i * 1.257 + pic.dance * pic.trip * 2) * (11 + 8 * pic.trip * pic.pulse),
            7 + 3 * pic.trip,
            CRAYONS[q % 5],
            3,
            1,
            6,
          );
        }
        penCircle(x + w * 0.5, GROUND_Y - 42, 5, '#ffd84a', 3, 1, 6);
      }
    }),
  );
  // 6. The camera turns: draw what is far away first.
  if (view.on) pic.things.sort((a, b) => a[0] - b[0]);
  // 7. Draw them all.
  for (const [D, x, y, f] of pic.things) {
    drawAtDepth(x, y, D, f);
  }
  C.restore();
  // 8. A thin layer of white, so that the front stands out.
  pic.wobble = 0;
  C.fillStyle = `rgba(253,253,249,${0.55 - 0.17 * pic.trip})`;
  C.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
}
