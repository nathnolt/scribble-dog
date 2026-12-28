/*
  Music and copyright: which songs can be used in a video or a stream, and the
  two questions for new players.
*/

// Is this song free to use? 2 = yes, 1 = it says so but nobody checked, 0 = maybe not.
const freeToUse = (d) => (/^t\d/.test(d.key) ? 2 : { s: 2, n: 2, m: 2, l: 1 }[d.key.split('-')[0]] || 0);

// That answer in words.
const freeText = (d) => {
  // 1. Which words?
  const v = freeToUse(d);
  return v === 2
    ? `<p class="dim">Videos: yes, free for everyone.${d.page ? ` <a href="${safeText(d.page)}" target="_blank" rel="noopener">See the licence</a>` : ''}</p>`
    : v
      ? `<p class="dim">Videos: listed as public domain, but not checked one by one.${d.page ? ` <a href="${safeText(d.page)}" target="_blank" rel="noopener">See the licence</a>` : ''}</p>`
      : `<p class="dim">Videos: ${d.key[0] === 'o' || d.key[0] === 'x' ? 'only if you may use this song yourself.' : 'ask the artist first.'}</p>`;
};

// The labels for groups of songs.
const FREE_LABELS = ['Maybe copyright', 'Maybe copyright', 'No copyright'];

// The label of a group is that of its worst song.
const groupLabel = (l) => l.reduce((m, d) => min(m, d.lv !== undefined ? 2 : freeToUse(d)), 2);

// The setting in words.
const FREE_SETTING = ["All songs, I don't care", 'Only free songs, I want to make a video'];

// Changes the setting.
const setFreeOnly = (v) => {
  // 1. Save it, and remember that we asked.
  opt.vid = v;
  saveSettings();
  save('vidq', 1);
};

// Tells what changed.
const tellFreeOnly = () =>
  toast(
    opt.vid ? 'Now you only see free music. “No copyright” is the safest choice' : 'All music is there',
    4500,
  );

// The menu that asks which songs you want to see. `first` is for new players.
const freeSongsMenu = (first) => ({
  t: 'Which songs?',
  sub: first ? 'You can change this later in Settings' : 'For videos and streams',
  vq: 1,
  first,
  i: first ? 0 : opt.vid ? 1 : 0,
  L: () =>
    [0, 1].map((v) => ({
      h: v ? 'Only free songs' : 'All songs',
      s: v ? 'I want to make a video or stream' : "I don't care about that",
      v: !first && !!opt.vid === !!v ? '✓' : '',
      go: () => {
        // 1. Save the answer.
        setFreeOnly(v);
        // 2. A new player: on to the next question.
        if (first) {
          save('tutq', 1);
          menus.pop();
          openMenu(tutorialMenu());
          return;
        }
        // 3. From the settings: go back.
        if (menus.length > 1) goBack();
        tellFreeOnly();
      },
      info: v
        ? 'Hides music that belongs to someone: The Mod Archive and Audius. Every group of songs gets a label: No copyright, or Maybe copyright. Your own files stay under Your music, but not in Random and Search. YouTube can still make a mistake: then dispute the claim with the link on the card of the song.'
        : 'You see everything, without labels. The card of a song still says if you may use it in a video.',
    })),
});

// The second question for new players: the tutorial.
const tutorialMenu = () => ({
  t: 'Do you want to play the tutorial?',
  first: 1,
  vq: 1,
  i: 0,
  L: () => [
    {
      h: 'Yes',
      s: 'Learn the 10 moves in about 2 minutes',
      go: () =>
        playSong(3, 'prac').then(() => {
          // 1. Yes: it has started, so don't ask again.
          if (mode === 'play') {
            save('tutq', 0);
            menus.pop();
          }
        }),
    },
    {
      h: 'I already know how to play',
      s: 'It is also in the main menu',
      act: 1,
      v: '▶',
      go: () => {
        // 1. No: don't ask again.
        save('tutq', 0);
        goBack();
      },
    },
  ],
});

// The menu item in the settings.
const freeSongsItem = () => ({
  h: 'Songs for videos',
  s: FREE_SETTING[opt.vid ? 1 : 0],
  v: opt.vid ? 'Free only' : 'All',
  go: () => openMenu(freeSongsMenu()),
});

// The line below the list that explains the label.
function showLabelHint(s) {
  // 1. Only when there are labels.
  const on = !!opt.vid && s.X.some((x) => x.vid !== undefined);
  const e = $('leg');
  e.hidden = !on;
  if (on) e.textContent = 'No copyright: fine to use in a video';
}
