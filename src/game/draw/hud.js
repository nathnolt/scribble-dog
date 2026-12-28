/*
  What is written over the picture while you play: the score, the bar, the
  combo, the count-in and the words. Everything stands below the ground, so
  that it never covers the dog.
*/

// Draws the dance pad. lit(d) says if an arrow is pressed.
function drawPad(x, y, s, lit) {
  // 1. The mat.
  fillRoundRect(x - s * 1.62, y - s * 1.62, s * 3.24, s * 3.24, s * 0.22, '#ff8a1f');
  fillRoundRect(x - s * 1.54, y - s * 1.54, s * 3.08, s * 3.08, s * 0.18, '#171114');
  // 2. The four arrows.
  [[L, -1, 0], [D, 0, 1], [U, 0, -1], [R, 1, 0]].forEach(([d, i, j]) => {
    const v = lit(d);
    fillRoundRect(
      x + i * s - s * 0.46,
      y + j * s - s * 0.46,
      s * 0.92,
      s * 0.92,
      s * 0.12,
      v > 0 ? arrowColour(d) : '#3a2d33',
    );
    drawArrow(x + i * s, y + j * s, s * 0.3, d, v > 0 ? '#fff' : arrowColour(d));
  });
}

// The handwriting.
const FONT = '"Gochi Hand","Comic Sans MS",cursive';

// Writes text that waves up and down on the music.
function wavy(s, x, y, z, b, f, edge) {
  // 1. The letters, and where to begin.
  C.font = '400 ' + z + 'px ' + FONT;
  C.textAlign = 'left';
  C.textBaseline = 'middle';
  const w = C.measureText(s).width;
  let q = x - w / 2;
  // 2. Write them one by one.
  [...s].forEach((c, i) => {
    // 2.1 Where does this one stand?
    const cw = C.measureText(c).width;
    const yy = y + sin(b * PI * 2 + i * 0.7) * z * 0.13;
    // 2.2 An edge, then the letter itself.
    C.lineWidth = z * 0.24;
    C.lineJoin = 'round';
    C.strokeStyle = edge;
    C.strokeText(c, q, yy);
    C.fillStyle = f(i);
    C.fillText(c, q, yy);
    // 2.3 On to the next one.
    q += cw;
  });
}

