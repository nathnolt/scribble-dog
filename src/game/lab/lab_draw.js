/*
  Draws the graph of the song lab.
*/

// Divides the height over the rows of the graph.
function labLanes(H) {
  // 1. The rows, and how big a part each one gets.
  const L = [
    ['top', 24],
    ['Sound', 0.2],
    ...(lab.data?.hits ? [['Notes in the file', 0.09]] : []),
    ['What it hears', 0.24],
    ...ARROW_SIGNS.map((a) => [a, 0.075]),
    ['You', 0.06],
    ['Presses a second', 0.12],
  ];
  const px = H - 24;
  const sum = L.slice(1).reduce((a, l) => a + l[1], 0);
  // 2. Put them below each other.
  let y = 0;
  return Object.fromEntries(
    L.map(([n, h], i) => {
      // 2.1 The height of this row.
      const g = i ? (h / sum) * px : h;
      const o = [n, { y, h: g }];
      // 2.2 The next one comes below it.
      y += g;
      return o;
    }),
  );
}

// Which note is at this place in the graph?
function labAt(x, y) {
  const D = lab.data;
  if (!D || !lab.L) return null;
  // 1. Look in the row "What it hears" ...
  const h = lab.L['What it hears'];
  const a = lab.L['◀'];
  const z = lab.L['▶'];
  const t = lab.x + x / lab.z;
  let b = null;
  let bd = 9;
  if (y > h.y && y < h.y + h.h) {
    // 2.A ... for the closest bar.
    for (const c of D.c) {
      const d = abs(c.t - t) * lab.z;
      if (d < bd) {
        bd = d;
        b = c;
      }
    }
  } else if (y > a.y && y < z.y + z.h) {
    // 2.B Or in the four rows with arrows.
    const w = Math.floor((y - a.y) / a.h);
    bd = 16;
    for (const s of D.st) {
      const d = abs(s.t - t) * lab.z;
      if (d < bd && s.d.includes(w)) {
        bd = d;
        b = D.c.find((c) => c.st === s) || { t: s.t, st: s, why: 'on' };
      }
    }
  }
  return b;
}

