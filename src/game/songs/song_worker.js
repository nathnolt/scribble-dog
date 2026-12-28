/*
  Opening a song file is heavy work: reading it, making the sound, finding the
  beat. All of that is in the engine (see src/engine), which runs in a second
  thread. This file starts that thread and passes questions and answers.
*/

// The scripts with the engine. They are big, so they are only loaded after the game is on screen.
const LATER = (document.currentScript?.dataset.later || '').split(' ').filter(Boolean);

// eng.load() opens a song file, eng.retap() moves the beat to where the player taps.
const engine = (() => {
  // 1. The worker, the engine in the page itself (when workers are not allowed), and a counter.
  let W = null;
  let local = null;
  let n = 0;
  let up = null;
  // 2. Loads the scripts, or waits until the page is complete when they are part of it.
  const files = () =>
    LATER.length
      ? Promise.all(
          LATER.map(
            (u) =>
              new Promise((ok, no) => {
                // 2.1 Add a script tag for each one.
                const s = document.createElement('script');
                s.src = u;
                s.onload = ok;
                s.onerror = () => {
                  s.remove();
                  no(4);
                };
                document.head.append(s);
              }),
          ),
        )
      : new Promise((ok) =>
          document.readyState === 'loading' ? addEventListener('DOMContentLoaded', ok, { once: true }) : ok(),
        );
  // 3. Starts the engine, once.
  const start = () =>
    (up ||= files()
      .then(() => {
        // 3.1 Start the thread, and a moment later read the rest of the song library.
        boot();
        if (engine.lib) setTimeout(engine.lib, 60);
      })
      .catch((e) => {
        // 3.2 It failed: try again next time.
        up = null;
        throw e;
      }));
  // 4. Who is waiting for an answer.
  const wait = {};
  // 5. The two big files that the engine needs, as text: the player for tracker music and the
  // instruments.
  const res = {};
  const text = () => {
    for (const i of ['mptw', 'gmb']) {
      res[i] = typeof BIN === 'undefined' ? $(i).textContent : BIN[i];
    }
    return res;
  };
  // 6. This runs inside the worker. It is sent there as text.
  const glue = () => {
    let E;
    let cur = 0;
    // 6.1 A message from the page.
    onmessage = async (e) => {
      const q = e.data;
      // 6.1.1 The first message: build the engine.
      if (q.t === 'init') {
        E = ENGINE(q.res);
        return postMessage({ t: 'up' });
      }
      // 6.1.2 Stop what you are doing.
      if (q.t === 'stop') {
        cur = 0;
        return;
      }
      try {
        // 6.1.3.A Open a song or move the beat.
        let o;
        if (q.t === 'load') {
          // 6.1.3.A.1.A Open a song; it reports how far it is and sends sound as soon as it has some.
          cur = q.id;
          o = await E.load(
            q,
            (p) => postMessage({ t: 'prog', id: q.id, p }),
            () => cur !== q.id,
            (l, r, at) => postMessage({ t: 'part', id: q.id, l, r, at }, [l.buffer, r.buffer]),
          );
        } else {
          // 6.1.3.A.1.B Move the beat.
          o = E.retap(q.key, q.taps);
        }
        // 6.1.3.A.2 Send the answer.
        postMessage({ t: 'ok', id: q.id, o }, o?.l ? [o.l.buffer, o.r.buffer] : []);
      } catch (x) {
        // 6.1.3.B Send what went wrong.
        postMessage({ t: 'bad', id: q.id, x: typeof x === 'number' ? x : String(x) });
      }
    };
  };
  // 7. The worker broke down: do the work in the page from now on, and ask everyone to try again.
  const down = () => {
    // 7.1 Stop the thread and build the engine here.
    W?.terminate();
    W = null;
    local ||= ENGINE(text());
    // 7.2 Everyone who waits asks again.
    for (const i in wait) {
      wait[i].redo?.();
    }
  };
  // 8. Starts the worker.
  const boot = () => {
    try {
      // 8.1.A Give it libopenmpt, the engine and the code above, all as text.
      const u = URL.createObjectURL(
        new Blob([`${libopenmpt.toString()}\n${ENGINE.toString()}\n(${glue.toString()})()`], {
          type: 'text/javascript',
        }),
      );
      W = new Worker(u);
      // 8.1.A.1 It broke down.
      W.onerror = (e) => {
        e.preventDefault?.();
        down();
      };
      // 8.1.A.2 An answer came back.
      W.onmessage = (e) => {
        const q = e.data;
        const w = wait[q.id];
        // 8.1.A.2.1 It is ready.
        if (q.t === 'up') {
          engine.up = 1;
          return;
        }
        // 8.1.A.2.2 Who asked for this?
        if (!w) return;
        // 8.1.A.2.3 How far it is.
        if (q.t === 'prog') return w.prog?.(q.p);
        // 8.1.A.2.4 A first piece of the sound.
        if (q.t === 'part') return w.part?.(q.l, q.r, q.at);
        // 8.1.A.2.5 The final answer.
        delete wait[q.id];
        if (q.t === 'ok') {
          w.ok(q.o);
        } else {
          w.no(q.x);
        }
      };
      // 8.1.A.3 Send it the two big files.
      W.postMessage({ t: 'init', res: text() });
    } catch {
      // 8.1.B Workers are not allowed here: use the page itself.
      W = null;
      local = ENGINE(text());
    }
  };
  // 9. Asks the engine something and waits for the answer.
  const ask = (q, move = [], prog, part) =>
    start().then(
      () =>
        new Promise((ok, no) => {
          const id = ++n;
          // 9.1 Without a worker: do it here.
          if (!W) {
            let live = () => engine.now !== id;
            engine.now = id;
            return Promise.resolve(
              q.t === 'load' ? local.load(q, prog || (() => {}), live, part) : local.retap(q.key, q.taps),
            ).then(ok, no);
          }
          // 9.2 With a worker: write down who is waiting and send the question.
          wait[id] = {
            ok,
            no,
            prog,
            part,
            redo: () => {
              delete wait[id];
              no('redo');
            },
          };
          W.postMessage({ ...q, id }, move);
        }),
    );
  // 10. What other files can use.
  return {
    up: 0,
    now: 0,
    start,
    load: (q, move, prog, part) => ask({ t: 'load', ...q }, move, prog, part),
    retap: (key, taps) => ask({ t: 'retap', key, taps }),
    // Stops the song that is being opened.
    stop() {
      this.now = 0;
      W?.postMessage({ t: 'stop' });
    },
  };
})();