// The bar, the combo and the big words.
function hudLife(r, b) {
  // 1. Not before the song starts.
  if (b < r.main - 4 || r.les) return;
  // 2. There is a text at that place.
  const cap = b < r.main - 0.5 && r.cap;
  // 3. The bar.
  if (opt.fail !== 2 && !cap) {
    // 3.1 Its size. It blinks when it is almost empty.
    const w = 400;
    const x = 640 - w / 2;
    const y = hy() - 56;
    const v = r.life;
    const lo = v < 0.25;
    const p = lo ? 0.5 + 0.5 * sin(now() * 9) : 1;
    // 3.2 The background.
    fillRoundRect(x - 6, y - 6, w + 12, 34, 17, '#27408b');
    fillRoundRect(x, y, w, 22, 11, '#ffffff30');
    // 3.3 The filled part.
    if (v > 0.01) {
      C.save();
      C.beginPath();
      C.roundRect(x, y, max(22, w * v), 22, 11);
      C.clip();
      if (v >= 0.995) {
        // 3.3.1.A Completely full: a rainbow.
        for (let i = 0; i < 20; i++) {
          C.fillStyle = rainbow(i * 18 + now() * 160, 90, 62);
          C.fillRect(x + i * 20, y, 21, 22);
        }
      } else {
        // 3.3.1.B Otherwise green, orange or red.
        C.globalAlpha = lo ? 0.45 + 0.55 * p : 1;
        C.fillStyle = lo ? '#ff3d5e' : v < 0.5 ? '#ffb52e' : '#5fd068';
        C.fillRect(x, y, w, 22);
        C.globalAlpha = 1;
      }
      C.restore();
    }
    // 3.4 Empty: tell how to come back.
    if (v <= 0 && opt.fail === 1 && !r.dead)
      drawText(
        max(1, 5 - r.streak) + ' in a row to come back',
        640,
        y + 12,
        18,
        '#fff',
        'center',
        'Outfit,sans-serif',
        800,
      );
    // 3.5 Or that it is too late.
    if (r.broke && !r.dead)
      drawText('Failed. Play on!', 640, y + 12, 18, '#fff', 'center', 'Outfit,sans-serif', 800);
  }
  // 4. The combo, from 5 on. It jumps a little with every hit.
  if (r.streak >= 5) {
    const u = clamp(1 - (now() - (r.last2 || 0)) / 0.14);
    const x = X1 - 110;
    const y = hy() - 74;
    wavy(
      String(r.streak),
      x,
      y,
      54 + 16 * u + min(14, r.streak * 0.12),
      r.streak >= 25 ? b : 0,
      (i) => (r.streak >= 25 ? rainbow(b * 60 + i * 50, 95, 62) : '#fff'),
      '#27408b',
    );
    C.font = '800 22px Outfit,sans-serif';
    C.textAlign = 'center';
    C.lineWidth = 7;
    C.lineJoin = 'round';
    C.strokeStyle = '#fdfdf9';
    C.strokeText('combo', x, y + 50);
    drawText('combo', x, y + 50, 22, '#27408b', 'center', 'Outfit,sans-serif', 800);
  }
  // 5. A word for a long combo.
  const m = r.mile;
  if (m) {
    const u = (now() - m.t) / 1.7;
    if (u < 1) {
      C.globalAlpha = clamp((1 - u) * 4);
      const z = 24 + 30 * ease(u * 5);
      wavy(m.w + '!', 985, hy() - 52 - 8 * u, z, b, (i) => rainbow(i * 32 + now() * 240, 95, 64), '#27408b');
      C.globalAlpha = 1;
    }
  }
  const h = clamp(1 - (now() - (r.hurtT || -9)) / 0.35);
  // 6. The song stopped: say so.
  if (r.dead) {
    // 6.1 Make the picture darker and let the word come up.
    const u = clamp((now() - r.dead) / 0.8);
    C.fillStyle = `rgba(39,64,139,${0.12 * u})`;
    C.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
    C.globalAlpha = u;
    // 6.2 The word.
    const z = 70 + 90 * ease(u);
    C.font = '400 ' + z + 'px ' + FONT;
    C.textAlign = 'center';
    C.textBaseline = 'middle';
    C.lineWidth = 20;
    C.lineJoin = 'round';
    C.strokeStyle = '#1b1418';
    C.strokeText('FAILED', 640, 250);
    C.fillStyle = '#ff5b77';
    C.fillText('FAILED', 640, 250);
    // 6.3 And a friendly line below it.
    drawText('The dog needs a nap', 640, 336, 38, '#27408b', 'center', FONT);
    drawText(
      r.deadB >= r.end
        ? opt.fail === 1
          ? 'The life bar was empty at the end'
          : 'The life bar ran out on the way'
        : 'You made it through ' + Math.round(100 * clamp((r.deadB - r.main) / (r.end - r.main))) + '%',
      640,
      380,
      26,
      '#27408b',
      'center',
      'Outfit,sans-serif',
      600,
    );
    C.globalAlpha = 1;
  }
}

// Was this arrow pressed just now?
const litNow = (d) => (now() - flash[d] < 0.16 ? 1 : 0);

// How far down the bottom of the picture is; the camera sets this.
let zoom = 640;

// Should the bar with arrows be on screen?
const helping = (r) => r.help && !r.demo && mode === 'play';

// Is there room for that bar? During a whole lesson, so that the picture doesn't jump up and down.
const barOn = (r) => helping(r) || (r.les && !r.demo && mode === 'play');

// Where the texts stand.
const hy = () => min(Y1, zoom);

