/*
  The menu itself: one vertical list that you can walk through with the pad.

  A menu is an object: t = title, sub = the line below it, L() = its items,
  i = the chosen one, card() = what is shown next to it, pick(i) = called when
  another item is chosen, vol = it is a slider for that setting,
  find = it has a search field.
  An item is an object: h = its name, s = small text below it, v = what is on
  the right, go() = what it does, d or lv = the song it stands for,
  info = help next to the list, act = it does something here (no arrow),
  lock = not open yet, lab = only a heading.
*/

// The menu that is on screen now.
let shown = null;

// The chosen item.
const chosenItem = () => {
  // 1. Look in the top menu.
  const s = topMenu();
  return s && s.X ? s.X[s.i] : null;
};

// The chosen song.
const chosenSong = () => topMenu()?.d || chosenItem()?.d;

// Opens a menu.
function openMenu(s) {
  // 1. Put it on top, with a sound.
  $('q').blur();
  menus.push('qv' in s ? s : { i: 0, ...s });
  menuSound(1);
  drawMenu();
  // 2. With a search field: put the cursor in it.
  if (s.find && !isTouch) {
    $('q').focus();
    clearTimeout(laterTimer);
  }
}

// Goes back one menu.
function goBack() {
  // 1. Not from the first one.
  if (menus.length > 1) {
    menus.pop();
    menuSound(2);
    drawMenu();
  }
}

// The sounds of the menu: 0 = move, 1 = choose, 2 = back.
const menuSound = (k) => {
  // 1. Not when sounds are off.
  if (!ac || ac.state !== 'running' || opt.sfx === 3) return;
  const t = ac.currentTime;
  if (k === 0) {
    // 2.A Move.
    tone(620, t, 0.05, 0.07, 'triangle', 820);
    noiseHit(t, 0.02, 0.05, 5000);
  } else if (k === 1) {
    // 2.B Choose.
    tone(520, t, 0.07, 0.1, 'triangle');
    tone(780, t + 0.05, 0.12, 0.1, 'triangle');
  } else {
    // 2.C Back.
    tone(480, t, 0.1, 0.09, 'triangle', 300);
  }
};

// The height of one row. It is smaller on small phones, so it is read from the styles.
let rowHeight = 66;

// Gives that height.
const getRowHeight = () => rowHeight;

// Reads it.
const readRowHeight = () => {
  rowHeight = parseFloat(getComputedStyle($('win')).getPropertyValue('--row')) || 66;
};

// Which item is chosen, without counting "Back".
const chosenIndex = (s = topMenu()) => s.i - (s.bk ? 1 : 0);

// Tells the menu which item was chosen.
const tellMenu = (s) => {
  if (s.pick && chosenIndex(s) >= 0) s.pick(chosenIndex(s));
};

// The items of a menu, with "Back" on top.
function itemsOf(s) {
  const X = s.L();
  // 1. The first time: does it need one?
  if (s.bk === undefined) {
    s.bk =
      menus.length > 1 &&
      !s.vol &&
      !s.over &&
      !s.first &&
      !X.some((x) => x.go === goBack && /^(Back|No)/.test(x.h))
        ? 1
        : 0;
    s.i += s.bk;
  }
  // 2. Add it.
  if (s.bk) {
    const p = menus[menus.length - 2];
    X.unshift({ h: '◀ Back', s: p?.home ? 'Main menu' : p?.t || '', go: goBack, act: 1, bk: 1 });
  }
  return X;
}

// Is this item a song? Songs get a note on the right, and have to be pressed twice.
const isSong = (x) => !!(x.song || x.roll || x.d || (x.lv !== undefined && x.car === undefined));

