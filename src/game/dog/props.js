/*
  Everything you meet on the road, one drawing each: the treasures, the chest,
  the balloon, the bee and the hornet.
*/

// A bone.
const drawBone = () =>
  penLine(
    [
      [-22, -5], [-28, -13], [-19, -18], [-13, -6], [13, -6], [19, -18], [28, -13], [22, -3], [28, 8],
      [19, 13], [13, 4], [-13, 4], [-19, 13], [-28, 8], [-22, -5],
    ],
    4,
    PEN,
    '#fffaf0',
  );

// A treasure. c says which one.
const drawTreasure = (c) => {
  if (c === 0) {
    // 1.A A bone.
    drawBone();
  } else if (c === 1) {
    // 1.B A diamond.
    penLine(
      [[-20, -8], [-11, -20], [11, -20], [20, -8], [0, 20], [-20, -8]],
      4,
      PEN,
      '#7fd6ff',
    );
    penLine(
      [[-20, -8], [20, -8]],
      3,
    );
    penLine(
      [[-6, -8], [0, 18], [6, -8]],
      2,
    );
  } else if (c === 2) {
    // 1.C A crown.
    penLine(
      [[-22, 14], [-25, -14], [-11, -1], [0, -20], [11, -1], [25, -14], [22, 14], [-22, 14]],
      4,
      PEN,
      '#ffd84a',
    );
    fillEllipse(0, 6, 4, 4, '#ff6b57');
  } else if (c === 3) {
    // 1.D A ball.
    penCircle(0, 0, 20, '#ff9fc4', 4, 1, 12);
    penLine(
      [[-17, -8], [4, -3], [17, 8]],
      3,
    );
    penLine(
      [[-8, -17], [2, 2], [-2, 19]],
      3,
    );
    penLine(
      [[17, 10], [28, 18], [24, 26]],
      3,
    );
  } else {
    // 1.E A coin with a paw on it.
    penCircle(0, 0, 21, '#ffd84a', 4, 1, 12);
    fillEllipse(0, 5, 6, 5, PEN);
    for (const i of [-8, 0, 8]) {
      fillEllipse(i, -5 + abs(i) * 0.3, 2.8, 3.4, PEN);
    }
  }
};

// A treasure chest at the bottom of a hole.
const drawChest = (open, c) => {
  // 1. Closed: it shines.
  if (!open) {
    for (let i = 0; i < 5; i++) {
      const a = -PI / 2 + (i - 2) * 0.5;
      const z = 44 + 7 * sin(pic.time * 6 + i * 2);
      penLine(
        [[cos(a) * z, -8 + sin(a) * z], [cos(a) * (z + 13), -8 + sin(a) * (z + 13)]],
        4,
        '#ffd84a',
      );
    }
  }
  // 2. And the treasure sticks out.
  if (!open) drawAt(0, -20, () => drawTreasure(c || 4), 0.12 * sin(pic.time * 4), 0.85, 0.85);
  // 3. The chest with its lock.
  penLine(
    [[-34, -10], [34, -10], [30, 24], [-30, 24], [-34, -10]],
    5,
    '#8fa6d8',
    '#a8683a',
  );
  penLine(
    [[-34, -2], [34, -2]],
    4,
    '#8fa6d8',
  );
  penLine(
    [[-6, -6], [6, -6], [6, 7], [-6, 7], [-6, -6]],
    3,
    '#8fa6d8',
    '#ffd84a',
  );
};

// A balloon with a face, z big.
const drawBalloon = (c, z, string) => {
  // 1. The string.
  if (string)
    penCurve(
      [
        [0, z * 1.2], [8 + 4 * sin(pic.dance * 3), z * 1.2 + string * 0.35], [-7, z * 1.2 + string * 0.7],
        [3, z * 1.2 + string],
      ],
      3,
      PEN,
      0,
      1,
    );
  // 2. The knot and the balloon.
  penLine(
    [[0, z * 1.13], [-6, z * 1.38], [6, z * 1.38], [0, z * 1.13]],
    4,
    PEN,
    c,
  );
  penCurve(
    [
      [0, z * 1.2], [-z * 0.85, z * 0.55], [-z * 1.02, -z * 0.35], [0, -z * 1.22], [z * 1.02, -z * 0.35],
      [z * 0.85, z * 0.55],
    ],
    5,
    PEN,
    c,
  );
  // 3. A light spot, eyes and a smile.
  fillEllipse(-z * 0.36, -z * 0.42, z * 0.15, z * 0.23, '#ffffffd0', 0.5);
  fillEllipse(-z * 0.2, z * 0.02, 2.8, 3.8, PEN);
  fillEllipse(z * 0.24, z * 0.02, 2.8, 3.8, PEN);
  penCurve(
    [[-z * 0.1, z * 0.2], [z * 0.02, z * 0.32], [z * 0.14, z * 0.2]],
    2.6,
    PEN,
    0,
    1,
  );
};

