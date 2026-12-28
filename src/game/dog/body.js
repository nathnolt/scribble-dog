/*
  Draws the dog himself.
*/

// Draws the dog in pose o. With `tint` it is a shadow in one colour.
const drawPose = (o, tint, al = 1, shift = 0) => {
  // 1. Go to his place.
  C.save();
  C.translate(DOG_X + shift, GROUND_Y - 3 + o.g);
  // 2. K() is the pen, but it gets thinner when he is hurt.
  const K = (p, w = 5, c = PEN, cl) => {
    C.beginPath();
    // 2.1 The line, with some wobble.
    p.forEach(([i, j], q) => {
      const u = i + jitter(q + i, 1.4);
      const v = j + jitter(q + j * 3, 1.4);
      if (q) {
        C.lineTo(u, v);
      } else {
        C.moveTo(u, v);
      }
    });
    // 2.2 The colour.
    if (cl) {
      C.closePath();
      C.globalAlpha = al * (tint ? 1 : pic.fillStrength);
      C.fillStyle = tint || cl;
      C.fill();
    }
    C.globalAlpha = al;
    // 2.3 The line itself.
    C.lineWidth = w * pic.lineWidth;
    C.strokeStyle = tint || (c === PEN ? pic.penColour : mixColours(c, PAPER, pic.hurt * 0.6));
    C.stroke();
  };
  // 3. E() is a filled spot.
  const E = (x, y, a, z) => {
    C.globalAlpha = al;
    fillEllipse(x, y, a, z, tint || pic.penColour);
  };
  // 4. A hurt dog is drawn with a broken line.
  if (!tint && (pic.hurt > 0.5 || pic.lying))
    C.setLineDash([15, 2 + 13 * max(pic.hurt - 0.45, pic.lying * 0.5)]);
  // 5. His shadow on the ground.
  if (!tint && !pic.lying) fillEllipse(o.x, 3, 70 * (1 + o.y / 330), 7, '#27408b1c');
  // 6. How do the legs and the tail move?
  const air = o.y < -7 || (o.y > 8 && !pic.lying);
  const w = pic.lying ? 0 : air ? 24 : pic.digging ? sin(pic.time * 42) * 24 : sin(pic.walkPhase) * 18;
  const bo = pic.lying ? 0 : bounce(pic.dance) * 5;
  const wag = sin(pic.time * (8 + 9 * (pic.r.heat || 0))) * (12 + 8 * (pic.r.heat || 0)) * (1 - pic.hurt);
  // 7. The body.
  drawAt(
    o.x,
    o.y,
    () => {
      // 7.1 The tail.
      K(
        [[-64, -84 + bo], [-86, -104 + 34 * pic.hurt], [-92 + 6 * pic.hurt, -130 + wag + 66 * pic.hurt]],
        9,
      );
      if (pic.lying > 0.5) {
        // 7.2.A Lying down.
        K(
          [[-46, -44], [-72, -32]],
          11,
          '#5a6fae',
        );
        K(
          [[46, -44], [74, -30]],
          11,
        );
      } else {
        // 7.2.B The two legs at the back.
        K(
          [[-46, -44], [-46 - w, -3]],
          11,
          '#5a6fae',
        );
        K(
          [[34, -44], [34 + w, -3]],
          11,
          '#5a6fae',
        );
      }
      // 7.3 The body.
      K(
        [
          [-66, -50], [-64, -90 + bo], [-20, -98 + bo], [44, -94 + bo], [58, -62], [46, -44], [-54, -42],
          [-66, -50],
        ],
        5,
        PEN,
        '#e9a35c',
      );
      // 7.4 The two legs in front.
      if (pic.lying > 0.5) {
        K(
          [[-32, -44], [-58, -30]],
          11,
        );
      } else {
        K(
          [[-32, -44], [-32 + w, -2]],
          11,
        );
        K(
          [[46, -44], [46 - w, -2]],
          11,
        );
      }
      // 7.5 The scarf.
      K(
        [[24, -96 + bo], [52, -90 + bo], [46, -78 + bo], [20, -84 + bo], [24, -96 + bo]],
        4,
        PEN,
        '#ff6b57',
      );
      K(
        [[24, -90 + bo], [4 - w * 0.4, -76 + bo], [-4 - w * 0.4, -92 + bo]],
        9,
        '#ff6b57',
      );
    },
    o.r + o.cr * 0.2,
    pic.stretchX,
    pic.stretchY,
  );
  // 8. The head.
  const head = () => {
    // 8.1 The shape, the nose and the ear.
    K(
      [
        [-34, 14], [-40, -26], [-16, -52], [20, -52], [38, -30], [70, -22], [74, -2], [48, 14], [10, 24],
        [-34, 14],
      ],
      5,
      PEN,
      '#e9a35c',
    );
    E(70, -18, 9 * mix(1, 0.8, pic.hurt), 8 * mix(1, 0.8, pic.hurt));
    drawAt(
      -18,
      -46,
      () =>
        K(
          [[0, 0], [-28, 12], [-32, 52], [-12, 54], [0, 0]],
          5,
          PEN,
          '#a8683a',
        ),
      clamp(o.e, -0.4, 1.8) * 0.8,
    );
    C.setLineDash([]);
    // 8.2 The eyes.
    const sad = max(pic.hurt, pic.mistake * 0.7);
    if (pic.lying || pic.blinking) {
      // 8.3.A Closed.
      K(
        [[6, -25], [13, -22], [20, -25]],
        4,
      );
    } else if (pic.mistake > 0.35) {
      // 8.3.B Squeezed: that hurt.
      K(
        [[6, -33], [19, -26], [6, -20]],
        4,
      );
    } else if (pic.happy) {
      // 8.3.C Happy.
      K(
        [[6, -22], [13, -31], [20, -22]],
        4.5,
      );
    } else {
      // 8.3.D Normal, with a sad eyebrow when it goes badly.
      E(13, -26, 5, 7 - 2 * sad);
      if (sad > 0.2) {
        K(
          [[5, -31 + 4 * sad], [21, -34]],
          3.5,
        );
        K(
          [[2, -37], [18, -43 - 3 * sad]],
          3,
        );
      }
    }
    // 8.4 The mouth: open when he barks or digs, else a line.
    if ((pic.digging && !pic.lying) || pic.popping || pic.barking || pic.diving || pic.s.sing > pic.time) {
      K(
        [[44, 2], [66, -2], [60, 14], [44, 2]],
        4,
        PEN,
        '#ff6b57',
      );
    } else {
      K(
        sad > 0.25
          ? [[42, 8], [50, 2], [58, 8]]
          : [[42, 4], [56, 2]],
        4,
      );
    }
  };
  // 9. The second head, when he does two things at once.
  if (o.two > 0.03) {
    const z = clamp(o.two);
    let w = mix(1, -1, z);
    if (abs(w) < 0.16) w = w < 0 ? -0.16 : 0.16;
    drawAt(
      mix(o.hx, -42, z),
      mix(o.hy, -128 + 4 * sin(pic.time * 34), z) - 34 * sin(PI * z),
      head,
      0.06 * sin(pic.time * 34) * z,
      w,
      1,
    );
  }
  {
    // 9.1 His head, that can turn around.
    let w = cos(PI * clamp(o.tw));
    if (abs(w) < 0.16) w = w < 0 ? -0.16 : 0.16;
    drawAt(o.hx, o.hy, head, o.hr * (w < 0 ? -1 : 1), w, 1);
  }
  C.setLineDash([]);
  C.restore();
};

