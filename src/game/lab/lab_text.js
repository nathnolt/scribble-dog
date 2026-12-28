/*
  The words in the song lab: what is under the mouse, the marks, and a text
  with all marks that can be copied.
*/

// The song and the difficulty that we look at, and the marks that belong to them.
const labId = () => lab.v + '|' + lab.df0;

// The marks of this song.
const labList = () => (labMarks[labId()] ||= []);

// Puts a mark at the note that was clicked, or at the place where we are.
function labMark(k) {
  if (!lab.data) return;
  const t = lab.sel ? lab.sel.t : labNow();
  const L = labList();
  // 1. Add it, and save.
  L.push({ t: +t.toFixed(3), k });
  L.sort((a, b) => a.t - b.t);
  save('marks', labMarks);
  labInfo();
}

// A time like 1:23.45.
const clockText = (t) => Math.floor(t / 60) + ':' + (t % 60).toFixed(2).padStart(5, '0');

// Says in which bar and on which beat t is.
function labWhere(t) {
  // 1. Look for the beat before it.
  const B = lab.data.beats;
  let i = B.findIndex((b) => b.t > t + 0.02) - 1;
  if (i === -2) i = B.length - 1;
  if (i < 0) return 'before the first beat';
  // 2. How far to the next beat, in quarters? And how far off is that?
  const l = (B[i + 1]?.t || B[i].t + 60 / lab.data.bpm) - B[i].t;
  const u = (t - B[i].t) / l;
  const s = Math.round(u * 4) / 4;
  const off = (u - s) * l * 1000;
  return `bar ${B[i].n}, beat ${B[i].k + 1}${['', ' and a quarter', ' and a half', ' and three quarters', ' and a whole'][Math.round(s * 4)]}${abs(off) > 12 ? ` (${off > 0 ? '+' : ''}${off.toFixed(0)} ms)` : ''}`;
}

// The difficulty in words.
const labDifficulty = () => (lab.car !== undefined ? 'career step ' + (lab.car + 1) : LEVEL_NAMES[lab.df0]);

// Says why a moment became a step or not.
function labWhy(c) {
  // 1. It is a step: which arrows, which foot?
  if (c.st && c.why === 'on')
    return `<b>${c.st.d.map((d) => ARROW_SIGNS[d]).join(' ')}</b>, ${c.st.d.length > 1 ? 'a double' : 'a step'}${c.st.f !== undefined ? ', ' + ['left foot', 'right foot', 'both feet'][min(2, c.st.f)] : ''}.`;
  // 2. It is not: give the reason, with the numbers.
  const x = c;
  return (
    `<b>No step.</b> ${REASONS[c.why]?.[0] || ''}` +
    (x.why === 'close'
      ? `: that one is ${abs(x.by - x.t).toFixed(2)} s away, the least is ${x.need.toFixed(2)} s.`
      : x.why === 'full'
        ? `: ${x.have} presses in these 4 seconds, room for ${x.max.toFixed(1)}.`
        : x.why === 'peak'
          ? `: it would be ${x.have} in one second, the most is ${x.max}.`
          : x.why === 'fine'
            ? `: it falls between the beats.`
            : '.')
  );
}

// Fills the lines below the graph.
function labInfo(msg) {
  const D = lab.data;
  const q = lab.q;
  // 1. Only a message, or still loading.
  if (msg || !D) {
    q('.inf').textContent = msg || 'Loading…';
    if (!D) q('.leg').innerHTML = q('.mk').innerHTML = '';
    return;
  }
  // 2. What the colours mean, and how often each one is there.
  q('.leg').innerHTML = Object.entries(REASONS)
    .filter(([k]) => D.cnt[k])
    .map(([k, [n, c]]) => `<span><i style="background:${c}"></i>${n}: ${D.cnt[k]}</span>`)
    .join('');
  // 3. About the note that was clicked, or about the whole song.
  const c = lab.sel || lab.hov;
  const t = lab.trk;
  const s = D.ps.length / max(1, D.beats[D.beats.length - 1].t - D.beats[0].t);
  q('.inf').innerHTML = c
    ? `${clockText(c.t)}, ${labWhere(c.t)}. ${c.e !== undefined ? `Strength ${c.e.toFixed(2)}. ` : ''}${labWhy(c)}`
    : `<b>${safeText(lab.name)}</b>, ${labDifficulty()}: level ${D.lvl.toFixed(1)}, ${D.bpm.toFixed(1)} beats a minute, ${D.st.length} steps, ${s.toFixed(1)} presses a second${D.ft ? `, footing ${D.ft.lvl.toFixed(1)} of 10` : ''}. ${!t ? 'The page plays this tune itself, so the beats are exact.' : t.exact ? 'Beats read from the file.' : `Beats found by listening, ${t.conf > 0.8 ? 'quite sure' : t.conf > 0.5 ? 'fairly sure' : 'not sure'}${t.steady ? ', steady tempo' : ', the tempo moves'}.`}${t?.notes ? ' Steps come from the notes in the file.' : ''} Point at a coloured bar to see why. Press the arrows while it plays to compare your own steps.`;
  // 4. The buttons for the marks.
  const L = labList();
  q('.mk').innerHTML =
    MARK_NAMES.map((m, i) => `<button data-m="${i}">${i + 1}. ${m}</button>`).join('') +
    (L.length || lab.taps.length ? '<button class="go" data-a="copy">Copy my marks</button>' : '') +
    (lab.taps.length ? `<button data-a="taps">Clear ${lab.taps.length} own presses</button>` : '') +
    L.map(
      (m, i) =>
        `<span><button data-g="${i}">${clockText(m.t)} ${MARK_NAMES[m.k]}</button><button data-x="${i}" aria-label="Remove">✕</button></span>`,
    ).join('');
}

