// The tune, written down once. The synth plays it and the city moves to it, so the two can never drift apart.

/** 120 beats a minute: the countdown on the signal drops by one every two beats, and a bar lasts two seconds. */
export const BEAT = .5, BAR = 2, STEP = .125, LOOP = 4;
/** where the off sixteenths fall between their neighbours; .5 would be a machine */
const SWING = .56;
/** seconds from the start of the loop to sixteenth `s` */
export const when = (s: number) => { const w = Math.floor(s / 2) * 2, k = s - w; return (w + (k <= 1 ? k * 2 * SWING : 2 * SWING + (k - 1) * 2 * (1 - SWING))) * STEP; };
export const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

/** sixteenth in the four-bar loop, how many sixteenths long, how hard, and which note if it has one */
export interface Hit { s: number; len: number; v: number; m?: number }
/** x strong, o softer, . nothing; one character for a sixteenth */
const beats = (rows: string, len = 1): Hit[] => [...rows.replace(/[\s|]/g, '')].flatMap((c, s) => c === '.' ? [] : [{ s, len, v: c === 'x' ? 1 : c === 'o' ? .62 : .35 }]);
/** [sixteenth in the bar, length, note] for each bar */
const notes = (bars: [number, number, number][][], v = 1): Hit[] => bars.flatMap((b, i) => b.map(([s, len, m]) => ({ s: i * 16 + s, len, v, m })));

const E2 = 40, G2 = 43, A2 = 45, B2 = 47, C3 = 48, D3 = 50, B4 = 71, A4 = 69, G4 = 67, D5 = 74, E5 = 76, G5 = 79, D2 = 38;
/** The hook. Everything else is there to hold it up. */
export const HOOK = notes([[[0, 3, B4], [3, 3, B4], [6, 2, D5], [8, 3, E5], [11, 3, D5], [14, 2, B4]], [[0, 3, A4], [3, 3, A4], [6, 2, B4], [8, 6, A4]], [[0, 3, B4], [3, 3, B4], [6, 2, D5], [8, 3, E5], [11, 3, G5], [14, 2, E5]], [[0, 3, D5], [3, 3, B4], [6, 2, A4], [8, 8, G4]]]);
/** a third above it, or whatever fits the chord better */
export const ABOVE = HOOK.map((h) => ({ ...h, m: ({ [B4]: D5, [D5]: h.s >= 48 ? G5 : 78, [E5]: G5, [A4]: 72, [G4]: B4, [G5]: 83 } as Record<number, number>)[h.m!] }));

export type Member = 'bullet' | 'bus' | 'truck' | 'auto' | 'cow' | 'taxi' | 'scooter' | 'pothole';
/** who plays what while the camera is still in the street */
export const PARTS: Record<Member | 'tick' | 'whistle', Hit[]> = {
  tick: beats('x.o.x.o.x.o.x.o. | x.o.x.o.x.o.x.oo | x.o.x.o.x.o.x.o. | x.o.x.o.x.oox.oo'),
  bullet: beats('x...x...x...x..o | x...x...x...x... | x...x...x...x..o | x...x...x..ox.o.'),
  bus: beats('....x.......x... | ....x.......x..o | ....x.......x... | ....x..o....x...', 2),
  pothole: beats('x............... | x.....x.....x... | x............... | x.....x.....x.x.', 3),
  // the clave, for one cow
  cow: beats('x..x..x...x.x... | x..x..x...x.x... | x..x..x...x.x... | x..x..x...x.x.xx', 2),
  truck: notes([[[0, 3, E2], [3, 3, E2], [6, 2, G2], [8, 3, A2], [11, 3, G2], [14, 2, E2]], [[0, 3, E2], [3, 3, E2], [6, 2, G2], [8, 3, B2], [11, 3, A2], [14, 2, D2]], [[0, 3, E2], [3, 3, E2], [6, 2, G2], [8, 3, A2], [11, 3, G2], [14, 2, E2]], [[0, 3, E2], [3, 3, E2], [6, 2, G2], [8, 3, B2], [11, 3, D3], [14, 2, B2]]]),
  // an auto idles in sixteenths anyway
  auto: beats('x-ox-ox-x-ox-ox- | x-ox-ox-x-ox-ox- | x-ox-ox-x-ox-ox- | x-ox-ox-x-oxooxx').map((h) => ({ ...h, m: h.s >= 60 ? (h.s < 62 ? G2 : A2) : E2 })),
  taxi: notes([[[14, 1.4, G4]], [[8, 1.6, G4], [11, 1.4, G4], [12, 2.6, A4]], [[14, 1.4, G4]], [[8, 1.6, B4], [11, 1.4, B4], [12, 3, A4]]]),
  scooter: HOOK,
  whistle: beats('................ | ................ | ................ | x.x.x.o.x.x.....', 1),
};

