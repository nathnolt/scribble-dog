/*
  What the game is doing right now. `mode` is the screen we are on ("menu",
  "play", ...), `run` is the song that is being played (see rules/run.js).
*/

// Which screen we are on, and a few things that belong to it.
let mode = 'menu';
let cur = 0;
let run = null;
let lock = 0;
let paused = false;

// When each arrow was last pressed, for the light on the pad picture.
const flash = [-9, -9, -9, -9];

// The time in seconds, for animations. The music has its own clock (see rules/clock.js).
const now = () => performance.now() / 1000;