// Makes the text that you can copy.
function labText() {
  const D = lab.data;
  // 1. Helpers: the note that is closest to a moment, and text without tags.
  const near = (t) => D.c.filter((c) => abs(c.t - t) < 0.09).sort((a, b) => abs(a.t - t) - abs(b.t - t))[0];
  const strip = (h) => h.replace(/<[^>]+>/g, '');
  // 2. How well do the presses of the player fit the steps?
  const tp = lab.taps;
  const hit = tp.filter((x) => D.st.some((s) => abs(s.t - x.t) < 0.135)).length;
  const un = D.st.filter(
    (s) =>
      tp.length &&
      s.t >= tp[0].t - 0.2 &&
      s.t <= tp[tp.length - 1].t + 0.2 &&
      !tp.some((x) => abs(s.t - x.t) < 0.135),
  ).length;
  // 3. Put it together.
  return [
    `Scribble dog, song lab: ${lab.name}, ${labDifficulty()}${lab.car !== undefined ? ' (Career)' : ''}`,
    `${D.bpm.toFixed(2)} bpm, first beat at ${D.beats[0].t.toFixed(3)} s, ${D.beats.length} beats, ${D.st.length} steps, level ${D.lvl.toFixed(1)}${lab.trk ? `, exact ${+!!lab.trk.exact}, sure ${lab.trk.conf?.toFixed(2)}, bar ${lab.trk.bar}` : ''}`,
    `Rules: space ${GAP_NAMES[opt.gap]}, doubles ${opt.dbl ? 'on' : 'off'}, footing ${FOOTWORK_NAMES[lab.r.ft]}${lab.r.own && !lab.r.cs ? ', my own ' + ownId(lab.r.own) : ''}, most in a second ${D.X[0]}, average ${D.X[1]}, least gap ${D.X[2].toFixed(2)}`,
    `Heard ${D.c.length}: ` +
      Object.entries(D.cnt)
        .map(([k, v]) => `${REASONS[k][0].toLowerCase()} ${v}`)
        .join(', '),
    '',
    'Marks:',
    ...labList().map((m) => {
      const c = near(m.t);
      return `- ${clockText(m.t)} ${MARK_NAMES[m.k]}. ${labWhere(m.t)}. ${c ? `Heard here: strength ${c.e?.toFixed(2)}, ${strip(labWhy(c))}` : 'Nothing heard here.'}`;
    }),
    ...(tp.length
      ? [
          '',
          `Own presses: ${tp.length}. ${hit} fall on a step, ${tp.length - hit} where there is none, ${un} steps were not pressed.`,
          tp
            .map((x) => {
              const c = near(x.t);
              return (
                clockText(x.t) +
                ARROW_SIGNS[x.d] +
                (D.st.some((s) => abs(s.t - x.t) < 0.135)
                  ? ''
                  : c
                    ? '(' + c.why + ' ' + c.e?.toFixed(2) + ')'
                    : '(nothing)')
              );
            })
            .join(' '),
        ]
      : []),
  ].join('\n');
}

// Copies that text.
async function labCopy() {
  const s = labText();
  try {
    // 1.A Straight to the clipboard.
    await navigator.clipboard.writeText(s);
    toast('Copied. You can paste it into the chat');
  } catch {
    // 1.B That is not allowed: show the text, so that the player can copy it himself.
    const a = document.createElement('textarea');
    a.value = s;
    lab.el.append(a);
    a.focus();
    a.select();
    a.onblur = () => a.remove();
    toast('Copy this text, and press Esc to close it');
  }
}
