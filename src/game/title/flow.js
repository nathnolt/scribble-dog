/*
  When you choose another song in the menu, the dog doesn't start again: he
  walks on, and the steps of the new song come in from the right.
*/

// Puts what is still on the road for the old run (o) in the new one (r).
function keepRoad(r, o) {
  // 1. Where are both, and how fast do they go?
  const bo = beatNow(o);
  const bn = beatNow(r);
  const E = o.s.edge;
  const g0 = walkedPixels(o, bo);
  const p0 = o.s.px || 470;
  const p1 = r.s.px || 470;
  // 2. The speed changes slowly from the old to the new.
  r.s.pz = { b: bn, p0, p1, k: 1.1 };
  r.s.px = p0;
  // 3. at3() finds at which beat of the new run something is that is d pixels away.
  const at3 = (d) => {
    let x = d / (p0 * r.spb);
    if (d > 0) {
      for (let i = 0; i < 8; i++) {
        const t = x * r.spb;
        const e = Math.exp(-1.1 * t);
        x -= (p1 * t + ((p0 - p1) * (1 - e)) / 1.1 - d) / ((p1 + (p0 - p1) * e) * r.spb);
      }
    }
    return bn + x;
  };
  // 4. Take over everything that you can see.
  const on = [];
  for (const x of o.notes) {
    const d = walkedPixels(o, x.b) - g0;
    if (d > -900 && d < E) on.push({ ...x, live: 0, b: at3(d), sd: x.sd ?? x.b });
  }
  on.sort((a, z) => a.b - z.b);
  // 5. And let the new steps begin after that.
  const from = max(on.length ? on[on.length - 1].b + 0.45 / r.spb : 0, at3(E));
  r.notes = [...on, ...r.notes.filter((x) => x.b >= from)];
}

// Lets the new run r go on where the one before it was.
function continueFrom(r) {
  const o = run;
  // 1. Only when it is the same game.
  if (o && o.g === r.g && o !== r) {
    // 1.1 The steps on the road.
    if (o.s.edge && !o.dead) keepRoad(r, o);
    // 1.2 A new title song: the letters have to come in again.
    if (r.fresh) {
      r.s.pt = o.s.pt;
      delete o.s.let;
      delete o.s.gone;
    }
    // 1.3 How wild the page is, the pose of the dog, the pieces in the air.
    const a = o.s;
    const s = r.s;
    for (const k of ['pt', 'gone', 'let', 'lt', 'wv', 'trip', 'dm', 'P', 'howl', 'lq', 'od', 'lph', 'edge']) {
      if (a[k] !== undefined) s[k] = a[k];
    }
    // 1.4 The dance goes on without a jump.
    const bo = beatNow(o);
    const bn = beatNow(r);
    r.sb = bo + (o.sb || 0) - bn;
    s.fx = a.fx;
    // 1.5 And the move that he was doing.
    if (a.act && !o.dead)
      s.act = { ...a.act, b: bn - ((bo - a.act.b) * o.spb) / r.spb, du: (a.act.du * o.spb) / r.spb };
  }
  return r;
}

// The preview goes on without its own music.
function goSilent(r) {
  // 1. Go on with the clock of the computer, from the same moment.
  if (r.kind === 'prev') {
    const t = musicTime() - soundLatency() - r.t0;
    r.kind = 'demo';
    r.t0 = now() - t;
  }
  // 2. It is no longer the title screen.
  r.title = 0;
  r.s.dance = r.s.sing = 0;
  return r;
}
