/*
  The preview: while you stay on a song in the menu, it plays, and the dog
  walks to it on the left.
*/

// Did a setting change, so that the steps of the preview are no longer right?
const isOutdated = (r) => {
  // 1. Compare what matters.
  const f = currentDifficulty();
  return (
    r.df !== f ||
    (r.car === undefined && !r.title && f !== 5 && r.dk !== opt.dmix + '.' + opt.dset) ||
    (!r.song && r.car === undefined && !r.title && r.rate !== chosenRate()) ||
    (f > 3 && r.oid !== JSON.stringify(f === 5 ? drillRecipe(currentDrill()) : ownMix(ownKey(r.song, r.lv))))
  );
};
let previewNumber = 0;

// Shows and plays what is chosen now. Called after every change in the menu.
function preview() {
  // 1. What is chosen: a song file (d) or a built-in tune (lv)?
  const g = GAMES[cur];
  const s = topMenu();
  const d = chosenSong();
  const cr = chosenItem()?.car;
  const lv = s.lv ?? chosenItem()?.lv;
  // 2. Is there sound? Is the song loaded, and at which speed?
  const live = ac && ac.state === 'running';
  const T0 = d && track?.sid === d.key ? track : null;
  const t = T0 && (s.hard || s.vol || s.ow) ? atSpeed(T0) : T0;
  const E = d && earlySound?.key === d.key ? earlySound : null;
  const ok = live && (t || lv !== undefined);
  const ok1 = live;
  const me = ++previewNumber;
  // 3. Is something playing that we can go on from?
  const goes =
    mode === 'levels' &&
    run &&
    !run.title &&
    !run.dead &&
    !(s.over || s.still) &&
    ((run.kind === 'prev' && beatNow(run) < run.end) ||
      (run.demo && !!earlySound && earlySound.key !== d?.key));
  // 4. A new choice: forget the old plan.
  clearTimeout(laterTimer);
  document.body.classList.toggle('home', !!s.home);
  // 5. No song chosen.
  if (!d && lv === undefined && !(s.over || s.still)) {
    // 5.1 In the lists of songs: leave the last one playing.
    if (choosing() && ok1 && run?.kind === 'prev' && !run.title && beatNow(run) < run.end) {
      jobNumber++;
      fetchStop?.abort();
      loadingSong = null;
      return;
    }
    // 5.2 In other menus: the title song.
    const on = titleMusic();
    if (!run?.title || (run.kind === 'prev') !== on) {
      if (ac) newMusicOutput(1);
      const n = newTitleRun(on);
      run = continueFrom(n);
    }
    // 5.3 Stop loading.
    jobNumber++;
    fetchStop?.abort();
    loadingSong = null;
    return;
  }
  // 6. It is playing already.
  if (
    ok &&
    run?.kind === 'prev' &&
    !run.title &&
    (t ? run.song === t : !run.song && run.lv === lv) &&
    (t || (run.car === cr && (cr !== undefined || !isOutdated(run))))
  ) {
    // 6.1 But with other settings: only make new steps.
    if (t && isOutdated(run)) {
      const o = run;
      const n = newRun(g, o.lv, currentDifficulty(), 'prev', t);
      const px1 = n.s.px;
      run = o;
      n.t0 = o.t0;
      n.step = o.step;
      n.src = o.src;
      n.mh = o.mh;
      n.s = { ...o.s, px: px1, pz: 0, apx: n.s.apx };
      n.sb = o.sb;
      keepRoad(n, o);
      n.ci = n.cues.length;
      run = n;
    }
    // 6.2 See if something has to be loaded.
    return queue();
  }
  // 7. Not ready: let the old one go on, and load.
  if (!ok && live && goes) return queue();
  // 8. Not ready: no music, but the dog goes on.
  if (!ok && run?.demo) {
    goSilent(run);
    if (ac && !E) newMusicOutput(1);
    if (!(s.over || s.still)) {
      run.mh = 0.22;
      run.dmg = 0;
    }
    queue();
    return;
  }
  // 9. A new preview.
  const o = run;
  const n = newRun(
    g,
    lv ?? songTune(g),
    currentDifficulty(),
    ok ? 'prev' : 'demo',
    ok && t ? t : undefined,
    cr,
  );
  n.mh = 0.22;
  // 10. A built-in tune: wait until the band has made the beginning.
  if (ok && !t && (goes || (o?.demo && !o.dead && mode === 'levels' && !(s.over || s.still)))) {
    const k = band(n.mus, n.spb);
    if (k.parts.length) {
      n.bk = k;
    } else if (!k.bad) {
      // 10.1 The title song shouldn't go on.
      if (o.title && o.kind === 'prev') {
        goSilent(o);
        newMusicOutput(1, 0.16);
      }
      // 10.2 Try again when it is there.
      k.first.then(() => {
        if (me === previewNumber && mode === 'levels') preview();
      });
      return queue();
    }
  }
  // 11. Fade the old one out.
  if (ac && ok) newMusicOutput(0.75, E || !goes ? 0.03 : 0.16);
  run = n;
  // 12. With sound: start the clock.
  if (ok) {
    if (!goes) {
      clockOffset = null;
      frozen = ac.currentTime;
    }
    // 12.1 Where in the song? Not at the start, but where something happens.
    let from = run.main + (t ? 32 : 0);
    // 12.2 The same song at another difficulty: go on from here.
    const w0 =
      o?.kind === 'prev' &&
      !o.title &&
      (t ? o.song && (o.song.src0 || o.song) === T0 : !o.song && o.lv === run.lv)
        ? beatNow(o)
        : 0;
    if (w0 > from - 32 && (t || band.has(n.mus, n.spb))) from = Math.ceil(w0);
    if (t) prepareSpeed(t.src0 ? t : null);
    // 12.3 Set the clock.
    run.t0 = ac.currentTime + 0.12 - beatToSeconds(run, from);
    // 12.4 You hear this song already: join in.
    if (t && E && !w0 && !t.src0) {
      run.t0 = E.t0 - run.main * run.spb + t.bt[0];
      // 12.4.1 Leave out the steps before that.
      from = max(0, Math.ceil(secondsToBeat(run, ac.currentTime + 0.05 - run.t0) * 4) / 4);
    }
    run.step = from * 4;
    run.from0 = from;
    if (!t && run.bk?.parts.length) run.shown = 1;
    run.notes = run.notes.filter((n) => n.b >= from);
    run.ci = run.cues.length;
  }
  // 13. Let the dog walk on into the new song.
  run = o;
  continueFrom(n);
  run = n;
  queue();
  // 14. queue() loads the song that is chosen, when you stay there for a moment.
  function queue() {
    if (d && !t) {
      // 14.1.A Wait a bit, longer for songs from the internet.
      wantedSong = d.key;
      if (loadingSong === wantedSong) return;
      jobNumber++;
      fetchStop?.abort();
      loadingSong = null;
      laterTimer = setTimeout(() => loadSong(d), d.far ? 300 : 120);
    } else if (!d) {
      // 14.1.B Nothing to load.
      jobNumber++;
      fetchStop?.abort();
      loadingSong = null;
    }
  }
}