// Shows the top menu.
function drawMenu() {
  // 1. Get the items. Never stop on a heading.
  const s = topMenu();
  s.X = itemsOf(s);
  s.i = clamp(s.i, 0, s.X.length - 1);
  if (s.X[s.i]?.lab) s.i += s.i + 1 < s.X.length ? 1 : -1;
  tellMenu(s);
  // 2. We are in the menu now. Wait a moment before the next press counts.
  paused = false;
  if (mode !== 'levels') lock = now() + 0.12;
  mode = 'levels';
  // 3. Show the panel in the right way.
  showMenu(1);
  setAccent();
  $('win').classList.toggle('v', !!s.vol);
  $('side').classList.toggle('wide', !!s.wide);
  if (s.vol) drawSlider();
  // 4. The title.
  $('ttl').textContent = s.t;
  $('sub').textContent = s.sub || '';
  // 5. The search field.
  const q = $('q');
  q.hidden = !s.find;
  if (s.find && shown !== s) {
    q.placeholder = s.find;
    q.setAttribute('aria-label', s.find);
    q.value = s.qv || '';
  }
  // 6. The list: make new rows when the number has changed.
  const l = $('list');
  const fresh = shown !== s;
  shown = s;
  if (l.children.length !== s.X.length || fresh) {
    l.replaceChildren(
      ...s.X.map((_, i) => {
        // 6.1 One row: name, small text, label, and the right side.
        const b = document.createElement('button');
        b.dataset.i = i;
        b.innerHTML =
          '<span><b></b><small></small><em hidden></em></span><i></i><svg class="nt" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13"/><ellipse cx="6" cy="18" rx="3.2" ry="2.6"/><ellipse cx="17" cy="16" rx="3.2" ry="2.6"/></svg>';
        return b;
      }),
    );
  }
  // 7. Fill the rows.
  s.X.forEach((x, i) => {
    const b = l.children[i];
    // 7.1 The texts.
    const [a, c, e] = b.firstChild.children;
    a.textContent = x.h;
    c.textContent = x.s || '';
    // 7.2 The looks.
    b.classList.toggle('lk', !!x.lock);
    b.classList.toggle('lab', !!x.lab);
    b.classList.toggle('add', !!x.add);
    // 7.3 The copyright label.
    e.hidden = x.vid === undefined || !opt.vid;
    if (!e.hidden) {
      e.dataset.v = x.vid;
      e.textContent = FREE_LABELS[x.vid];
    }
    // 7.4 The right side: a note for a song, a score, a tick or an arrow.
    const nt = isSong(x);
    const r = b.children[1];
    b.classList.toggle('song', nt);
    b.classList.toggle('bk', !!x.bk);
    r.textContent =
      x.v !== undefined
        ? nt && x.v === '▶'
          ? ''
          : x.v
        : x.d
          ? bestScore(GAMES[cur], x.d.key, currentDifficulty())
          : x.go && !x.act && !nt
            ? '▶'
            : '';
    r.style.fontSize = x.v === '☑' || x.v === '☐' ? '30px' : '';
  });
  // 8. The rest: hints and the message about full screen.
  clearTimeout(previewTimer);
  showLabelHint(s);
  document.body.classList.toggle('ask', !!s.first);
  if ($('toast').textContent.startsWith('Tap the top')) toast('');
  // 9. A new menu: put the list at the chosen item at once.
  if (fresh) {
    roll.c = null;
    roll.hold = 0;
  }
  markChosen();
  // 10. Not while somebody is typing.
  if (document.activeElement === $('q')) {
    clearTimeout(laterTimer);
  } else {
    preview();
  }
}

// Where the list is while it rolls to the chosen item.
const roll = { c: null, t: 0, n: 0 };
let previewTimer;

// Puts the list at place c (it can be between two items).
function rollTo(c, hold) {
  // 1. Move the bar behind the chosen item.
  const l = $('list');
  const h = getRowHeight();
  const w = $('win');
  const n = l.children.length;
  $('hl').style.transform = `translateY(${c * h}px)`;
  // 2. Scroll, so that it stays in the middle.
  if (!hold) {
    const y = clamp(c * h + h / 2 - w.clientHeight / 2, 0, max(0, w.scrollHeight - w.clientHeight));
    if (abs(w.scrollTop - y) > 0.5) w.scrollTop = y;
  }
  // 3. Rows further away move a bit to the right, as on a wheel.
  for (let i = max(0, Math.floor(c) - 9); i < min(n, c + 10); i++) {
    const d = abs(i - c);
    l.children[i].style.setProperty('--x', (d < 1 ? 13.4 * d : min(40, 12 + d * d * 1.4)).toFixed(1) + 'px');
  }
}

// Called for every picture: rolls on to the chosen item.
function glide() {
  // 1. How much time has passed?
  const s = topMenu();
  const t = now();
  const dt = min(0.05, t - roll.t);
  roll.t = t;
  // 2. We are there already.
  if (!s?.X || roll.c === null || roll.c === s.i || mode !== 'levels') return;
  // 3. Go there softly.
  roll.c += (s.i - roll.c) * (1 - Math.exp(-dt * 24));
  if (abs(s.i - roll.c) < 0.012) roll.c = s.i;
  rollTo(roll.c, roll.hold);
}