// Draws all of it.
function hud(r, b) {
  // 1. Fade the bar with arrows in and out.
  const live = mode === 'play';
  const t = now();
  const dt = min(0.05, t - (r.barT || t));
  r.barT = t;
  r.barA = clamp((r.barA ?? +helping(r)) + (helping(r) ? dt : -dt) / 0.45);
  // 2. The bar with the arrows that are coming (in lessons, or always when the player wants that).
  if (live && !r.demo && r.barA > 0.003) {
    // 2.1 The pad on the left lights up where you step.
    C.save();
    C.globalAlpha = smoothStep(r.barA);
    drawPad(150, 640, 38, litNow);
    {
      // 2.1.1 A dark strip.
      fillRoundRect(260, 598, 980, 96, 20, '#1b1418ee');
      const x0 = 340;
      const sp = 145;
      // 2.1.2 Nothing may stick out of it.
      C.save();
      C.beginPath();
      C.roundRect(260, 598, 980, 96, 20);
      C.clip();
      // 2.1.3 The lines of the beats slide by.
      for (let i = Math.ceil(b - 0.5); i < b + 7; i++) {
        C.fillStyle = i % 4 ? '#4a3a42' : '#8b7a83';
        C.fillRect(x0 + (i - b) * sp - 1.5, 612, 3, 18);
      }
      // 2.1.4 A ring where the arrows have to be hit. It pulses on the beat.
      C.lineWidth = 5;
      C.strokeStyle = '#fff';
      C.beginPath();
      C.arc(x0, 638, 32 * (1 + 0.12 * (1 - (((b % 1) + 1) % 1))), 0, 7);
      C.stroke();
      // 2.1.5 The arrows themselves.
      if (r.help) {
        for (const n of r.notes) {
          // 2.1.5.1 Only the ones nearby.
          if (n.hit || n.b < b - 0.6 || n.b > b + 7) continue;
          // 2.1.5.2 Draw it, with a word below when it needs one.
          const x = x0 + (n.b - b) * sp;
          drawStepIcon(x, 638, n, 24);
          if (n.lab) drawText(n.lab, x, 680, 18, '#fff', 'center', 'Outfit,sans-serif', 600);
        }
      }
      C.restore();
    }
    C.restore();
  }
  // 3. The rest is only for when somebody plays.
  if (!live) return;
  // 4. A thin line at the top: how far we are in the song.
  C.fillStyle = '#0004';
  C.fillRect(X0, Y0, X1 - X0, 8);
  C.fillStyle = '#fff';
  C.fillRect(X0, Y0, (X1 - X0) * clamp((b - r.main) / (r.end - r.main)), 8);
  // 5. The score and the name of the song.
  const pr = b < r.main - 4;
  fillRoundRect(X0 + 24, hy() - 94, 250, 76, 16, '#27408b');
  drawText(
    pr
      ? 'Get ready'
      : String(Math.round(scoreShare(r) * 1e6))
          .padStart(7, '0')
          .replace(/(\d)(\d{3})(\d{3})$/, '$1 $2 $3'),
    X0 + 44,
    hy() - 68,
    28,
    '#fff',
    'left',
  );
  drawText(
    pr
      ? 'Enter to skip'
      : (r.song ? r.song.name.slice(0, 24) : (r.cs ? r.car + 1 + '. ' : '') + r.g.lv[r.lv][0]) +
          (r.rate !== 1 ? ', ' + Math.round(r.rate * 100) + '%' : ''),
    X0 + 44,
    hy() - 36,
    19,
    '#d3c6cc',
    'left',
    'Outfit,sans-serif',
  );
  // 6. The text of a lesson, in a box.
  const cap = b < r.main - 0.5 ? r.cap : '';
  if (cap) {
    // 6.1 How wide must the box be?
    C.font = '600 27px Outfit,sans-serif';
    const w = max(C.measureText(cap).width, 200) + 52;
    const h = r.sub ? 88 : 60;
    // 6.2 Its edge, the box, and the text.
    if (r.g.ink) fillRoundRect(651 - w / 2, hy() - 22 - h, w + 8, h + 8, 19, r.g.ink);
    fillRoundRect(655 - w / 2, hy() - 18 - h, w, h, 16, '#fff');
    drawText(cap, 655, hy() + 14 - h, 27, INK, 'center', 'Outfit,sans-serif', 600);
    if (r.sub)
      drawText(
        r.sub,
        655,
        hy() + 48 - h,
        20,
        r.ph ? '#c2183b' : '#5b4852',
        'center',
        'Outfit,sans-serif',
        600,
      );
  }
  // 7. The count-in: 3, 2, 1, Go!
  const k = r.main - b;
  if (k > 0 && k <= 3) {
    drawText(String(Math.ceil(k)), 640, 240, 120, r.g.ink || '#fff');
  } else if (k <= 0 && k > -1) {
    drawText('Go!', 640, 240, 120, r.g.ink || '#fff');
  }
  // 8. The bar and the combo.
  hudLife(r, b);
  // 9. The word for the last step (Perfect, Great, ...).
  const p = r.dead ? null : r.pop[r.pop.length - 1];
  if (p) {
    // 9.1 It moves up and fades out.
    const u = clamp((b - p.b) / 1.1);
    const [x, y] = r.g.at || [640, 200];
    if (u < 1) {
      C.globalAlpha = 1 - u ** 4;
      // 9.1.1 Write it with an edge.
      const z = 44 + 16 * (1 - ease(u * 5));
      C.font = '400 ' + z + 'px ' + FONT;
      C.textAlign = 'center';
      C.textBaseline = 'middle';
      C.lineWidth = 12;
      C.lineJoin = 'round';
      C.strokeStyle = INK;
      C.strokeText(p.t, x, y - 24 * ease(u * 2));
      drawText(
        p.t,
        x,
        y - 24 * ease(u * 2),
        z,
        p.q === 2 ? '#ffe14d' : p.q === 1 ? '#a9ec9b' : p.q ? '#fff' : '#ff9db0',
      );
      C.globalAlpha = 1;
    }
  }
}
