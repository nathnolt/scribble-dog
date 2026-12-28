/*
  The sounds for hitting and missing a step. They use notes that fit the song,
  and get richer when you play well.
*/

// Names of the setting for these sounds, and how loud each is.
const STEP_SOUND_NAMES = ['Normal', 'Loud', 'Soft', 'Off'];
const STEP_SOUND_VOLUMES = [1, 1.6, 0.5, 0];

// The sound of a step that was hit.
function playHitSound(r, q) {
  // 1. Not in the menu.
  if (r.demo) return;
  // 2. How well is it going, and are the sounds on?
  const h = r.heat || 0;
  const v = STEP_SOUND_VOLUMES[opt.sfx || 0];
  if (!v || !ac || ac.state !== 'running' || q < 1) return;
  const t = ac.currentTime;
  // 3. A longer combo climbs up the scale.
  const k = ((r.streak - 1) % 8) + Math.min(4, Math.floor(h * 5));
  const n = (i) => noteToHz(r.pc(5 + i));
  // 4. Great: a simple note.
  if (q === 1) return tone(n(k), t, 0.15, 0.1 * v, 'triangle');
  // 5. Perfect: a note with its octave and a tick.
  tone(n(k), t, 0.2, 0.15 * v, 'triangle');
  tone(n(k) * 2, t, 0.1, 0.07 * v, 'sine');
  noiseHit(t, 0.022, 0.14 * v, 4200);
  // 6. Going well: a second note.
  if (h > 0.12) tone(n(k + 2), t + 0.025, 0.2, 0.08 * v, 'triangle');
  // 7. Better: a third note and a shimmer.
  if (h > 0.3) {
    tone(n(k + 4), t + 0.05, 0.26, 0.07 * v, 'triangle');
    noiseHit(t + 0.02, 0.12, 0.05 * v, 7000);
  }
  // 8. High little bells.
  if (h > 0.45)
    [0, 1, 2].forEach((i) => tone(n(k + i * 2) * 4, t + 0.05 + i * 0.045, 0.13, 0.03 * v, 'sine'));
  // 9. A deep hit.
  if (h > 0.6) {
    tone(82, t, 0.24, 0.3 * v, 'sine', 38);
    noiseHit(t, 0.2, 0.06 * v, 1400, 'bandpass');
  }
  // 10. At the top: a full chord.
  if (h > 0.78)
    [0, 2, 4].forEach((i, j) => {
      tone(n(i), t, 0.34, 0.03 * v, 'sawtooth');
      tone(n(i) * 1.006, t + 0.008 * j, 0.34, 0.025 * v, 'sawtooth');
    });
}

