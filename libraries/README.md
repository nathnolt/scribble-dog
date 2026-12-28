# Libraries

Everything in this folder was made by other people. The version is part of the folder name.

| Folder | Version | What it does here | Licence | Where it comes from |
| --- | --- | --- | --- | --- |
| `libopenmpt-0.8.11` | 0.8.11 | Plays tracker music (.mod, .xm, .it, .s3m, ...) | BSD 3-Clause, the browser build is MIT | [libopenmpt](https://lib.openmpt.org), built for the browser in [chiptune3](https://github.com/DrSnuggles/chiptune) 0.8.11 on npm |
| `fluidr3mono-gm` | cut down for this game | The sounds of the instruments in MIDI songs | MIT | FluidR3 Mono GM, the sound bank of MuseScore 2 |

## libopenmpt-0.8.11

- `libopenmpt.js` is the JavaScript that starts the library. It is only published minified, so that is what you see here.
- `libopenmpt.wasm` is the library itself, as WebAssembly.

Both were taken out of the file `libopenmpt.worklet.js` of the npm package `chiptune3@0.8.11`, where the
WebAssembly is hidden inside the JavaScript as text. Here it is a file of its own, so that the build can compress it.

To use another version: put it in a folder with that version in the name, and change `LIBRARIES` at the top of
`build/build.js`.

## fluidr3mono-gm

`gm.bin` holds all 128 instruments and the drums in 1.1 MB. It was made from FluidR3 Mono GM by keeping only a few
notes of each instrument, at a lower sample rate, packed as 4 bits per sample (IMA ADPCM). The file is:

1. 4 bytes: the length of the list
2. the list, as JSON: `s` = sounds, `p` = the 128 instruments, `d` = drums
3. the packed sounds

`src/engine/instruments.js` reads it.
