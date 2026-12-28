/*
  The song lab: a page that shows what the game hears in a song, and why each
  note became a step or not. You can listen with clicks on the beats, tap
  along, and mark places that are wrong.
*/

// The reasons that dog/game.js gives, with a text and a colour.
const REASONS = {
  on: ['Became a step', '#27408b'],
  fine: ['Too fine for this difficulty', '#a9b4cf'],
  close: ['Too close to a stronger note', '#ff8a1f'],
  full: ['Enough notes around here already', '#8a63d2'],
  peak: ['Busiest second is full', '#e0355a'],
  quick: ['Too many quick notes', '#1f9fd0'],
  few: ['Enough quick ones already', '#1f9fd0'],
  plan: ['Not needed in this step of the career', '#a9b4cf'],
  quiet: ['The song is nearly silent here', '#cfc6b4'],
};

// The marks that you can put on a place, and what is saved.
const MARK_NAMES = ['Note missing', 'Wrong note', 'Beat is off'];
const ARROW_SIGNS = ['◀', '▼', '▲', '▶'];
const labMarks = load('marks', {});

// Everything about the open lab (null when it is closed).
let lab = null;

// Makes one sound out of all the pieces of a built-in tune.
async function recordTune(r) {
  // 1. Ask the band and wait until it is done.
  const k = band(r.mus, r.spb);
  await k.full;
  // 2. Put the pieces behind each other.
  const sr = k.sr;
  const o = Math.round(0.05 * sr);
  const n = k.parts.reduce((s, p) => s + p.a.length, 0);
  const b = ac.createBuffer(2, n + o, sr);
  for (const p of k.parts) {
    for (const c of [0, 1]) {
      b.copyToChannel(p.a.getChannelData(c), c, o + Math.round(p.at * sr));
    }
  }
  return b;
}

