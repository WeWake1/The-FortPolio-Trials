# One guitar, five shapes

Vivek Patel's portfolio. An Ibanez GRX40 comes apart into 369 pieces, and the same pieces rebuild themselves as a pallet, a conveyor belt, a face, a vault door and a plane. No piece is added, left out or resized in any shape. `npm run poses` stops with an error if that is ever untrue.

## Run it

```
npm install
npm run dev        # http://localhost:5190
npm run build      # checks the types and writes dist/
npm run preview    # serves dist/ on http://localhost:5191
```

`dist/` is plain files, so any static host will do. On Vercel, import the repository and keep the defaults. On other hosts, build with `SITE_URL=https://your.address` set, or link previews will not find their picture.

## Change it

| To change | Go to |
| --- | --- |
| The words in a section | `index.html` |
| **Flight AI, which has no write-up yet** | the TODO in `index.html` |
| Quick view | `quick/index.html` |
| The resume | replace `public/resume.pdf` |
| The guitar's colour | `FINISH` in `src/settings.ts`: `MLB` blue, `CA` red, `MGN` green, `BKN` black. Try one first with `?finish=CA` in the address |
| The order of projects for each visitor | `ORDER` in `src/settings.ts` |
| The words on the wall | `data-wall` in `index.html`. A `\|` leaves a gap for the shape |
| Where the camera stands | `src/scenes.ts` |
| What a shape does when someone plays with it | `src/acts/` |
| The name on the headstock | `text_mesh("VIVEK", ...)` in `blender/build_guitar.py`, then rebuild the guitar |

After changing the colour, a shape or the words on the wall, run `npm run stills` while the dev server is running. It retakes the pictures for link previews and for browsers without 3D.

## Check it

`npm run check` drives the site in Chrome while the dev server is running: controls, tuning, the flight, touch, reduced motion, the plain pages, and the layout on four screen sizes. It takes a minute or two. `node tools/check.mjs layout 1366x640` tests any other size, and `node tools/check.mjs speed` measures the frame time.

## Rebuild the guitar

This needs Blender 5.1, and Python with numpy and OpenCV.

```
blender -b -P blender/build_guitar.py    # models all the parts
npm run model                            # compresses them into public/model
npm run poses                            # works out where each part goes in each shape
```

Open `blender/guitar.blend` to look at the model itself. The three commands always give the same result, so a rebuild only changes what you changed.

## How it works

- Scrolling is the timeline. Each section holds still while its shape is on show, and the stretch between two sections is the flight between two shapes. `src/scroll.ts` turns the scroll position into a place on that timeline.
- `src/director.ts` places the camera. It measures the space that the text and controls leave free and fits the shape and the lettering into it.
- `src/stage/` draws the room, the parts, the strings and the light. `choreo.ts` moves the parts from one shape to the next.
- `src/audio.ts` makes every sound in the browser. There are no recordings.
- `src/ui/dock.ts` is the control plate. Its knobs and switch are ordinary form controls, so they work from the keyboard.
- Slow machines get fewer pixels and simpler shadows by themselves. Without WebGL, or if the 3D fails to load, the same page appears as plain text and pictures.

## Credits

- Typefaces: Saira and Saira Stencil One, SIL Open Font License 1.1.
- Code: three.js (MIT), postprocessing (Zlib), N8AO (CC0).
- The face takes its light and shade from Blender's CC0 "Planar Head". It is nobody in particular.
- The guitar's outlines were traced from Ibanez's product photo, which is not in this project. Ibanez is a trademark of Hoshino Gakki. This site is not connected with them, and the headstock carries Vivek's name instead of their logo.