// A bee, f big. `away` means that it is flying off.
const drawBee = (f, away) =>
  drawAt(
    0,
    0,
    () => {
      // 1. Dots behind it.
      for (let i = 1; i < 4; i++) {
        fillEllipse((away ? -1 : 1) * (18 + i * 17), -i * 7 + sin(pic.dance * 7 + i) * 5, 3, 3, '#27408b66');
      }
      // 2. Wings.
      const wg = sin(pic.time * 50) * 0.35;
      drawAt(-4, -18, () => penCircle(-7, -14, 14, '#dff1ff', 3, 1.5, 8), -0.3 + wg);
      drawAt(6, -18, () => penCircle(5, -13, 12, '#dff1ff', 3, 1.5, 8), 0.25 - wg);
      // 3. Body, stripes and sting.
      penCircle(0, 0, 25, '#ffd84a', 5, 0.78, 12);
      penLine(
        [[-7, -16], [-7, 16]],
        6,
      );
      penLine(
        [[6, -16], [6, 16]],
        6,
      );
      penLine(
        [[24, 0], [36, 2]],
        4,
      );
      // 4. An eye and an angry mouth.
      fillEllipse(-15, -4, 3.5, 4.5, PEN);
      penLine(
        [[-19, 6], [-12, 9]],
        3,
      );
    },
    0,
    f,
    f,
  );

// The hornet: longer and angrier than the bee.
const drawHornet = (away) =>
  drawAt(4, 0, () => {
    // 1. Dots behind it.
    for (let i = 1; i < 4; i++) {
      fillEllipse((away ? -1 : 1) * (62 + i * 15), -i * 5 + sin(pic.dance * 7 + i) * 4, 3, 3, '#27408b66');
    }
    // 2. Wings.
    const wg = sin(pic.time * 58) * 0.32;
    drawAt(
      4,
      -11,
      () =>
        penLine(
          [[0, 0], [10, -34], [30, -43], [37, -33], [20, -10], [0, 0]],
          3,
          PEN,
          '#e6dcff',
        ),
      -0.15 + wg,
    );
    drawAt(
      -2,
      -11,
      () =>
        penLine(
          [[0, 0], [2, -31], [18, -42], [26, -33], [13, -9], [0, 0]],
          3,
          PEN,
          '#f3eeff',
        ),
      0.1 - wg,
    );
    // 3. The tail with stripes and a sting.
    penLine(
      [[7, -9], [24, -15], [42, -11], [58, 1], [43, 11], [24, 13], [7, 8], [7, -9]],
      5,
      PEN,
      '#ff7a3c',
    );
    penLine(
      [[21, -14], [19, 12]],
      6,
    );
    penLine(
      [[35, -13], [33, 12]],
      6,
    );
    penLine(
      [[58, 1], [74, 5]],
      4,
    );
    // 4. The chest and the head.
    penCircle(0, -1, 12, '#8a63d2', 4, 1, 9);
    penCircle(-20, -1, 14, '#ffb52e', 5, 1, 10);
    // 5. An eye, an angry eyebrow and a mouth.
    fillEllipse(-24, -2, 3.6, 4.4, PEN);
    penLine(
      [[-33, -12], [-19, -7]],
      4,
    );
    penLine(
      [[-31, 7], [-22, 8]],
      3,
    );
    // 6. Feelers and legs.
    penLine(
      [[-26, -14], [-37, -25]],
      3,
    );
    penLine(
      [[-18, -15], [-22, -28]],
      3,
    );
    penLine(
      [[-6, 10], [-10, 20], [-4, 25]],
      3,
    );
    penLine(
      [[4, 11], [3, 21], [10, 25]],
      3,
    );
  });