// Opens the lab with song d, or with built-in tune i.
function openLab(d, i) {
  // 1. Stop everything else.
  const was = menus.length ? topMenu() : null;
  audio();
  engine.stop();
  jobNumber++;
  if (ac) newMusicOutput(1);
  run = null;
  mode = 'lab';
  clearTimeout(laterTimer);
  clearTimeout(previewTimer);
  // 2. The styles are added once.
  if (!$('labcss')) {
    const s = document.createElement('style');
    s.id = 'labcss';
    s.textContent = LAB_STYLE;
    document.head.append(s);
  }
  // 3. Make the page.
  const el = document.createElement('div');
  // 4. The buttons on top, the graph, and the lines below it.
  el.id = 'lab';
  el.innerHTML = `<div class="bar"><h2>Song lab</h2><select aria-label="Song"></select><button data-a="file">Load a song</button><span class="bar" style="padding:0" data-df>${LEVEL_NAMES.map((n, i) => `<button data-d="${i}">${n}</button>`).join('')}</span><span class="bar" style="padding:0" data-own hidden>${[
    ['q', OWN_NOTES],
    ['a', [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.5, 3, 3.5, 4, 5, 6].map((v) => [v, v + ' a second'])],
    ['d', OWN_DOUBLES.map((x) => 'Doubles: ' + x.toLowerCase())],
    ['f', FOOTWORK_NAMES.map((x) => x + ' footing')],
  ]
    .map(
      ([k, L]) =>
        `<select data-o="${k}" aria-label="My own steps">${L.map((v, i) => (Array.isArray(v) ? `<option value="${v[0]}">${v[1]}</option>` : `<option value="${i}">${v}</option>`)).join('')}</select>`,
    )
    .join('')}</span><button data-a="close" style="margin-left:auto">Close</button></div>
<div class="bar" style="padding-top:0"><button class="go" data-a="play">▶ Play</button><button data-a="start">To the start</button><select data-r aria-label="Playing speed"><option value="1">100% speed</option><option value=".75">75%</option><option value=".5">50%</option></select><label>Zoom <input type="range" min="0" max="100" value="45" data-z></label><label><input type="checkbox" data-k="beat">Click on beats</label><label><input type="checkbox" data-k="note" checked>Pop on steps</label><label><input type="checkbox" data-k="fol" checked>Follow</label></div>
<div class="map"><canvas></canvas></div><div class="cv"><canvas></canvas></div><div class="bar leg"></div><div class="inf"></div><div class="bar mk"></div>`;
  document.body.append(el);
  el.append($('toast'));
  // 5. q() finds something in it. `lab` remembers all choices.
  const q = (s) => el.querySelector(s);
  lab = {
    el,
    was,
    q,
    z: 120,
    x: -1,
    pos: 0,
    on: 0,
    rate: 1,
    df: opt.diff,
    beat: 0,
    note: 1,
    fol: 1,
    taps: [],
    sel: null,
    cv: q('.cv canvas'),
    map: q('.map canvas'),
    box: q('.cv'),
  };
  // 6. The list of songs.
  const o = (v, t) => `<option value="${v}">${safeText(t)}</option>`;
  const sel = q('select');
  // 7. Fill it: your own music first, then the rest.
  lab.fill = () => {
    // 7.1 Your own songs.
    const own = [...openedSongs, ...OWN_FOLDER];
    // 7.2 All groups.
    sel.innerHTML =
      (own.length
        ? `<optgroup label="Your music">${own.map((d) => o('s:' + d.key, d.t)).join('')}</optgroup>`
        : '') +
      (lab.d && ![...own, ...RECORDED, ...MIDI_SONGS, ...TRACKER_SONGS].some((x) => x.key === lab.d.key)
        ? `<optgroup label="Chosen in the game">${o('s:' + lab.d.key, lab.d.t)}</optgroup>`
        : '') +
      `<optgroup label="Career">${CAREER.map((c, i) => o('c:' + i, stepName(i))).join('')}</optgroup><optgroup label="Built-in tunes">${ribbon.lv.map((l, i) => o('t:' + i, l[0])).join('')}</optgroup>` +
      [['Recorded songs', RECORDED], ['MIDI songs', MIDI_SONGS], ['Tracker songs', TRACKER_SONGS]]
        .map(([n, L]) =>
          L.length ? `<optgroup label="${n}">${L.map((d) => o('s:' + d.key, d.t)).join('')}</optgroup>` : '',
        )
        .join('');
    // 7.3 Show which one is chosen.
    sel.value = lab.v || '';
  };
  // 8. Another song was chosen.
  sel.onchange = () => {
    // 8.1 Which one?
    const v = sel.value;
    const k = v.slice(2);
    sel.blur();
    labStop();
    // 8.2 Open it.
    if (v[0] === 's') {
      labSong(
        [
          ...openedSongs,
          ...OWN_FOLDER,
          ...RECORDED,
          ...MIDI_SONGS,
          ...TRACKER_SONGS,
          ...(lab.d ? [lab.d] : []),
        ].find((d) => d.key === k),
      );
    } else {
      labTune(+k, v[0] === 'c');
    }
  };
  // 9. Another speed.
  q('[data-r]').onchange = (e) => {
    // 9.1 Stop, change it, and go on.
    const on = lab.on;
    labStop();
    lab.rate = +e.target.value;
    e.target.blur();
    if (on) labPlay();
  };
  // 10. Zoom, but keep the middle in the middle.
  q('[data-z]').oninput = (e) => {
    // 10.1 What is in the middle now?
    const c = lab.on && lab.fol ? lab.pos : lab.x + lab.w / 2 / lab.z;
    lab.z = 20 * 40 ** (e.target.value / 100);
    lab.x = c - lab.w / 2 / lab.z;
  };
  // 11. The checkboxes.
  el.querySelectorAll('[data-k]').forEach(
    (c) =>
      (c.onchange = () => {
        lab[c.dataset.k] = c.checked;
        c.blur();
      }),
  );
  // 12. The buttons.
  el.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    b.blur();
    const a = b.dataset;
    // 12.1 A difficulty.
    if (a.d) return ((lab.df = +a.d), labChart());
    // 12.2 A mark.
    if (a.m !== undefined) return labMark(+a.m);
    // 12.3 Go to a mark.
    if (a.g !== undefined) {
      const m = labList()[a.g];
      lab.pos = m.t;
      labStop();
      lab.pos = m.t;
      lab.x = m.t - lab.w / 2 / lab.z;
      return;
    }
    // 12.4 Take a mark away.
    if (a.x !== undefined) {
      labList().splice(a.x, 1);
      save('marks', labMarks);
      return labInfo();
    }
    // 12.5 All others have a name.
    ({
      file: () => $('file').click(),
      close: closeLab,
      play: () => (lab.on ? labStop() : labPlay()),
      start: () => {
        // 1. Go back, and play on if it was playing.
        const on = lab.on;
        labStop();
        lab.pos = 0;
        lab.x = -1;
        if (on) labPlay();
      },
      copy: labCopy,
      taps: () => {
        lab.taps = [];
        labInfo();
      },
    })[a.a]?.();
  });
  // 13. The player's own mix.
  el.querySelectorAll('[data-o]').forEach(
    (s) =>
      (s.onchange = () => {
        saveOwnMix(ownKey(lab.trk, lab.lv), { [s.dataset.o]: +s.value });
        s.blur();
        labChart();
      }),
  );
  // 14. Dragging and clicking in the graph.
  let dn = null;
  const X = (e) => {
    const r = lab.box.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  // 15. Press.
  lab.box.onpointerdown = (e) => {
    lab.box.setPointerCapture(e.pointerId);
    dn = [e.clientX, lab.x, 0];
  };
  // 16. Move.
  lab.box.onpointermove = (e) => {
    // 16.1 Not pressed: show what is under the mouse.
    if (!dn) {
      const c = labAt(...X(e));
      if (c !== lab.hov) {
        lab.hov = c;
        labInfo();
      }
      return;
    }
    // 16.2 Pressed: move the graph.
    const d = e.clientX - dn[0];
    if (abs(d) > 5) dn[2] = 1;
    if (dn[2]) {
      lab.x = dn[1] - d / lab.z;
      if (lab.on) lab.hold = now() + 2;
    }
  };
  // 17. Let go.
  lab.box.onpointerup = (e) => {
    const m = dn?.[2];
    dn = null;
    // 17.1 It was a drag.
    if (m) return;
    const [x, y] = X(e);
    // 17.2 It was a click: on a note ...
    const c = labAt(x, y);
    if (c) {
      lab.sel = c;
      return labInfo();
    }
    // 17.3 ... or somewhere else: go there.
    lab.sel = null;
    const on = lab.on;
    labStop();
    lab.pos = clamp(lab.x + x / lab.z, 0, lab.len || 0);
    if (on) labPlay();
    labInfo();
  };
  lab.box.onpointerleave = () => {
    lab.hov = null;
  };
  // 18. The wheel.
  lab.box.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      if (e.ctrlKey) {
        // 18.1.A With ctrl: zoom around the mouse.
        const x = X(e)[0];
        const t = lab.x + x / lab.z;
        lab.z = clamp(lab.z * Math.exp(-e.deltaY * 0.004), 20, 800);
        q('[data-z]').value = (100 * Math.log(lab.z / 20)) / Math.log(40);
        lab.x = t - x / lab.z;
      } else {
        // 18.1.B Otherwise move.
        lab.x += (abs(e.deltaX) > abs(e.deltaY) ? e.deltaX : e.deltaY) / lab.z;
        if (lab.on) lab.hold = now() + 2;
      }
    },
    { passive: false },
  );
  // 19. The small map at the bottom.
  const mp = q('.map');
  let md = 0;
  // 20. Go to that place.
  const jump = (e) => {
    // 20.1 Where on the map?
    const r = mp.getBoundingClientRect();
    const t = clamp((e.clientX - r.left) / r.width) * (lab.len || 0);
    const on = lab.on;
    labStop();
    lab.pos = t;
    lab.x = t - lab.w / 2 / lab.z;
    if (on) labPlay();
  };
  mp.onpointerdown = (e) => {
    mp.setPointerCapture(e.pointerId);
    md = 1;
    jump(e);
  };
  mp.onpointermove = (e) => {
    if (md) jump(e);
  };
  mp.onpointerup = () => (md = 0);
  // 21. Open the first song.
  if (d) {
    labSong(d);
  } else if (i !== undefined) {
    labTune(i);
  } else {
    labTune(0, 1);
  }
  // 22. Start drawing.
  labDraw();
}

