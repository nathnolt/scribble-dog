/*
  Asks the band (band.js) for a tune and plays the pieces that come back.
  The band works in a second thread (a Worker). When the browser doesn't allow
  that, it works in the page itself.
*/

// band(tune, secondsPerBeat, loop) gives an object that fills up with pieces of sound. band.has()
// tells if a song is completely ready.
const band = (() => {
  // 1. The worker (null = not started, false = not possible), the band in the page itself, and a
  // counter.
  let W = null;
  let B1 = null;
  let n = 0;
  // 2. Who is waiting for pieces, and which songs we keep.
  const want = new Map();
  const kept = new Map();
  // 3. This runs inside the worker. It is sent there as text.
  const glue = () => {
    // 3.1 The band, and a queue so that songs are made one after another.
    let b = null;
    let sr = 0;
    let chain = Promise.resolve();
    // 3.2 Songs that are no longer wanted.
    const off = new Set();
    // 3.3 nap() waits for a moment, so that new messages can come in. A message to ourselves is faster
    // than a timer.
    const ch = new MessageChannel();
    let go = null;
    ch.port1.onmessage = () => go && go();
    const nap = () =>
      new Promise((r) => {
        go = r;
        ch.port2.postMessage(0);
      });
    // 3.4 A message from the page.
    onmessage = (e) => {
      const q = e.data;
      // 3.4.1 "Never mind that song."
      if (q.off) {
        off.add(q.off);
        return;
      }
      // 3.4.2 Otherwise: put the song in the queue.
      chain = chain
        .then(async () => {
          // 3.4.2.1 Not wanted any more.
          if (off.has(q.id)) return;
          // 3.4.2.2 Make the band the first time.
          if (sr !== q.sr) {
            sr = q.sr;
            b = BAND(sr);
          }
          // 3.4.2.3 Make the song and send back each piece.
          await b.render(
            q,
            (l, r, at, end) => postMessage({ id: q.id, l, r, at, end }, [l.buffer, r.buffer]),
            () => off.has(q.id),
            nap,
          );
        })
        .catch((x) => postMessage({ id: q.id, bad: String(x) }));
    };
  };
  // 4. A piece came back.
  const got = (q) => {
    // 4.1 Does anyone still want it?
    const k = want.get(q.id);
    if (!k) return;
    // 4.2 Something went wrong: tell whoever is waiting.
    if (q.bad) {
      want.delete(q.id);
      k.bad = 1;
      k.ok();
      return;
    }
    // 4.3 Put the piece in a buffer that can be played.
    const a = ac.createBuffer(2, q.l.length, k.sr);
    a.copyToChannel(q.l, 0);
    a.copyToChannel(q.r, 1);
    k.parts.push({ a, at: q.at });
    // 4.4 It was the last one.
    if (q.end) {
      k.done = 1;
      want.delete(q.id);
      k.all();
    }
    k.ok();
  };
  // 5. Makes the song in the page itself, with small breaks.
  const here = async (q, k) => {
    B1 = B1?.sr === q.sr ? B1 : { sr: q.sr, b: BAND(q.sr) };
    await B1.b.render(
      q,
      (l, r, at, end) => got({ id: q.id, l, r, at, end }),
      () => k.off,
      () => new Promise((r) => setTimeout(r)),
    );
  };
  // 6. Starts the worker, once.
  const boot = () => {
    if (W !== null) return;
    try {
      // 6.1.A Give it the text of the band, and listen.
      W = new Worker(
        URL.createObjectURL(
          new Blob([BAND.toString() + '\n(' + glue.toString() + ')()'], { type: 'text/javascript' }),
        ),
      );
      W.onmessage = (e) => got(e.data);
      // 6.1.A.1 It broke down: do all the waiting songs here.
      W.onerror = (e) => {
        e.preventDefault?.();
        W = false;
        for (const [, k] of want) {
          k.parts = [];
          here(k.q, k);
        }
      };
    } catch {
      // 6.1.B Workers are not allowed here.
      W = false;
    }
  };
  // 7. We no longer need this song: stop making it.
  const drop = (k) => {
    // 7.1 Tell the worker, unless it is finished already.
    k.off = 1;
    if (k.done) return;
    want.delete(k.id);
    if (W) W.postMessage({ off: k.id });
  };
  // 8. The name of a song at a certain speed.
  const name = (m, spb, loop) => [m.id, spb.toFixed(6), loop ? 1 : 0].join('|');
  // 9. What band() itself does.
  const f = (m, spb, loop) => {
    const key = name(m, spb, loop);
    let k = kept.get(key);
    // 9.1 We still have it.
    if (k && !k.bad) {
      kept.delete(key);
      kept.set(key, k);
      return k;
    }
    // 9.2 Start the worker and write down who is waiting.
    boot();
    k = { id: ++n, parts: [], sr: ac.sampleRate, spb };
    k.first = new Promise((r) => (k.ok = r));
    k.full = new Promise((r) => (k.all = r));
    // 9.3 Keep at most one other song; these take a lot of memory.
    for (const [o, x] of kept) {
      if (!x.done || kept.size > 1) {
        kept.delete(o);
        drop(x);
      }
    }
    // 9.4 Remember it.
    kept.set(key, k);
    want.set(k.id, k);
    // 9.5 Collect what the band needs to know.
    k.q = {
      id: k.id,
      sr: k.sr,
      spb,
      sw: m.sw,
      ...m.bk,
      ...(loop ? { ev: m.pr, steps: 64, loop: 1, sweep: 0 } : { ev: m.ev, xt: m.xt, loop: 0 }),
    };
    // 9.6 Send it to the worker, or make it here.
    if (W) {
      W.postMessage(k.q);
    } else {
      here(k.q, k);
    }
    return k;
  };
  f.has = (m, spb) => !!kept.get(name(m, spb))?.done;
  return f;
})();