// The sounds of the dog.
const dogSounds = {
  // Bark: at time t, volume v. A higher p gives a smaller dog.
  bark(t, v = 1, p = 1.3) {
    // 1. The volume: up fast, then away.
    const e = t + 0.24;
    const g = ac.createGain();
    const a = g.gain;
    // 2. A bend that makes it rough.
    const sh = ac.createWaveShaper();
    const c = new Float32Array(65);
    for (let i = 0; i < 65; i++) {
      c[i] = Math.tanh((i / 32 - 1) * 2.6);
    }
    sh.curve = c;
    a.setValueAtTime(0, t);
    a.linearRampToValueAtTime(0.23 * v, t + 0.012);
    a.setValueAtTime(0.23 * v, t + 0.055);
    a.exponentialRampToValueAtTime(0.001, t + 0.19);
    g.connect(out);
    const mix3 = ac.createGain();
    mix3.gain.value = 1.5;
    mix3.connect(sh);
    sh.connect(g);
    // 3. Three filters: the shape of the mouth, which opens and closes.
    const F = [[620, 2.6, 1], [1250, 4, 0.7], [2700, 5, 0.3]].map(([f, q, k]) => {
      // 3.1 The loudness of this part.
      const n = ac.createGain();
      n.gain.value = k;
      n.connect(mix3);
      // 3.2 The filter, and how the mouth opens and closes.
      const b = makeFilter('bandpass', f * (0.8 + p * 0.18), q, n);
      b.frequency.setValueAtTime(f * 0.75, t);
      b.frequency.linearRampToValueAtTime(f * 1.12, t + 0.05);
      b.frequency.linearRampToValueAtTime(f * 0.7, t + 0.17);
      return b;
    });
    // 4. The voice, which goes up and down again.
    const o = ac.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(190 * p, t);
    o.frequency.exponentialRampToValueAtTime(410 * p, t + 0.04);
    o.frequency.exponentialRampToValueAtTime(170 * p, t + 0.18);
    // 5. With breath in it.
    const s = ac.createBufferSource();
    const ng = ac.createGain();
    s.buffer = noiseBuffer;
    s.loop = true;
    ng.gain.value = 0.5;
    s.connect(ng);
    // 6. Voice and breath go through the mouth.
    for (const f of F) {
      o.connect(f);
      ng.connect(f);
    }
    // 7. Woof.
    o.start(t);
    s.start(t, Math.random() * 0.5);
    o.stop(e);
    s.stop(e);
  },
  // The bark that is used in the game.
  yap(t, v = 1) {
    this.bark(t, v * 1.1, 1.15);
  },
  // A balloon that pops.
  pop(t, v = 1) {
    // 1. The bang, and the rubber flying away.
    noiseHit(t, 0.014, 0.95 * v, 1800);
    tone(1250, t, 0.05, 0.5 * v, 'triangle', 150);
    noiseHit(t + 0.008, 0.09, 0.34 * v, 900, 'bandpass');
    tone(2100, t + 0.03, 0.09, 0.05 * v, 'sawtooth', 700);
  },
  // A jump.
  jump(t, v = 1) {
    v *= 1.35;
    // 1. A sound that goes up.
    tone(210, t, 0.2, 0.3 * v, 'sine', 680);
    tone(420, t + 0.01, 0.15, 0.09 * v, 'triangle', 1250);
    noiseHit(t, 0.16, 0.1 * v, 1300, 'bandpass');
    tone(120, t, 0.05, 0.22 * v, 'sine', 70);
  },
  // Digging.
  dig(t, v = 1) {
    v *= 1.6;
    // 1. Five scoops of sand.
    for (let i = 0; i < 5; i++) {
      const z = t + i * 0.058;
      noiseHit(z, 0.042, (0.5 - i * 0.05) * v, i % 2 ? 1050 : 1750, 'bandpass', out, 1.6);
      noiseHit(z + 0.012, 0.03, 0.14 * v, 3800);
      tone(135 - i * 6, z, 0.045, 0.2 * v, 'sine', 75);
    }
  },
};

// A dull thud for a press that didn't belong to a step.
const playThud = (r) => {
  // 1. Only when these sounds are on.
  const v = STEP_SOUND_VOLUMES[opt.sfx || 0];
  if (v)
    r.snd((t) => {
      tone(118, t, 0.13, 0.34 * v, 'sine', 62);
      noiseHit(t, 0.07, 0.3 * v, 240, 'lowpass');
    });
};

// Lets you hear the setting in the menu.
const playSoundExample = () => {
  // 1. Play a good step.
  if (ac && opt.sfx !== 3 && run) playHitSound({ streak: 3, heat: 0.7, pc: run.pc }, 2);
};

// The soft sound of a miss.
const playMissSound = (t) => {
  // 1. Only when these sounds are on.
  const v = STEP_SOUND_VOLUMES[opt.sfx || 0];
  if (!v) return;
  // 2. Two low notes that go down.
  const g = makeFilter('lowpass', 420, 0.7, out);
  tone(196, t, 0.17, 0.3 * v, 'triangle', 165, g);
  tone(156, t + 0.15, 0.3, 0.3 * v, 'triangle', 104, g);
};
