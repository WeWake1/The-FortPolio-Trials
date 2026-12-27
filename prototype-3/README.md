# One red light

Vivek Patel's site, third prototype. You are stuck at a red light in Bengaluru, for exactly as long as the light takes: 120 seconds. Do what everyone does.

It is best seen once before reading any further. **What happens is described at the bottom, under "Spoilers".**

## Run it

```
npm install
npm run dev            # http://localhost:5193
npm run build          # makes dist/, which can go on any web host
npm run preview        # http://localhost:5194, the built version
```

Add `?quality=low`, `medium` or `high` to the address to override the guess about the visitor's computer. For link previews to show their picture, build with `SITE_URL=https://the-address` (Vercel does this by itself).

Keys: space, enter or a click honks. `1` to `8` ask one of the eight to join in. Hands off is fine too: everything happens by itself in the end.

## Change it

| What | Where |
|---|---|
| The line about you, links, the fine | [index.html](index.html) |
| Captions, and when anything happens | `score()` in [src/show/show.ts](src/show/show.ts) |
| Where the camera is | `frame()` in the same file, and in [src/show/leave.ts](src/show/leave.ts) after the light changes |
| The tune, who plays what, number plates | [src/song.ts](src/song.ts) |
| How loud each part is | [src/sound/mix.ts](src/sound/mix.ts) |
| Every sound | [src/sound/synth.ts](src/sound/synth.ts) |
| Which notes the solo picks | [src/show/solo.ts](src/show/solo.ts) |
| The four signs over the road | `FACES` in [src/world/signs.ts](src/world/signs.ts) |
| Shop names, posters, the truck, number plates | [tools/art/atlas.html](tools/art/atlas.html), then `node tools/atlas.mjs` |
| Colours of the vehicles | `COLORS` in [src/world/traffic.ts](src/world/traffic.ts) |
| Colours and type on the page | [src/style.css](src/style.css) |

## How it works

- **Clock.** Everything runs on the song: 120 beats a minute, 60 bars of two seconds, so the countdown on the signal drops by one every two beats. The song is written down once, in `src/song.ts`. The synth plays it, and every hop, flash, puff of smoke and camera move is worked out from the same numbers.
- **Sound.** No recordings. Horns, engines, air brakes, a cow, drums, brass and guitars are calculated in workers while the page loads.
- **Picture.** three.js with hand-written materials and its own lens in [src/gfx/pipeline.ts](src/gfx/pipeline.ts): focus, shutter, glow, grain, and long exposure. All 2,496 vehicles are there from the first second (fewer on the lowest setting). If frames come late, it draws fewer pixels.
- **Light.** What shines is drawn into a picture of the ground seen from above, and everything that is lit reads that picture. Lamps are drawn after the lens, each with its own blur.
- **Models.** Built by scripts in [blender](blender/) and packed into `public/city/models.bin`. To change the auto: `blender -b -P blender/auto.py`, then `python blender/pack.py`. The files in between are not kept in git, so in a fresh clone first run all seven once: `auto.py`, `big.py`, `cars.py`, `folk.py`, `guitar.py`, `people.py` and `two.py`. `guitar.py` reads the guitar of prototype 2, `../blender/guitar.blend`.
- **Streets.** Laid out by [tools/plan.py](tools/plan.py).

## Check it

With `npm run dev` running:

```
node tools/look.mjs out a="at(20)" b="at(70)"         # pictures of any second of the show, as fast as they can be drawn
node tools/page.mjs out 1280x720 live start click:#horn at:20 twenty    # the real page in real time, step by step
node tools/page.mjs out 390x844 touch live start tap:195,700            # the same as a phone
node tools/record.mjs show.wav 1920x1080 mash         # the whole show: what is heard, and how long each frame took
python tools/levels.py show.wav show.png              # how loud each part is, and whether anything clips
node tools/listen.mjs out moo tweet                   # writes single sounds to files; python tools/see.py draws them
python tools/sheet.py all.jpg 3 out/*.jpg             # puts pictures side by side
node tools/og.mjs                                     # retakes the picture for shared links
```

Put `BASE=http://localhost:5194/` in front of `page.mjs` or `record.mjs` to test the built version. `page.mjs` also takes `CALM=1` to ask for less motion, `PLAIN=1` to see the page without WebGL, and `FOX=1` to use Firefox instead of Chrome.

Without WebGL 2 the page is plain text with a picture. If the visitor's computer asks for less motion, the flights become a series of still views with a short dip to black between them, and nothing shakes or flickers.

Type: [Shrikhand](https://github.com/jonpinhorn/shrikhand) and [Baloo Tamma 2](https://github.com/EkType/Baloo2), SIL Open Font License.

---

## Spoilers

1. **Two kinds of jam.** The first honk sets everybody off. A policeman has had enough, takes out a baton, and conducts. Motorcycle: kick drum. City bus: snare, by air brake. Truck: bass. Cow: cowbell. Auto: rhythm guitar. Pothole: floor tom. Taxi: horn section. Delivery scooter: the hook.
2. **Power cut.** The camera has been rising. When the lights come back it is high enough to see that the whole jam is a red electric guitar: brake lights for the body, headlights for the pickguard, an empty road for the neck, fairy lights for the frets, pink trees for the inlays, a metro line for the nut, six towers for the tuners.
3. **It works.** Drag across the strings. At 40 seconds left there is a solo, and every key is the right one. Play it hard and the signal waits: eight more bars, up to three times.
4. **Green.** 2,495 vehicles drain up the six strings. One auto, with a red guitar on its back, does not start at once. Then it does, and drives the length of the neck alone, playing a last tune on the frets.
5. **The road is yours.** The strings still work, and somebody in town still has fireworks. "Wait for the next red light" starts it again.

The plates are the open strings in hertz (KA 00 E 0082, A 0110, D 0147, G 0196, …) and one cow.