// Closes the lab and goes back to the menu.
function closeLab() {
  // 1. Stop.
  labStop();
  // 2. The messages belong to the game again.
  $('stage').append($('toast'));
  toast('');
  // 3. Clean up.
  lab.el.remove();
  lab = null;
  jobNumber++;
  // 4. Show the menu.
  clearStage();
  mode = 'levels';
  drawMenu();
}

// A key was pressed. Gives back if the lab has used it.
function labKey(e) {
  const c = e.code;
  // 1. While typing only Escape does something.
  if (e.target.tagName === 'TEXTAREA') {
    if (c === 'Escape') e.target.remove();
    return true;
  }
  // 2. The list has its own keys.
  if (e.target.tagName === 'SELECT' && c !== 'Escape') return true;
  // 3. Space: play or stop.
  if (c === 'Space') {
    e.preventDefault();
    if (!e.repeat) {
      if (lab.on) {
        labStop();
      } else {
        labPlay();
      }
    }
    return true;
  }
  // 4. Escape: close.
  if (c === 'Escape') {
    closeLab();
    return true;
  }
  // 5. Arrows: move the graph.
  if (!lab.on && (c === 'ArrowLeft' || c === 'ArrowRight')) {
    e.preventDefault();
    lab.x += ((c === 'ArrowLeft' ? -1 : 1) * 90) / lab.z;
    return true;
  }
  // 6. 1, 2, 3: put a mark.
  if (/^Digit[123]$/.test(c)) {
    labMark(+c[5] - 1);
    return true;
  }
  return false;
}

