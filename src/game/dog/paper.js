/*
  The page of the notebook: white paper, blue lines and a red margin. When you
  play well, rainbows and sunbeams come in.
*/

// One blue line across the page. Without a width it is only added to the path.
const paperLine = (y, A, w, c, D = DEPTHS.paper) => {
  // 1. Longer when it is far away.
  const e = extraWidth(D);
  if (w) C.beginPath();
  // 2. Go from left to right.
  for (let x = X0 - 20 - e, on = 0; x <= X1 + 40 + e; x += 32) {
    const p = placeAtDepth(x, y + wavy_line(x, y, A) + rippleAt(x) * (7 + 30 * pic.wave) * pic.calm, D);
    if (on) {
      C.lineTo(...p);
    } else {
      C.moveTo(...p);
    }
    on = 1;
  }
  // 3. Draw it.
  if (w) {
    C.lineWidth = w;
    C.strokeStyle = c;
    C.stroke();
  }
};

// Draws the page.
function drawPaper() {
  // 1. White, or a light colour from the rainbow.
  C.lineCap = C.lineJoin = 'round';
  C.fillStyle = pic.trip > 0.03 ? rainbow(pic.colour, 95, 99 - 13 * pic.trip) : PAPER;
  C.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  // 2. Very wild: the last picture shines through, a bit bigger. That makes a tunnel.
  if (pic.trip > 0.5 && echo && !opt.calm) {
    C.save();
    C.globalAlpha = (0.62 * (pic.trip - 0.5)) / 0.5;
    const z = 1.03 + 0.025 * pic.pulse;
    C.translate(DOG_X + 260, 330);
    C.rotate(0.014 * sin((pic.dance * PI) / 8));
    C.scale(z, z);
    C.translate(-DOG_X - 260, -330);
    C.drawImage(echo, X0, Y0, X1 - X0, Y1 - Y0);
    C.restore();
  }
  // 3. Rings around the sun.
  if (pic.trip > 0.3 && !opt.calm) {
    drawAtDepth(1010, 120, DEPTHS.sun, () => {
      const al = clamp((pic.trip - 0.3) * 2.6);
      // 3.1 They grow from the middle.
      for (let i = 0; i < 11; i++) {
        const q = (i + pic.dance * 0.5) % 11;
        C.globalAlpha = al * 0.75 * clamp((11 - q) / 3);
        C.beginPath();
        C.arc(1010, 120, 40 + q * 112, 0, 7);
        C.lineWidth = 30 + 14 * pic.pulse;
        C.strokeStyle = rainbow(i * 98 + pic.colour * 2, 95, 74);
        C.stroke();
      }
      C.globalAlpha = 1;
    });
  }
  // 4. Beams from the sun.
  if (pic.trip > 0.65 && !opt.calm)
    drawAtDepth(1010, 120, DEPTHS.sun, () => {
      C.globalAlpha = (pic.trip - 0.65) * 1.5;
      for (let i = 0; i < 14; i++) {
        drawAt(
          1010,
          120,
          () => fillEllipse(210 + 30 * pic.pulse, 0, 120, 26, rainbow(i * 51 + pic.colour * 4, 95, 72)),
          (i * 2 * PI) / 14 + pic.dance * 0.16,
        );
      }
      C.globalAlpha = 1;
    });
  // 5. The camera can turn, so draw a bit more than you see.
  const ey = view.on ? (Y1 - Y0) * 0.3 : 0;
  const hid = view.on ? (X1 - X0) * 0.1 : 0;
  if (pic.trip < 0.02) {
    // 6.A Normal: all blue lines in one go.
    C.beginPath();
    for (let y = Math.floor((Y0 - ey) / 42) * 42 + 8; y < Y1 + 30 + ey; y += 42) {
      paperLine(y, 34 * pic.wave * pic.calm, 0);
    }
    C.lineWidth = 2 + 2 * pic.wave + 3 * pic.trip;
    C.strokeStyle = mixColours('#bcd7f2', '#93bdec', pic.wave * 1.5);
    C.stroke();
  } else {
    // 6.B Wild: each line has its own colour.
    for (let y = Math.floor((Y0 - ey) / 42) * 42 + 8; y < Y1 + 30 + ey; y += 42) {
      paperLine(
        y,
        34 * pic.wave * pic.calm,
        2 + 2 * pic.wave + 3 * pic.trip,
        rainbow(
          mix(212, y * 0.9 + pic.colour * 3, clamp(pic.trip * 3)),
          70 + 25 * pic.trip,
          80 - 10 * pic.trip,
        ),
      );
    }
  }
  // 7. A rainbow in the sky.
  if (pic.trip > 0.08) {
    const al = clamp((pic.trip - 0.08) * 2.5);
    for (let i = 0; i < 7; i++) {
      C.globalAlpha = al * 0.85;
      paperLine(
        150 + i * 23 + 30 * sin((pic.dance * PI) / 8),
        20 + 48 * pic.trip,
        24,
        rainbow(i * 47 + pic.colour * 4, 95, 70),
      );
    }
    C.globalAlpha = 1;
  }
  // 8. The red line of the margin.
  C.beginPath();
  for (let y = Y0 - 20 - ey; y <= Y1 + 40 + ey; y += 30) {
    const p = placeAtDepth(
      X0 - hid + 47 + sin(y * 0.014 + (pic.dance * PI) / 2) * 15 * pic.wave * pic.calm,
      y,
      DEPTHS.page,
    );
    if (y < Y0 - ey) {
      C.moveTo(...p);
    } else {
      C.lineTo(...p);
    }
  }
  C.lineWidth = 3;
  C.strokeStyle = '#f2a3ad';
  C.stroke();
  // 9. The holes for the binder.
  for (let y = Y0 + 70; y < Y1; y += 150) {
    fillEllipse(...placeAtDepth(X0 - hid + 22, y, DEPTHS.page), 10, 10, '#d9dde2');
  }
}
