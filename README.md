# One note

Vivek Patel's site. You pluck the low E on a red guitar, time nearly stops, and scrolling carries you along with the note: string, magnets, copper coil, cable, valves, speaker, air, and back to the string. Then time lets go and you play the solo by mashing the keyboard.

The first version of the site, with the projects, is kept whole in [prototype-1](prototype-1/).

## Run it

```
npm install
npm run dev            # http://localhost:5190
npm run build          # makes dist/, which can go on any web host
npm run preview        # http://localhost:5191, the built version
npm run prototype-1    # http://localhost:5181, the old site (run npm install inside prototype-1 once)
```

Add `?quality=low`, `medium` or `high` to the address to override the guess about the visitor's computer.

## Change it

| What | Where |
|---|---|
| Any words, links, the line about you | [index.html](index.html) |
| When a caption shows | `data-at` in index.html: the two numbers are places on the timeline |
| The timeline, camera and lighting of the journey | [src/film.ts](src/film.ts) |
| The concert: lamps, cameras, the explosion | [src/show.ts](src/show.ts) |
| Which notes the solo picks | [src/solo.ts](src/solo.ts) |
| Every sound, including the band | [src/sound/synth.ts](src/sound/synth.ts) |
| How long mashing takes to reach 11 | `.115` in `note()`, [src/main.ts](src/main.ts) |
| Guitar colour | `paint` in [src/gfx/materials.ts](src/gfx/materials.ts) |
| Colours and type on the page | [src/style.css](src/style.css) |

## How it works

- **Picture.** three.js, with its own lens in [src/gfx/pipeline.ts](src/gfx/pipeline.ts): depth of field, motion blur, glow, grain, and shock waves that bend the picture. If frames come late, it draws fewer pixels.
- **String.** The bend that splits into two corners is the real solution for a plucked string, worked out on the graphics card.
- **Clock.** The figures come from the guitar: 107 m/s along the string, two thirds of the speed of light in the cable, 343 m/s through the air.
- **Sound.** No recordings. Strings, amps, drums and crowd are calculated in a worker when the page opens. `node tools/listen.mjs <folder>` writes them out as WAV files.
- **Models.** Built by scripts in [blender](blender/): `build_guitar.py` (363 parts) and `build_rig.py` (amps, valves, speaker, lamps, sign). `npm run model` compresses the guitar.

## Check it

With `npm run dev` running:

```
node tools/walk.mjs out 1280x720               # goes through the whole site, checks each step, takes pictures
node tools/walk.mjs out 390x780 touch          # the same as a phone
node tools/ears.mjs                            # how loud each part is, and whether it clips
node tools/reel.mjs sheet.jpg 960x540 1 4 8    # a contact sheet of moments on the timeline
node tools/og.mjs                              # retakes the picture for shared links
```

Put `BASE=http://localhost:5191/` in front of `walk.mjs` or `ears.mjs` to test the built version.

Type: [Grenze Gotisch](https://github.com/Omnibus-Type/Grenze-Gotisch), SIL Open Font License.