/** From the sky: one chord a bar. G, D, E minor, C. */
export const ROOTS = [G2, D3, E2, C3], CHORDS = ['G', 'D', 'Em', 'C'];
/** how a hand would hold each of them, low E string first; -1 is a string left alone */
export const SHAPES = [[3, 2, 0, 0, 0, 3], [-1, 5, 7, 7, 7, 5], [0, 2, 2, 0, 0, 0], [-1, 3, 2, 0, 1, 0]];
export const OPEN = [40, 45, 50, 55, 59, 64];
export const FULL = {
  kick: beats('x.....x.x.....x. | x.....x.x..x.... | x.....x.x.....x. | x.....x.x.x.....'),
  snare: beats('....x.......x... | ....x.......x... | ....x.......x... | ....x.......x.xx'),
  hat: beats('x.o.x.o.x.o.x.o. | x.o.x.o.x.o.x.o. | x.o.x.o.x.o.x.o. | x.o.x.o.x.o.o...'),
  /** the wedding drum: a deep side and a sharp side */
  dhol: beats('x.....x...x...x. | x.....x...x.x... | x.....x...x...x. | x.....x...x.x.x.'), stick: beats('..xo..xo.oxo..xo | ..xo..xo.oxoxoxo | ..xo..xo.oxo..xo | ..xo..xooxoxxoxo'),
  chug: beats('x..x..x.x..x..x. | x..x..x.x..x..x. | x..x..x.x..x..x. | x..x..x.x..x..x.').map((h) => ({ ...h, len: [3, 3, 2, 3, 3, 2][[0, 3, 6, 8, 11, 14].indexOf(h.s % 16)] })),
  stab: beats('................ | ..........x.x... | ................ | ........x..x..x.', 2),
};

/** How the two minutes are spent, in bars. */
export const ACT = { chaos: 0, whistle: 1, count: 2, groove: 3, join: 4, full: 24, rise: 28, moo: 31.25, sky: 32, solo: 40, all: 48, last: 56, green: 60 };
/** the order they come in if nobody asks them to, and it is the order that sounds best */
export const ORDER: Member[] = ['bullet', 'bus', 'truck', 'cow', 'auto', 'pothole', 'taxi', 'scooter'];
/** plates are frequencies: the open strings in hertz, and one cow */
export const CREW: Record<Member, { plate: string; name: string; part: string }> = {
  bullet: { plate: 'KA 00 A 0440', name: 'Motorcycle', part: 'kick drum' }, bus: { plate: 'KA 00 E 0082', name: 'City bus', part: 'snare, by air brake' }, truck: { plate: 'KA 00 E 0041', name: 'Truck', part: 'bass' }, cow: { plate: 'KA 00 MOO 1', name: 'Cow', part: 'cowbell, obviously' },
  auto: { plate: 'KA 00 G 0196', name: 'Auto', part: 'rhythm guitar' }, pothole: { plate: 'KA 00 D 0147', name: 'Pothole', part: 'floor tom' }, taxi: { plate: 'KA 00 A 0110', name: 'Taxi', part: 'horn section' }, scooter: { plate: 'KA 00 E 0330', name: 'Delivery', part: 'the hook' },
};