// Shows which item is chosen.
function markChosen(quick) {
  // 1. A random item chooses its song now.
  settleRandom();
  readRowHeight();
  const s = topMenu();
  const n = s.X.length;
  const same = roll.c === s.i;
  // 2. Tell it to the page.
  [...$('list').children].forEach((b, i) => b.setAttribute('aria-current', i === s.i));
  // 3. Far away: jump.
  if (roll.c === null || abs(s.i - roll.c) > 6 || opt.calm) {
    roll.c = s.i;
    for (const b of $('list').children) {
      b.style.setProperty('--x', '40px');
    }
  }
  rollTo(roll.c, roll.hold || same);
  // 4. Show what belongs to it.
  if (!quick) drawSide(chosenItem());
  // 5. "5 of 24", for long lists.
  $('more').textContent =
    n > 8
      ? `${s.X.slice(0, s.i + 1).filter((x) => !x.lab && !x.bk).length} of ${s.X.filter((x) => !x.lab && !x.bk).length}`
      : '';
}

// One item up or down.
function moveChoice(v) {
  const s = topMenu();
  // 1. Waiting for a button to be pressed.
  if (waitingFor) return;
  // 2. In a slider: change the value.
  if (s.vol) return stepSlider(-5 * Math.sign(v));
  roll.hold = 0;
  // 3. Go on, over the headings.
  do {
    s.i = wrap(s.i + v, s.X.length);
  } while (s.X[s.i].lab);
  // 4. Make a sound and show it.
  menuSound(0);
  tellMenu(s);
  markChosen(1);
  // 5. Stay a moment, and you see and hear the song.
  clearTimeout(previewTimer);
  previewTimer = setTimeout(() => {
    if (mode === 'levels' && topMenu() === s) {
      drawSide(chosenItem());
      preview();
    }
  }, 150);
}

// Does what the chosen item does.
const confirmChoice = () => {
  // 1. If it does something.
  const x = chosenItem();
  if (x?.go) x.go();
};

// Fills the space next to the list.
function drawSide(x) {
  // 1. What is there to tell?
  const s = topMenu();
  const g = GAMES[cur];
  const el = $('side');
  let h = '';
  let info = 0;
  if (s.vol) {
    // 2.A A slider has nothing there.
  } else if (s.card) {
    // 2.B The menu knows it itself.
    h = s.card();
  } else {
    // 2.C Otherwise it depends on the item.
    const d = s.d || x?.d;
    if (x?.card) {
      // 2.C.1.A The item knows it.
      h = x.card();
    } else if (d) {
      // 2.C.1.B A song: title, artist, numbers, best scores, and where it is from.
      const k = track?.sid === d.key;
      h = `<h2>${safeText(d.t)}</h2><p>${safeText(d.a)}</p><p class="dim">${[d.b ? Math.round(d.b) + ' beats a minute' : '', d.exact ? 'beat read from the file' : '', k || earlySound?.key === d.key ? '' : 'starts when you stop here'].filter(Boolean).join(', ')}</p>${k ? numbers(d) : ''}${bestScoresOf(d.key)}${topMenu().hard && whereIs(d) ? `<p class="dim">Find it under: ${safeText(whereIs(d))}</p>` : ''}${d.lic && !s.hard ? `<p class="dim">${safeText(d.lic[0].toUpperCase() + d.lic.slice(1))}</p>` : ''}${s.hard ? '' : freeText(d)}`;
    } else if ((s.lv ?? x?.lv) !== undefined) {
      // 2.C.1.C A built-in tune.
      const i = s.lv ?? x.lv;
      h = `<h2>${safeText(g.lv[i][0])}</h2><p>${Math.round(g.lv[i][4] * TEMPO[currentDifficulty()])} beats a minute, played by the page itself</p>${numbers(null, i)}${bestScoresOf(i)}`;
    } else if (x?.info) {
      // 2.C.1.D A line of help.
      info = 1;
      h = `<h2>${safeText(x.h)}</h2><p>${safeText(x.info)}</p>`;
    }
  }
  // 3. Show it.
  el.innerHTML = h;
  el.hidden = !h;
  el.classList.toggle('info', !!info);
}

// The best scores of a song, for each difficulty.
const bestScoresOf = (k) => {
  const g = GAMES[cur];
  return LEVEL_NAMES.some((_, i) => bestScore(g, k, i)) && !topMenu().hard
    ? `<ul>${LEVEL_NAMES.map((n, i) => `<li${i === opt.diff ? ' class="on"' : ''}><span>${n}</span><b>${bestScore(g, k, i) || 'not yet'}</b></li>`).join('')}</ul>`
    : '';
};
