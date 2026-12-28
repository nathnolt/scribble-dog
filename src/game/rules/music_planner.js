/*
  Plans the music a little ahead of time. Timers in a browser are not precise,
  but sounds that are planned on the clock of the sound card are.
*/

// 40 times per second.
setInterval(() => {
  // 1. Only while a song is being played.
  const r = run;
  if (
    !r ||
    r.dead ||
    r.kind === 'demo' ||
    !ac ||
    ac.state !== 'running' ||
    (mode !== 'play' && mode !== 'levels')
  )
    return;
  // 2. Plan everything until 0.15 seconds from now.
  const edge = ac.currentTime + 0.15;
  // 3. The count-in, step by step (four steps in a beat).
  for (;;) {
    // 3.1 When is this step?
    const q = r.step / 4;
    const sw = r.step % 2 ? (r.mus.sw * r.spb) / 4 : 0;
    const t = r.t0 + beatToSeconds(r, q) + sw;
    // 3.2 That is far enough.
    if (t > edge) break;
    // 3.3 How many steps is it before the start?
    const k = r.step - r.main * 4;
    // 3.4 In the last four beats: tick on every beat, and beep for the player.
    if (t > ac.currentTime - 0.1) {
      if (k < 0 && k >= -16) {
        if (r.step % 4 === 0) {
          tickSound(t, 1.6);
          if (!r.demo) tone(k === -4 ? 1300 : 880, t, 0.08, 0.16, 'square');
        }
      }
    }
    r.step++;
  }
  // 4. The band of a built-in tune.
  planBandMusic(r, edge);
  // 5. A song file: start it once.
  if (r.song && !r.src && r.main < NEVER) {
    r.src = 1;
    // 5.1 Through its own volume.
    const s = ac.createBufferSource();
    const g = ac.createGain();
    g.gain.value = 0.85;
    // 5.2 Slower or faster, when that version isn't ready yet: just change the speed.
    const slow = !r.song.buf && r.song.src0;
    const k = slow ? r.song.rate : 1;
    s.buffer = r.song.buf || r.song.src0.buf;
    s.playbackRate.value = k;
    s.connect(g);
    g.connect(B.all);
    // 5.3 Start on time; if that moment is over, skip the part we missed.
    const at = r.t0 + r.main * r.spb - r.song.bt[0];
    s.start(max(at, ac.currentTime), max(0, ac.currentTime - at) * k);
    B.src = s;
  }
  // 6. The sounds that belong to a beat.
  while (r.ci < r.cues.length && r.t0 + beatToSeconds(r, r.cues[r.ci][0]) < edge) {
    const c = r.cues[r.ci++];
    if (!r.demo) c[1](r.t0 + beatToSeconds(r, c[0]));
  }
}, 25);

// The pad is read 250 times per second, much more often than the screen is drawn, so that timing is
// precise.
setInterval(() => readPads(), 4);