// Called many times per second: plans every piece of music that has to start soon. `edge` is until
// when (a bit in the future).
function planBandMusic(r, edge) {
  const sr = ac.sampleRate;
  // 1. go() plays one buffer at time t.
  const go = (a, t, lp) => {
    const n = ac.currentTime;
    const s = ac.createBufferSource();
    // 1.1 Too late for this one.
    if (!lp && t + a.duration < n + 0.01) return null;
    // 1.2 Set it up; if it should have started already, skip the part that is over.
    s.buffer = a;
    s.loop = !!lp;
    s.connect(r.bg);
    s.start(max(t, n), max(0, n - t) % a.duration);
    // 1.3 Remember it, so that it can be stopped.
    B.srcs.push(s);
    s.onended = () => {
      const i = B?.srcs.indexOf(s);
      if (i >= 0) B.srcs.splice(i, 1);
    };
    return s;
  };
  // 2. The volume of the music of this run.
  if (!r.bg) {
    r.bg = ac.createGain();
    r.bg.gain.value = 0.85;
    r.bg.connect(B.all);
  }
  // 3. Lessons play a loop.
  if (r.les && !r.lp) r.lp = band(r.mus, r.spb, 1);
  // 4. Start the loop as soon as it is ready.
  if (r.lp?.done && !r.lps && r.les) r.lps = go(r.lp.parts[0].a, Math.round(r.t0 * sr) / sr, 1);
  // 5. The lessons are over: stop the loop just before the real song.
  if (r.lps && !r.les && r.main < NEVER && !r.lpe) {
    r.lpe = 1;
    const t = max(ac.currentTime, r.t0 + (r.main - 4) * r.spb);
    r.lps.stop(t + 0.02);
  }
  // 6. Already ask for the real song during the lessons.
  if (r.les && r.lps && !r.song && r.kind !== 'prac') r.bk ||= band(r.mus, r.spb);
  // 7. A real recording plays by itself, and in endless lessons there is no song.
  if (r.song || r.main >= NEVER) return;
  // 8. Ask for the song, and wait for the first piece.
  const k = (r.bk ||= band(r.mus, r.spb));
  if (!k.parts.length) return;
  // 9. A preview in the menu that was late: move its start, so that you hear it from the beginning.
  if (!r.bi && r.kind === 'prev' && !r.title && !r.shown) {
    r.shown = 1;
    const late = ac.currentTime + 0.03 - (r.t0 + r.from0 * r.spb);
    if (late > 0.05 && late < 6) r.t0 += late;
  }
  // 10. L = length of the song, base = when it starts.
  const L = (r.mus.ev.length * r.spb) / 4;
  const base = Math.round((r.t0 + r.main * r.spb) * sr) / sr;
  r.bi ||= 0;
  // 11. Plan the pieces one by one.
  for (;;) {
    // 11.1 On the title screen the song goes round and round.
    const n = r.title ? Math.floor(r.bi / 1e4) : 0;
    const i = r.bi % 1e4;
    const p = k.parts[i];
    // 11.2 This piece is not there (yet): start the next round, or try again later.
    if (!p) {
      if (k.done && r.title && base + (n + 1) * L < edge + 1) {
        r.bi = (n + 1) * 1e4;
        continue;
      }
      break;
    }
    // 11.3 When does it start?
    const t = Math.round((base + n * L + p.at) * sr) / sr;
    // 11.4 That is far enough ahead.
    if (t > edge + 0.6) break;
    // 11.5 Plan it, and go on to the next.
    go(p.a, t);
    r.bi++;
  }
}
