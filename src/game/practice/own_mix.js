/*
  "My own" difficulty: the player decides which notes there are, how many, how
  many doubles, and what the feet do. It is saved for each song.
*/

// The names of the choices.
const OWN_NOTES = [
  'Half notes', 'Quarter notes', 'A few eighths', 'Eighth notes', 'A few sixteenths', 'Sixteenth notes',
];
const OWN_NOTES_HINT = [
  'Every other beat', 'Only on the beat', 'Now and then between two beats', 'Between the beats as well',
  'Some very quick ones', 'As quick as the song goes',
];
const OWN_DOUBLES = ['None', 'A few', 'Some', 'Many', 'Very many'];

// Which part of all steps is a double.
const OWN_DOUBLES_SHARE = [0, 0.04, 0.08, 0.14, 0.22];
const OWN_FEET_HINT = [
  'Your feet stay close, and wait where they are after a double',
  'You turn sideways now and then',
  'With crossed legs, and moves away from a double',
];

// Where a new player starts, and what is saved.
const OWN_START = { q: 2, a: 2, d: 1, f: 0 };
const ownMixes = load('own', {});

// The name under which a song is saved.
const ownKey = (song, lv) => (song ? song.sid : 't' + lv);

// The mix of a song; a new song starts with the last mix.
const ownMix = (k) => ({ ...OWN_START, ...ownMixes.def, ...ownMixes[k] });

// The mix as a short text.
const ownId = (o) => [o.q, o.a, o.d, o.f].join('.');

// Changes and saves the mix of a song.
function saveOwnMix(k, o) {
  // 1. Change it, and save.
  ownMixes[k] = { ...ownMix(k), ...o };
  save('own', ownMixes);
}
