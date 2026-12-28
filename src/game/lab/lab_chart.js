/*
  Works out everything that the graph of the song lab shows.
*/

// Makes the steps for this song and collects the reasons.
async function labChart() {
  const me = lab;
  const el4 = [...lab.el.querySelectorAll('[data-o]')];
  if (!ac) audio();
  // 1. What do we look at?
  const song = lab.trk;
  const car = lab.car;
  const df = car === undefined ? lab.df : CAREER[car].df;
  lab.sel = lab.hov = null;
  // 2. newRun() writes the reasons in LAB (see rules/run.js).
  LAB = { c: [] };
  let r;
  let log;
  try {
    r = fullSpeed(() => newRun(ribbon, song ? songTune(ribbon) : lab.lv, df, 'stat', song || undefined, car));
    log = LAB;
  } finally {
    LAB = null;
  }
  // 3. Show the right buttons.
  lab.q('[data-df]').hidden = car !== undefined;
  lab.q('[data-own]').hidden = !(r.own && !r.cs);
  if (r.own && !r.cs)
    el4.forEach((s) => {
      const v = r.own[s.dataset.o];
      if (![...s.options].some((x) => +x.value === v)) s.add(new Option(v + ' a second', v));
      s.value = v;
    });
  lab.el.querySelectorAll('[data-d]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.d === df));
  // 4. Helpers: from a beat to a time in the sound.
  const z = beatToSeconds(r, r.main);
  const o = song ? song.bt[0] : 0.05;
  const T = (b) => beatToSeconds(r, b) - z + o;
  const n = song ? song.bt.length : 128;
  const bar = song ? song.bar : 0;
  // 5. The lines of the beats.
  const beats = [];
  for (let i = 0; i < n; i++) {
    beats.push({
      t: song ? song.bt[i] : o + i * r.spb,
      k: (((i - bar) % 4) + 4) % 4,
      n: Math.floor((i - bar) / 4) + 1,
    });
  }
  labStop();
  // 6. The steps, and which foot takes them.
  const st = r.notes.filter((n) => n.live && !n.no).map((n) => ({ t: T(n.b), b: n.b, d: n.pair || [n.dir] }));
  const ft = st.length
    ? footing(st.map((s) => ({ t: s.t, dir: s.d[0], pair: s.d.length > 1 ? s.d : 0 })))
    : null;
  if (ft) st.forEach((s, i) => (s.f = ft.feet[i]));
  // 7. All moments that were looked at, with their reason.
  const by = new Map(st.map((s) => [s.b.toFixed(3), s]));
  const c = log.c
    .map((n) => ({ ...n, t: T(n.b), by: n.by && T(n.by.b), st: by.get(n.b.toFixed(3)) }))
    .sort((a, b) => a.t - b.t);
  // 8. Remember it all, with the level and how often each reason was used.
  const ps = st.flatMap((s) => s.d.map(() => s.t));
  const em = Math.max(0.5, ...c.map((x) => x.e || 0));
  lab.r = r;
  lab.data = {
    beats,
    st,
    c,
    ps,
    em,
    ft,
    X: log.X,
    bpm: 60 / r.spb,
    lvl: levelOf(
      st.map((s) => s.t),
      beats[beats.length - 1].t - beats[0].t,
      st.filter((s) => s.d.length > 1).length,
      ft ? ft.n.cross : 0,
    ),
    hits: song?.hits,
    cnt: c.reduce((a, x) => {
      a[x.why] = (a[x.why] || 0) + 1;
      return a;
    }, {}),
  };
  lab.df0 = df;
  // 9. A song file: its sound is there already.
  if (song) {
    lab.bk = null;
    return labInfo();
  }
  // 10. A built-in tune: did we record it before?
  const k = [r.lv, r.spb].join();
  if (lab.bk === k && lab.buf) return labInfo();
  // 11. No: record it now.
  const old = lab.len;
  lab.buf = lab.snd = null;
  lab.len = 128 * r.spb + 1.5;
  if (lab.bk && old) lab.pos *= lab.len / old;
  lab.bk = k;
  labInfo();
  lab.q('[data-a=play]').textContent = 'Recording the tune…';
  const b = await recordTune(r);
  // 12. Something else was chosen in the meantime.
  if (lab !== me || lab.trk || lab.bk !== k) return;
  labSound(b);
  lab.q('[data-a=play]').textContent = '▶ Play';
  // 13. The player already pressed play.
  if (lab.want) {
    lab.want = 0;
    labPlay();
  }
}
