/*
  The smallest building blocks, used by every other file: finding things on the
  page, the canvas, short maths helpers, the names of the four arrows and the
  few colours of the drawing style.
*/

// Finds an element on the page by its id.
const $ = (i) => document.getElementById(i);

// The one canvas the whole game is drawn on. `C` is the context that is being drawn on right now; it
// is swapped for a moment when something is drawn on a hidden sheet.
const canvas = $('cv');
const C0 = canvas.getContext('2d');
let C = C0;

// Short names for the maths functions that are used everywhere.
const PI = Math.PI;
const sin = Math.sin;
const cos = Math.cos;
const abs = Math.abs;
const min = Math.min;
const max = Math.max;

// Keeps x between a and b (0 and 1 when they are left out).
const clamp = (x, a = 0, b = 1) => max(a, min(b, x));

// Goes from a to b; u says how far (0 = a, 1 = b).
const mix = (a, b, u) => a + (b - a) * u;

// Turns an even 0..1 movement into one that starts fast and ends softly.
const ease = (u) => 1 - (1 - clamp(u)) ** 3;

// The arrows, in the order that dance mats use. ANY means "whichever arrow", JUMP means "two at the
// same time".
const L = 0;
const D = 1;
const U = 2;
const R = 3;
const ANY = 4;
const JUMP = 5;
const DIR = { L, D, U, R };

// Colours: red for left and right, blue for up and down, ink for the lines.
const RED = '#ff3d5e';
const BLUE = '#2f8bff';
const INK = '#2a1a22';

// The colour that belongs to an arrow.
const arrowColour = (d) => (d === L || d === R ? RED : d < 4 ? BLUE : '#fff');
