/*
  How the dog moves. First this decides where his body and head should be for
  the move he is doing. Then springs bring him there, so that everything
  bounces a bit.
*/

// Works out how the dog stands in this picture.
function moveDog(r, b) {
  // 1. What we remember about his body.
  pic.body = pic.s.P ||= {
    x: 0,
    y: 0,
    r: 0,
    cr: 0,
    sq: 0,
    sv: 0,
    hx: 48,
    hy: -122,
    hu: 0,
    hv: 0,
    hr: 0,
    e: 0,
    ev: 0,
    air: 0,
    sl: 0,
    t: pic.time,
    h: [],
  };
  pic.dt = min(0.05, pic.time - pic.body.t);
  pic.body.t = pic.time;
  // 2. Which move is it, and how far is it (u goes from 0 to 1)?
  pic.move = pic.s.act;
  pic.moveDone = pic.move ? (b - pic.move.b) / pic.move.du : 9;
  pic.moving = pic.moveDone >= 0 && pic.moveDone < 1;
  const A = (d) => pic.moving && pic.move.sh.includes(d);
  const arc = pic.moving ? 4 * pic.moveDone * (1 - pic.moveDone) : 0;
  const hold = pic.moving ? sin(PI * pic.moveDone) ** 0.5 : 0;
  // 3. Did something just go wrong?
  pic.mistake = clamp(1 - (pic.time - (pic.s.bad ?? -9)) / 0.8);
  pic.lying = r.dead ? clamp((pic.time - r.dead) / 0.9) : 0;
  // 4. Start from just walking: body height (ty), turn (tr0), forward (tx), crouch (cr), and the head
  // (hx, hy, hr).
  let ty = 0;
  let tr0 = 0;
  let tx = 0;
  let cr = 0;
  let hx = 48;
  let hy = -122 + bounce(pic.dance) * 5;
  let hr = 0;
  // 5. What is he doing?
  pic.diving = A(U) && A(D);
  const jump = A(U);
  const duck = A(D) && !jump;
  pic.popping = A(R);
  pic.barking = A(L);
  pic.digging = duck && !pic.popping;
  pic.twoHeads = pic.barking && (pic.popping || duck);
  let dive = 0;
  // 6. Jumping: up and down in an arc.
  if (jump) {
    ty = -(pic.move.pair && !pic.diving ? 172 : pic.diving ? 132 : 122) * arc;
    tr0 = (pic.moveDone - 0.5) * 0.42;
  }
  // 7. Ducking or digging.
  if (duck) {
    cr = hold;
    if (pic.digging) {
      // 7.1.A Digging: his nose goes into the ground, at the end up again.
      hx = 80;
      hy = -44 + 14 * sin(pic.moveDone * 34);
      hr = 0.75;
      if (pic.moveDone > 0.62) {
        hx = 54;
        hy = -150;
        hr = -0.45;
      }
    } else {
      // 7.1.B Ducking.
      hx = 66;
      hy = -52;
      hr = 0.18;
    }
  }
  // 8. Popping a balloon with his nose.
  if (pic.popping) {
    tx = 40 * hold;
    hx += 34;
    hr = -0.12;
    if (jump) {
      hx = 72;
      hy = -156;
      hr = -0.45;
    }
  }
  // 9. Into the hole and out: dive, dig, come back up.
  if (pic.diving) {
    if (pic.moveDone > 0.07 && pic.moveDone < 0.5) {
      dive = pic.moveDone < 0.42 ? 1 : 2;
      hr = 0.95 + 0.18 * sin(pic.time * 40);
      pic.s.dv = pic.time;
    } else if (pic.moveDone >= 0.5) {
      hx = 60;
      hy = -150;
      hr = -0.35;
    }
  }
  if (pic.twoHeads && pic.popping) {
    // 10.A Barking while he does something else: he needs two heads.
    hx = 84;
    hy = -122;
    hr = -0.1;
    tx = 16 * hold;
  } else if (pic.barking && !pic.twoHeads) {
    // 10.B Barking: he looks back.
    hx = -34;
    hy = jump ? -148 : -124;
    hr = jump ? 0.3 : 0;
  }
  // 11. On the title screen he dances, and sings.
  if (pic.s.dance && !pic.moving && !pic.mistake && !pic.lying) {
    const sw = sin(pic.dance * PI);
    const up = (pic.s.howl = mix(pic.s.howl || 0, pic.s.dance > 1 ? 1 : 0, 0.2));
    ty = -20 * abs(sin(pic.dance * PI)) * (1 - up);
    tr0 = 0.05 * sw - 0.42 * up;
    hx += 9 * sw - 26 * up;
    hy += -12 * abs(sw) - 34 * up;
    hr = 0.2 * sw - 0.5 * up;
    tx = 14 * sin((pic.dance * PI) / 2);
  }
  // 12. Falling into a hole that was missed.
  pic.looksBack = pic.barking && !pic.twoHeads;
  const fl = (pic.time - (pic.s.fall ?? -9)) / max(0.3, 225 / (pic.s.px || 470));
  if (fl > 0.1 && fl < 1 && !jump) {
    const z = (fl - 0.1) / 0.9;
    ty = 76 * sin(z * PI);
    tr0 = 0.3 * sin(z * PI * 2);
  }
  // 13. Shaking after a mistake.
  if (pic.mistake && !pic.moving) {
    tr0 += sin(pic.time * 26) * 0.09 * pic.mistake;
    hy += 16 * pic.mistake;
  }
  // 14. Scratches make him hang his head.
  hy += pic.hurt * 24;
  hx += pic.hurt * 4;
  hr += pic.hurt * 0.2;
  // 15. The song has stopped: he lies down.
  if (pic.lying) {
    ty = 27 * pic.lying;
    tr0 = 0;
    hx = mix(48, 72, pic.lying);
    hy = mix(-118, -28, pic.lying);
    hr = 0.12 * pic.lying;
  }
  // 16. Move the body to where it should be. go() makes that equally fast on every screen.
  const go = (k) => 1 - Math.exp(-pic.dt * k);
  const was = pic.body.y;
  pic.body.y += (ty - pic.body.y) * go(pic.lying ? 6 : 48);
  pic.body.r += (tr0 - pic.body.r) * go(26);
  pic.body.x += (tx - pic.body.x) * go(26);
  pic.body.cr += (cr - pic.body.cr) * go(24);
  // 17. He leaves the ground: stretch.
  if (was > -6 && pic.body.y <= -6) pic.body.sv -= 4.6;
  // 18. He lands: squash, and some dust.
  if (was < -7 && pic.body.y >= -7 && !(pic.diving && pic.moveDone < 0.6)) {
    pic.body.sv += 6.5;
    for (let i = 0; i < 5; i++) {
      pic.s.fx.push({ t: pic.time, k: 'dust', i });
    }
  }
  // 19. loc() turns a place on the body into a place in the picture.
  pic.bodyGround = groundWave(DOG_X);
  const cs = cos(pic.body.r);
  const sn = sin(pic.body.r);
  pic.stretchX = 1 + pic.body.sq * 0.6;
  pic.stretchY = 1 - pic.body.sq;
  const loc = (x, y) => {
    const i = x * pic.stretchX;
    const j = y * pic.stretchY;
    return [pic.body.x + i * cs - j * sn, pic.body.y + i * sn + j * cs];
  };
  {
    // 19.1 The head hangs on a spring.
    const [wx, wy] = loc(hx, hy);
    const w = pic.digging ? 30 : pic.popping || pic.barking ? 25 : 16.5;
    const z = pic.digging ? 0.6 : 0.36;
    const st = 4;
    const tgt = dive
      ? [
          120 - pic.moveDone * pic.move.du * r.spb * (pic.s.px || 470) - 58,
          dive === 1 ? 34 + 9 * sin(pic.time * 46) : -6,
        ]
      : 0;
    // 19.2 In a hole it goes straight to its target.
    if (tgt) {
      const g = 1 - Math.exp(-pic.dt * (dive === 1 ? 26 : 14));
      pic.body.hx += (tgt[0] - pic.body.hx) * g;
      pic.body.hy += (tgt[1] - pic.body.hy) * g;
      pic.body.hu = 0;
      pic.body.hv = -480;
    }
    // 19.3 Otherwise let the spring work, in four small steps. The ears and the body have springs too.
    for (let i = 0; i < (tgt ? 0 : st); i++) {
      const d = pic.dt / st;
      pic.body.hu += ((wx - pic.body.hx) * w * w - 2 * z * w * pic.body.hu) * d;
      pic.body.hv += ((wy - pic.body.hy) * w * w - 2 * z * w * pic.body.hv) * d;
      pic.body.hx += pic.body.hu * d;
      pic.body.hy += pic.body.hv * d;
      pic.body.sv += (-pic.body.sq * 560 - pic.body.sv * 13) * d;
      pic.body.sq += pic.body.sv * d;
      pic.body.ev += ((clamp(pic.body.hv / 330, -0.45, 1.9) - pic.body.e) * 330 - pic.body.ev * 13) * d;
      pic.body.e += pic.body.ev * d;
    }
    // 19.4 His neck is not made of rubber: not too far away.
    const ex = pic.body.hx - wx;
    const ey = pic.body.hy - wy;
    const q = Math.hypot(ex, ey);
    const far = mix(120, 92, clamp((pic.time - (pic.s.dv || -9) - 0.3) * 4));
    if (!tgt && q > far && (ey < 0 || pic.time - (pic.s.dv || -9) > 0.45)) {
      pic.body.hx = wx + (ex / q) * far;
      pic.body.hy = wy + (ey / q) * far;
    }
    // 19.5 Not too flat, and turn the head.
    pic.body.sq = clamp(pic.body.sq, -0.3, 0.34);
    pic.body.hr += (hr + (dive ? 0 : pic.body.r * 0.5) - pic.body.hr) * go(20);
    // 19.6 The second head comes and goes, and so does looking back.
    pic.body.two =
      (pic.body.two || 0) +
      ((pic.twoHeads && pic.moveDone < 0.86 ? 1 : 0) - (pic.body.two || 0)) * go(pic.twoHeads ? 38 : 20);
    pic.body.tw = (pic.body.tw || 0) + ((pic.looksBack ? 1 : 0) - (pic.body.tw || 0)) * go(22);
  }
  // 20. Keep the last 40 poses, for the coloured shadows.
  pic.pose = {
    x: pic.body.x,
    y: pic.body.y,
    r: pic.body.r,
    cr: pic.body.cr,
    hx: pic.body.hx,
    hy: pic.body.hy,
    hr: pic.body.hr,
    e: pic.body.e,
    g: pic.bodyGround,
    flip: pic.looksBack,
    tw: pic.body.tw,
    two: pic.body.two,
  };
  pic.body.h.push(pic.pose);
  if (pic.body.h.length > 40) pic.body.h.shift();
  // 21. How the lines look: thinner and lighter when he is hurt.
  const cb = clamp(((pic.s.h ?? 3) - 2) / 5);
  pic.walkPhase = pic.s.lph;
  pic.lineWidth = mix(1 - 0.68 * pic.hurt, 0.62, pic.lying);
  pic.penColour = mixColours(PEN, '#a9b9de', max(pic.hurt * 0.55, pic.lying * 0.4));
  pic.fillStrength = (0.25 + 0.75 * cb) * mix(1 - 0.85 * pic.hurt, 0.6, pic.lying);
  // 22. Blinking, and a happy face after a perfect step.
  pic.blinking = (pic.time * 0.31 + 0.2) % 1 > 0.965;
  pic.happy = pic.time - (pic.s.joy ?? -9) < 0.3 && (r.heat || 0) > 0.12;
}