// Draws the dog with his shadows, his bark and his snoring.
function drawDogBody(r) {
  // 1. When it is wild, coloured shadows follow him.
  if (pic.trip > 0.12 && !opt.calm) {
    for (let i = min(5, Math.floor(pic.trip * 6.5)); i > 0; i--) {
      const q = pic.body.h[pic.body.h.length - 1 - i * 6];
      if (q) drawPose(q, rainbow(pic.colour * 3 + i * 55, 95, 62), 0.34 - 0.045 * i, -i * 34);
    }
  }
  // 2. The dog.
  drawPose(pic.pose);
  // 3. Where is his mouth?
  pic.headX = DOG_X + pic.body.hx;
  pic.headY = GROUND_Y - 3 + pic.bodyGround + pic.body.hy;
  pic.mouthX = pic.headX + (pic.looksBack ? -62 : 62 * cos(pic.body.hr) - 4 * sin(pic.body.hr));
  pic.mouthY = pic.headY + 62 * sin(pic.body.hr) * (pic.looksBack ? 0 : 1) + 4;
  // 4. Barking: three lines.
  if (
    pic.barking &&
    pic.moving &&
    (!pic.twoHeads || pic.popping || pic.moveDone * pic.move.du * r.spb > 0.2)
  ) {
    for (let i = 0; i < 3; i++) {
      const HX = pic.twoHeads ? DOG_X - 42 + pic.body.x : DOG_X + pic.body.hx;
      const HY = pic.twoHeads
        ? GROUND_Y - 131 + pic.bodyGround + pic.body.y
        : GROUND_Y - 3 + pic.bodyGround + pic.body.hy;
      const d = pic.looksBack || pic.twoHeads ? -1 : 1;
      const q = i * 17 + pic.moveDone * 16;
      C.globalAlpha = 1 - pic.moveDone * 0.7;
      penCurve(
        [
          [HX + d * (78 + q), HY - 22 - i * 7], [HX + d * (90 + q), HY + 4],
          [HX + d * (78 + q), HY + 30 + i * 7],
        ],
        5,
        '#ff6b57',
        0,
        1,
      );
    }
  }
  C.globalAlpha = 1;
  // 5. Sleeping: z z z.
  if (r.dead) {
    for (let i = 0; i < 3; i++) {
      const z = ((pic.time - r.dead) * 0.45 + i / 3) % 1;
      C.globalAlpha = clamp((1 - z) * 2) * clamp(pic.time - r.dead - 0.6);
      drawText(
        'z',
        pic.headX + 34 + z * 60 + 8 * sin(z * 9),
        pic.headY - 44 - z * 110,
        20 + z * 30,
        PEN,
        'center',
        'Outfit,sans-serif',
        800,
      );
      C.globalAlpha = 1;
    }
  }
}
