/*
  One picture of the game. drawDog() is called for every picture and calls all
  the parts, from the back to the front. Values that several parts need are
  worked out once and kept in `pic`:

    pic.r, pic.b, pic.s     the run, the beat we are on, and what we remember (r.s)
    pic.time, pic.dt        the time now, and how long the last picture took
    pic.dance               the beat for the animations; runs on smoothly between songs
    pic.speed               how many pixels the page moves in one beat
    pic.walked              how far the dog has walked, in pixels
    pic.wave                how much the page waves (0 to 1)
    pic.trip                how colourful the page is (0 = blue pen on white paper)
    pic.hurt                how scratched the dog is (0 to 1)
    pic.colour              where we are in the rainbow
    pic.pulse               1 on the beat, then down to 0
    pic.calm                makes the movement smaller in calm mode
    pic.lift                how much the hills jump up on the beat
    pic.body                where the dog is and how he stands (see move.js)
    pic.move ...            the move he is doing: which one, how far, and what kind
*/

// The values for this picture, see the list above.
const pic = {};

// Draws one picture: run r at beat b.
function drawDog(r, b) {
  // 1. Work out what all parts need.
  setUpFrame(r, b);
  // 2. The back: paper, scenery and sun.
  drawPaper();
  sunMood(r);
  drawScenery(r, b);
  drawSun(r);
  // 3. The road and what is on it.
  drawRoad(r, b);
  drawThings(r, b);
  // 4. The dog.
  moveDog(r, b);
  drawDogBody(r);
  // 5. And what flies around, in front of everything.
  drawBits(r, b);
}

// Works out everything in `pic` for this picture.
function setUpFrame(r, b) {
  pic.r = r;
  pic.b = b;
  // 1. The run, the time, and how far the wobble of the pen is (it changes 2.5 times per second).
  pic.s = r.s;
  pic.time = now();
  pic.redraw = Math.floor(pic.time * 2.5);
  pic.redrawStep = smoothStep(pic.time * 2.5 - pic.redraw);
  pic.s.fx ||= [];
  // 2. The speed of the page changes slowly when one song flows into the next.
  if (pic.s.pz) {
    const t = (b - pic.s.pz.b) * r.spb;
    pic.s.px = pic.s.pz.p1 + (pic.s.pz.p0 - pic.s.pz.p1) * Math.exp(-max(0, t) * pic.s.pz.k);
    if (t * pic.s.pz.k > 9) {
      pic.s.px = pic.s.pz.p1;
      pic.s.pz = 0;
    }
  }
  // 3. The same for the dance: slide back to whole beats.
  if (r.sb) {
    const e = Math.round(r.sb / 2) * 2;
    const d = e - r.sb;
    r.sb = abs(d) < 0.004 ? e : r.sb + clamp(d * 0.03, -0.012, 0.012);
  }
  // 4. How far the page moves in a beat, and how far we have walked.
  pic.speed = (pic.s.px || 470) * r.spb;
  pic.walked = walkedPixels(r, b);
  // 5. The dance never jumps, also when the song does.
  pic.dance = b + (r.sb || 0);
  const dQ = clamp(pic.dance - (pic.s.lq ?? pic.dance), -0.2, 2);
  pic.s.lq = pic.dance;
  pic.s.od = (pic.s.od ?? pic.dance * pic.speed) + dQ * pic.speed;
  pic.s.lph =
    (pic.s.lph ?? ((pic.s.px || 470) / 470) * pic.dance * PI * 2) + ((pic.s.px || 470) / 470) * dQ * PI * 2;
  // 6. From where new things come into the picture.
  pic.s.edge = X1 - DOG_X + 300;
  // 7. How wild is it? lag() lets a value follow another one slowly.
  const heat = r.dead ? 0 : min(opt.calm ? 0.35 : 1, r.heat || 0);
  const lag = (k, to, up, dn) =>
    (pic.s[k] = (pic.s[k] || 0) + (to - (pic.s[k] || 0)) * (to > (pic.s[k] || 0) ? up : dn));
  // 8. The page waves more, gets colours, and the dog gets scratches.
  pic.wave = lag('wv', heat ** 0.7, 0.03, 0.05);
  pic.trip = lag('trip', clamp((heat - 0.42) / 0.58) ** 1.35, 0.02, 0.07);
  pic.hurt = lag('dm', (r.dmg || 0) / 5, 0.08, 0.08);
  // 9. The rainbow, and the pulse of the beat.
  pic.colour = pic.dance * 13;
  pic.pulse = (1 - (((b % 1) + 1) % 1)) ** 2;
  // 10. Forget ripples that are over.
  pic.s.rip = (pic.s.rip || []).filter((q) => pic.time - q.t < 1.5);
  // 11. The table with the ripples has to be made again.
  pic.waveTable = pic.s.rwT ||= new Float32Array(1600);
  pic.waveTable.fill(9e9);
  pic.calm = opt.calm ? 0.4 : 1;
  // 12. The hills jump a bit on the beat.
  pic.lift = 30 * pic.wave * pic.pulse;
  pic.wobble = 0;
}