// The pad was pressed: show it in the graph, to compare with the steps.
function labTap(a) {
  if (DIR[a] === undefined) return;
  // 1. Only while playing.
  if (lab.on) {
    lab.taps.push({ t: labNow() - (opt.off / 1000) * lab.rate, d: DIR[a] });
    labInfo();
  }
}

// Opens a song file.
async function labSong(d) {
  if (!d) return;
  // 1. Stop, and write down what we are doing.
  const me = lab;
  labStop();
  lab.d = d;
  lab.v = 's:' + d.key;
  lab.name = d.t + ' by ' + d.a;
  lab.data = null;
  lab.fill();
  // 2. Load it. In the meantime something else can have been chosen.
  const t = await loadSong(d);
  if (lab !== me || lab.d !== d) return;
  // 3. It didn't work.
  if (!t) {
    labInfo('This song could not be loaded.');
    return;
  }
  // 4. Show it.
  lab.trk = t;
  lab.car = undefined;
  lab.pos = 0;
  lab.x = -1;
  lab.taps = [];
  labSound(t.buf);
  labChart();
}

// Opens a built-in tune, or a step of the career.
async function labTune(i, car) {
  // 1. Stop whatever is loading.
  labStop();
  jobNumber++;
  fetchStop?.abort();
  loadingSong = null;
  // 2. Write down what we show.
  lab.v = (car ? 'c:' : 't:') + i;
  lab.trk = null;
  lab.car = car ? i : undefined;
  lab.lv = car ? CAREER[i].lv : i;
  lab.name = (car ? 'Career ' + stepName(i) + ': ' : '') + ribbon.lv[lab.lv][0];
  lab.pos = 0;
  lab.x = -1;
  lab.taps = [];
  lab.buf = null;
  lab.fill();
  // 3. Work it out.
  await labChart();
}
