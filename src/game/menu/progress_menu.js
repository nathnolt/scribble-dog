/*
  "My progress": save everything in a small file, and read it back in another
  browser or on another website.

  This is needed because a browser can forget what the game saves. On itch.io the
  game is in a frame from another website: Safari then forgets everything when it
  is closed, and a browser that blocks third-party cookies saves nothing at all.
*/

// What goes in the file: scores, career, lessons, own mixes, settings, buttons, timing and marks of the song lab.
// Not the search key of The Mod Archive (that is personal), and not the list of recent songs.
const PROGRESS_NAMES = [
  'best2', 'career2', 'taught', 'own', 'combo', 'opt', 'keys', 'soff', 'tim', 'marks', 'vidq', 'tutq', 'twice',
  'taphint',
];

// Is the game in a frame on the page of someone else?
const IN_FRAME = window.self !== window.top;

// Is this Safari, or another browser on an iPhone or iPad? Those all work like Safari.
const IS_SAFARI =
  /iPhone|iPad|CriOS|FxiOS/.test(navigator.userAgent) ||
  (/Safari/.test(navigator.userAgent) && !/Chrome|Chromium|Android/.test(navigator.userAgent));

// Will the browser forget everything when it is closed?
const WILL_FORGET = !canSave || (IN_FRAME && IS_SAFARI);

// Makes the file and gives it to the player.
function saveProgress() {
  // 1. Collect everything that was saved.
  const data = {};
  for (const k of PROGRESS_NAMES) {
    const v = load(k, null);
    if (v !== null) data[k] = v;
  }
  // 2. Make a file of it, and press a link that downloads it.
  const file = new Blob([JSON.stringify({ game: 'scribble-dog', version: 1, data }, null, 1)], {
    type: 'application/json',
  });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = 'scribble-dog-progress.json';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 60000);
  // 3. Tell it.
  toast('Your progress is in the file scribble-dog-progress.json', 5000);
}

// Lets the player choose a file.
function chooseProgressFile() {
  // 1. A file button that is only there for this moment.
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json,application/json';
  // 2. A file was chosen: read it.
  input.onchange = async () => {
    const data = await readProgress(input.files[0]);
    if (data) openMenu(useProgressMenu(data));
    else toast('That is not a progress file of Scribble dog', 5000);
  };
  input.click();
}

// Reads a file, and gives back what is in it, or nothing when it is another kind of file.
async function readProgress(file) {
  try {
    // 1.A Only what we know, and only when it has the right shape.
    const all = JSON.parse(await file.text());
    if (all.game !== 'scribble-dog' || !all.data || typeof all.data !== 'object') return null;
    const data = {};
    for (const k of PROGRESS_NAMES) {
      const v = all.data[k];
      // 1.A.1 A list stays a list, an object stays an object, and the rest are numbers.
      const good =
        k === 'tim' || k === 'combo'
          ? Array.isArray(v)
          : /^(vidq|tutq|twice|taphint)$/.test(k)
            ? typeof v === 'number'
            : v && typeof v === 'object' && !Array.isArray(v);
      if (good) data[k] = v;
    }
    return Object.keys(data).length ? data : null;
  } catch {
    // 1.B It could not be read.
    return null;
  }
}

// The question before a file is used.
const useProgressMenu = (data) => ({
  t: 'Use this file?',
  sub: `${data.career2?.done?.filter(Boolean).length || 0} career steps, ${Object.keys(data.best2 || {}).length} best scores`,
  still: 1,
  L: () => [
    { h: 'No, keep what I have', s: 'Nothing changes', go: goBack },
    {
      h: 'Yes, use the file',
      s: 'It replaces the progress in this browser',
      act: 1,
      go: () => {
        // 1. Save it all, and start the game again.
        for (const k in data) save(k, data[k]);
        location.reload();
      },
    },
  ],
});

// What to tell next to the menu.
function progressCard() {
  // 1. Nothing is wrong.
  if (!WILL_FORGET) {
    return '<h2>My progress</h2><p>This browser remembers your progress by itself. Use a file to take it to another browser or website.</p>';
  }
  // 2. The browser will forget.
  return `<h2>My progress</h2><p>${
    canSave
      ? 'Here, this browser forgets everything when you close it.'
      : 'Here, this browser forgets everything when you close the page, because it blocks third-party cookies.'
  } Save a file before you go, and load it the next time.</p>`;
}

// On itch.io the same game can also be opened without the frame. There the browser remembers everything, also when
// it blocks third-party cookies.
const CAN_OPEN_TAB = IN_FRAME && /\.itch\.zone$/.test(location.hostname);

// The menu item for that.
const ownTabItem = () => ({
  h: 'Play in its own tab',
  s: WILL_FORGET ? 'There your progress is saved. Here it is not' : 'The same game, without the page around it',
  act: 1,
  go: () => {
    // 1. When the browser stops it, show the address.
    if (!window.open(location.href, '_blank')) toast('Open this page yourself: ' + location.href, 12000);
  },
});

// The menu "My progress".
const progressMenu = () => ({
  t: 'My progress',
  sub: 'Settings',
  card: progressCard,
  L: () => [
    { h: 'Save to a file', s: 'Career, scores, settings and buttons', act: 1, go: saveProgress },
    { h: 'Load from a file', s: 'Asks before it changes anything', act: 1, go: chooseProgressFile },
    ...(CAN_OPEN_TAB ? [ownTabItem()] : []),
  ],
});

// The menu item in the settings.
const progressItem = () => ({
  h: 'My progress',
  s: WILL_FORGET ? 'This browser forgets it. Save it to a file' : 'Save it to a file, or load one',
  go: () => openMenu(progressMenu()),
});

// Warns once per visit when the browser will forget everything.
function warnAboutForgetting() {
  // 1. Only in the main menu, so that it never stands in the way.
  if (WILL_FORGET && mode === 'levels' && topMenu()?.home) {
    toast(
      CAN_OPEN_TAB
        ? 'Your progress is not saved here. Pick “Play in its own tab”, there it is'
        : 'This browser forgets your progress when you close it. See Settings, My progress',
      8000,
    );
  }
}