// Draws the whole graph, for every picture.
function labDraw() {
  // 1. The lab was closed.
  if (!lab) return;
  requestAnimationFrame(labDraw);
  // 2. Give the canvases the right size, and make them empty.
  const D = lab.data;
  const dp = min(devicePixelRatio || 1, 2);
  const w = lab.box.clientWidth;
  const h = lab.box.clientHeight;
  const c = lab.cv;
  const mw = lab.map.parentNode.clientWidth;
  const mh = lab.map.parentNode.clientHeight;
  lab.w = w;
  setSize(c, w * dp, h * dp);
  setSize(lab.map, mw * dp, mh * dp);
  const x = c.getContext('2d');
  const m = lab.map.getContext('2d');
  x.setTransform(dp, 0, 0, dp, 0, 0);
  m.setTransform(dp, 0, 0, dp, 0, 0);
  x.clearRect(0, 0, w, h);
  m.clearRect(0, 0, mw, mh);
  // 3. Follow the song while it plays.
  const p = labNow();
  if (lab.on && lab.fol && now() > (lab.hold || 0)) {
    const to = p - (w * 0.35) / lab.z;
    lab.x = abs(to - lab.x) * lab.z > w ? to : lab.x + (to - lab.x) * 0.25;
  }
  lab.x = clamp(lab.x, -1, max(-1, (lab.len || 0) - w / lab.z + 1));
  // 4. Plan the clicks on the beats and on the steps, a little ahead of time.
  if (lab.on && D) {
    const e = p + soundLatency() * lab.rate + 0.12 * lab.rate;
    const at = (t) => lab.t0 + (t - lab.p0) / lab.rate;
    if (lab.beat) {
      // 4.1 The beats.
      for (const b of D.beats) {
        if (b.t > lab.sk && b.t <= e) tone(b.k ? 1100 : 1650, at(b.t), 0.05, b.k ? 0.2 : 0.32, 'square');
      }
    }
    if (lab.note) {
      // 4.2 The steps.
      for (const s of D.st) {
        if (s.t > lab.sk && s.t <= e) {
          tone(520, at(s.t), 0.09, 0.4, 'triangle', 240);
          noiseHit(at(s.t), 0.02, 0.35, 3500);
        }
      }
    }
    lab.sk = max(lab.sk, e);
  }
  // 5. Helpers: the rows, from a time to a place, and a filled rectangle.
  const L = (lab.L = labLanes(h));
  const X = (t) => (t - lab.x) * lab.z;
  const t0 = lab.x - 0.2;
  const t1 = lab.x + w / lab.z + 0.2;
  const ink = '#27408b';
  const R = (a, b, q, s, f) => {
    x.fillStyle = f;
    x.fillRect(a, b, q, s);
  };
  // 6. Every second row a bit darker.
  let odd = 0;
  for (const k in L) {
    if (k !== 'top') {
      if (odd++ % 2) R(0, L[k].y, w, L[k].h, '#27408b0b');
    }
  }
  // 7. Still loading.
  if (!D) return;
  // 8. The lines and numbers of the beats.
  x.textBaseline = 'middle';
  x.font = '600 13px Outfit,sans-serif';
  for (const b of D.beats) {
    if (b.t < t0 || b.t > t1 || (lab.z < 34 && b.k)) continue;
    const u = X(b.t);
    R(u - (b.k ? 0.5 : 1.2), b.k ? 20 : 4, b.k ? 1 : 2.4, h, b.k ? '#27408b38' : '#27408b8c');
    if (!b.k && (lab.z > 55 || b.n % 4 === 1)) {
      x.fillStyle = ink;
      x.fillText(b.n + (lab.z > 150 ? '  ' + clockText(b.t) : ''), u + 5, 12);
    }
  }
  // 9. The sound: how loud it is, and in red where notes begin.
  if (lab.snd) {
    const l = L.Sound;
    const s = lab.snd;
    const mid = l.y + l.h * 0.45;
    x.fillStyle = '#7f96d6';
    // 9.1 One bar for each pixel or more.
    const st = max(1, Math.floor(s.fps / lab.z));
    for (let i = max(0, Math.floor((t0 * s.fps) / st) * st); i < min(s.pk.length, t1 * s.fps); i += st) {
      // 9.1.1 The loudest value in this bar.
      let v = 0;
      let a = 0;
      for (let j = i; j < i + st && j < s.pk.length; j++) {
        if (s.pk[j] > v) v = s.pk[j];
        if (s.at[j] > a) a = s.at[j];
      }
      const u = X(i / s.fps);
      const bw = max(1, (st / s.fps) * lab.z);
      // 9.1.2 Draw both.
      v = (v / s.mx) * l.h * 0.42;
      x.fillStyle = '#8ea3dc';
      x.fillRect(u, mid - v, bw, v * 2);
      a = a / s.ma;
      if (a > 0.12) {
        x.fillStyle = '#e0355a';
        const g = a * l.h * 0.5;
        x.fillRect(u, l.y + l.h - g, bw, g);
      }
    }
  }
  // 10. The notes of a tracker or MIDI file.
  if (D.hits) {
    const l = L['Notes in the file'];
    const mx = (D.hm ||= Math.max(...D.hits.map((h) => h[1])));
    for (const q of D.hits) {
      if (q[0] < t0) continue;
      if (q[0] > t1) break;
      const g = max(3, (q[1] / mx) * (l.h - 4));
      R(X(q[0]) - 1, l.y + l.h - g - 2, 2, g, '#1f8a3b');
    }
  }
  {
    // 10.1 What the game heard, in the colour of the reason.
    const l = L['What it hears'];
    const bw = clamp(lab.z * 0.05, 3, 12);
    for (const q of D.c) {
      // 10.2 Only what you can see.
      if (q.t < t0 || q.t > t1) continue;
      const g = max(4, ((q.e || 0.1) / D.em) * (l.h - 10));
      const u = X(q.t) - bw / 2;
      const on = q.why === 'on';
      x.globalAlpha = on ? 1 : 0.75;
      R(u, l.y + l.h - g - 2, bw, g, REASONS[q.why]?.[1] || '#999');
      // 10.3 A frame around the one that was chosen.
      if (q === lab.sel || q === lab.hov) {
        x.globalAlpha = 1;
        x.strokeStyle = '#111';
        x.lineWidth = 2;
        x.strokeRect(u - 2, l.y + l.h - g - 4, bw + 4, g + 4);
      }
    }
    x.globalAlpha = 1;
  }
  {
    // 10.4 The steps, on the row of their arrow.
    const CR = ['#3aa0e8', '#8a63d2', '#ff6b57', '#e09400'];
    const a = L['◀'];
    x.textAlign = 'center';
    for (const s of D.st) {
      // 10.5 Only what you can see.
      if (s.t < t0 || s.t > t1) continue;
      const u = X(s.t);
      const z = min(a.h * 0.42, lab.z * 0.13 + 4, 17);
      // 10.6 A line between the two arrows of a double.
      if (s.d.length > 1) {
        const y = s.d.map((d) => L[ARROW_SIGNS[d]].y + a.h / 2);
        R(u - 2.5, Math.min(...y), 5, abs(y[0] - y[1]), ink);
      }
      // 10.7 A dot with the arrow in it. It lights up when it plays.
      for (const d of s.d) {
        const y = L[ARROW_SIGNS[d]].y + a.h / 2;
        x.fillStyle = CR[d];
        x.beginPath();
        x.arc(u, y, z, 0, 7);
        x.fill();
        if (s.t <= p && s.t > p - 0.15 && lab.on) {
          x.strokeStyle = '#111';
          x.lineWidth = 3;
          x.stroke();
        }
        if (z > 9) {
          x.fillStyle = '#fff';
          x.font = `800 ${z}px Outfit,sans-serif`;
          x.fillText(ARROW_SIGNS[d], u, y + 1);
        }
      }
    }
    // 10.8 The presses of the player: green when they fit a step, red when they don't.
    const l = L.You;
    for (const q of lab.taps) {
      if (q.t < t0 || q.t > t1) continue;
      const ok = D.st.some((s) => abs(s.t - q.t) < 0.135);
      x.fillStyle = ok ? '#1f8a3b' : '#d2264a';
      x.font = '800 15px Outfit,sans-serif';
      x.fillText(ARROW_SIGNS[q.d], X(q.t), l.y + l.h / 2);
    }
    // 10.9 Presses per second.
    x.textAlign = 'left';
  }
  {
    const l = L['Presses a second'];
    const top = max(4, D.X[0] + 1);
    x.fillStyle = '#ffb52e';
    let i = 0;
    let j = 0;
    const P = D.ps;
    const sp = max(2, Math.ceil(w / 500));
    for (let u = 0; u < w; u += sp) {
      // 10.10 Count the presses in the second around this place.
      const t = lab.x + u / lab.z;
      while (i < P.length && P[i] < t - 0.5) {
        i++;
      }
      while (j < P.length && P[j] < t + 0.5) {
        j++;
      }
      const g = ((j - i) / top) * (l.h - 6);
      x.fillRect(u, l.y + l.h - g, sp, g);
    }
    const y = l.y + l.h - (D.X[0] / top) * (l.h - 6);
    // 10.11 A line at the most that this difficulty allows.
    R(0, y, w, 1.5, '#e0355a');
    x.font = '600 12px Outfit,sans-serif';
    x.fillStyle = '#b01f42';
    x.textAlign = 'right';
    x.fillText('most: ' + D.X[0], w - 8, y - 8);
    x.textAlign = 'left';
  }
  // 11. The marks.
  for (const k of labList()) {
    if (k.t < t0 || k.t > t1) continue;
    const u = X(k.t);
    R(u - 1, 20, 2, h, '#d2264a');
    x.fillStyle = '#d2264a';
    x.beginPath();
    x.arc(u, L.Sound.y + 10, 10, 0, 7);
    x.fill();
    x.fillStyle = '#fff';
    x.font = '800 13px Outfit,sans-serif';
    x.textAlign = 'center';
    x.fillText(k.k + 1, u, L.Sound.y + 11);
    x.textAlign = 'left';
  }
  // 12. The names of the rows.
  x.font = '600 12.5px Outfit,sans-serif';
  for (const k in L) {
    if (k === 'top') continue;
    const t = k === 'Sound' ? 'Sound, attacks in red' : k;
    const tw = x.measureText(t).width;
    R(6, L[k].y + 3, tw + 12, 18, '#fdfdf9d9');
    x.fillStyle = ink;
    x.fillText(t, 12, L[k].y + 12);
  }
  {
    // 12.1 A line where we are.
    const u = X(p);
    R(u - 1.5, 0, 3, h, '#111');
    x.fillStyle = '#111';
    x.beginPath();
    x.moveTo(u - 8, 0);
    x.lineTo(u + 8, 0);
    x.lineTo(u, 11);
    x.fill();
  }
  {
    // 12.2 The small map of the whole song.
    const s = lab.snd;
    const k = mw / lab.len;
    m.fillStyle = '#b7c4ea';
    if (s) {
      // 12.3 Its sound.
      for (let u = 0; u < mw; u += 2) {
        let v = 0;
        const a = Math.floor((u / k) * s.fps);
        const b = min(s.pk.length, a + Math.ceil((2 / k) * s.fps));
        for (let i = a; i < b; i += 4) {
          if (s.pk[i] > v) v = s.pk[i];
        }
        v = (v / s.mx) * mh * 0.46;
        m.fillRect(u, mh / 2 - v, 2, v * 2);
      }
    }
    // 12.4 Its steps and marks.
    m.fillStyle = ink;
    for (const q of D.st) {
      m.fillRect(q.t * k, mh - (q.d.length > 1 ? 14 : 8), 1.2, 14);
    }
    for (const q of labList()) {
      m.fillStyle = '#d2264a';
      m.fillRect(q.t * k - 1.5, 0, 3, mh);
    }
    // 12.5 The part that you see, and where we are.
    m.fillStyle = '#ffb52e55';
    m.fillRect(max(0, lab.x * k), 0, (w / lab.z) * k, mh);
    m.fillStyle = '#111';
    m.fillRect(p * k - 1, 0, 2, mh);
  }
}
