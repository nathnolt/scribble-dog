# Scribble dog

A rhythm game for a dance pad, a keyboard or a phone. A doodled dog walks through a school notebook, to the
beat of any song. You help him: jump over the holes, dig up what is buried, pop the balloons and bark at the bees.

![The start page of Scribble dog](docs/start-page.gif)

**[▶ Play the game](PLAY-LINK-COMES-HERE)**

| | |
| --- | --- |
| ![Playing a song](docs/playing.png) | ![Playing really well](docs/playing-well.png) |
| Four arrows are enough | Play well, and the page starts to dance too |

## What is in it

- **Any song.** Drop an MP3, WAV, OGG or FLAC on the page. The game listens to it, finds the beat and makes the steps.
  It also plays MIDI files and tracker music (.mod, .xm, .it, .s3m).
- **67 songs and 24 tunes** come with it. All songs are public domain. The tunes are played by the game itself.
- **A career** that starts very easy and adds one new thing at a time, and **practice** for single things, such as
  eighth notes, doubles or footwork.
- **Steps that your feet can do.** The game walks through every song in thought before it chooses the arrows.
- **Made for a pad on the floor.** Every menu works with four arrows. Loose presses never cost anything.
- **My timing** explains after a song if you are early or late, and on what.
- **Your progress in a file**, to take it to another browser or website.
- **Song lab** shows why there is a step, or why not.

## How to play

| | Pad or keyboard | Phone |
| --- | --- | --- |
| Jump over a hole | ▲ | tap the top |
| Dig something up | ▼ | tap the bottom |
| Pop a balloon | ▶ | tap the right side |
| Bark at a bee | ◀ | tap the left side |

In the menu ▲ and ▼ move, ▶ chooses and ◀ goes back. Every button can be changed under Settings, Controls. An L-TEK
or another DDR style mat works as a game controller, or in its keyboard mode.

## Build it

You need [Node.js](https://nodejs.org) 22.2 or newer.

```
npm install
npm run build
npm start
```

Then open http://localhost:8000. The last command is a small web server; browsers don't let a page that was opened with
a double click read the songs.

| Command | What it does |
| --- | --- |
| `npm run build` | makes everything in `dist/` |
| `npm start` | lets you play `dist/web` on your own computer |
| `npm run check` | tells which functions still need a comment |

## What the build makes

| In `dist/` | For |
| --- | --- |
| `scribble-dog-itch.zip` | itch.io |
| `web/` | a website of your own, or a Neocities supporter account |
| `neocities-free/` | a free Neocities account |
| `desktop/` | downloading: the songs are in a folder, and it can stream more from the web |
| `scribble-dog.html` | downloading: everything in one file of 2.5 MB, the songs come from the web |

### Putting it on itch.io

1. Make a new project and choose **HTML** as the kind of project.
2. Upload `dist/scribble-dog-itch.zip` and tick **This file will be played in the browser**.
3. Tick **Mobile friendly**. The game has its own button for full screen.

The [limits of itch.io](https://itch.io/docs/creators/html5) are 1,000 files, 500 MB in total and 200 MB for one file.
The game has 73 files and 65 MB.

On itch.io the game is in a frame from another website. Safari then forgets what the game saved when it is closed, and a
browser that blocks third-party cookies saves nothing. The main menu then starts with **Play in its own tab**, where
saving works. Players can also save their progress in a file under Settings, My progress.

### Putting it on Neocities

Upload what is inside one of the two folders. Free accounts [don't accept](https://neocities.org/site_files/allowed_types)
MP3 and tracker files, so `neocities-free/` only has the MIDI songs and the built-in tunes. Players can still drop their
own music on the page.

## Where everything is

```
src/            the source code
  game/         the game itself
    base/         small helpers, settings, what the game is doing right now
    sound/        the way to the speakers, the built-in tunes, the band, sound effects
    songs/        where songs come from, loading them, their level
    rules/        the clock, what counts as a hit, the life bar, results
    dog/          choosing the steps, footwork, and drawing the dog and his notebook
    draw/         drawing helpers, camera, texts over the picture
    title/        the title screen
    menu/         all menus
    career/       the chapters of the career
    practice/     exercises, your own mix, "My timing"
    lab/          the song lab
    input/        keyboard, pads and touch
    main.js       draws one picture after another; here the game starts
  engine/       opens song files and finds the beat, in a second thread
  data/         the lists of songs
  files.json    in which order the files are put together
  index.html, style.css
libraries/      code and sounds made by others, with their version
music/          the songs
build/          the build
dist/           what the build made
```

Good places to start reading: `src/game/dog/game.js` (how the steps are chosen), `src/engine/beat_finder.js` (how the
beat is found) and `src/game/dog/frame.js` (how a picture is drawn).

### How the code is written

- Every file starts with a comment that says what it is for.
- Every function has a comment above it, and numbered steps inside:

  ```js
  // 1. First do this.
  // 2. Then do that.
  // 3.A When something is true.
  // 3.B When it is not.
  // 4. A larger step.
  // 4.1 A smaller part of it.
  ```

- The files are put together in one script, so there is no `import` or `export`. A function in one file can be used in
  every other file. That also means that a name can be used only once at the top level.
- A new file has to be added to `src/files.json`.
- Functions that run in the second thread (`src/engine/` and `sound/band.js`) are sent there as text. They can't use
  anything from outside.

## Thanks and licences

Made by nathnolt (idea, design and testing) and Claude (code, drawings, title songs and built-in tunes).

- The code is free to use under the [MIT licence](LICENSE).
- The songs in `music/` are public domain (CC0). [THIRD-PARTY-LICENSES.txt](THIRD-PARTY-LICENSES.txt) lists every song
  with its maker and where it was found.
- Tracker music is played by [libopenmpt](https://lib.openmpt.org) (BSD), in the browser build of
  [chiptune3](https://github.com/DrSnuggles/chiptune) by DrSnuggles (MIT).
- The instruments in MIDI songs are from FluidR3 Mono GM (MIT).

More about the libraries is in [libraries/README.md](libraries/README.md).
