// Every sound on the site is worked out here, from arithmetic. There are no recordings.
// Plain functions on arrays of samples: they run in a worker on the site, and in Node when they are being checked. The string, the amplifier and the room come from prototype 2.
import { CRANK } from './strokes.ts';
import { ABOVE, BAR, FULL, HOOK, LOOP, OPEN, PARTS, ROOTS, SHAPES, STEP, hz, when, type Hit } from '../song.ts';

export type Mono = Float32Array<ArrayBuffer>;
export type Stereo = [Mono, Mono];
const TAU = Math.PI * 2, mono = (n: number): Mono => new Float32Array(Math.max(1, Math.round(n)));
export function noise(seed: number) { let a = Math.imul(seed + 11, 2654435761) | 0; return () => { a = (Math.imul(a, 1664525) + 1013904223) | 0; return a / 2147483648; }; }
const peak = (x: Mono) => { let m = 0; for (const v of x) m = Math.max(m, Math.abs(v)); return m; };
export const level = (x: Mono, to = .9) => { const k = to / (peak(x) || 1); for (let i = 0; i < x.length; i++) x[i] *= k; return x; };
/** lay one sound into another; whatever runs past the end of a loop comes round to its beginning */
const add = (to: Mono, x: Mono, at: number, k = 1, wrap = false) => { let j = Math.round(at); for (let i = 0; i < x.length; i++, j++) { if (j >= to.length) { if (!wrap) return; j -= to.length; } if (j >= 0) to[j] += x[i] * k; } };
const ends = (x: Mono, rate: number, a = .002, b = .02) => { const n = x.length, p = Math.min(n, a * rate), q = Math.min(n, b * rate); for (let i = 0; i < p; i++) x[i] *= i / p; for (let i = 0; i < q; i++) x[n - 1 - i] *= i / q; return x; };

// --- filters (the usual two-pole recipes)
type Kind = 'low' | 'high' | 'bell' | 'band';
export function eq(x: Mono, rate: number, kind: Kind, f: number, q = .707, gain = 0, laps = 1) {
  const w = TAU * Math.min(f, rate * .48) / rate, c = Math.cos(w), al = Math.sin(w) / (2 * q), A = 10 ** (gain / 40); let b0 = 1, b1 = 0, b2 = 0, a0 = 1, a1 = -2 * c, a2 = 1 - al;
  if (kind === 'low') { b1 = 1 - c; b0 = b2 = b1 / 2; a0 = 1 + al; } else if (kind === 'high') { b0 = b2 = (1 + c) / 2; b1 = -(1 + c); a0 = 1 + al; } else if (kind === 'band') { b0 = al; b2 = -al; a0 = 1 + al; } else { b0 = 1 + al * A; b1 = -2 * c; b2 = 1 - al * A; a0 = 1 + al / A; a2 = 1 - al / A; }
  b0 /= a0; b1 /= a0; b2 /= a0; a1 /= a0; a2 /= a0; let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  // going round more than once lets a loop settle, so its end meets its beginning
  for (let l = 0; l < laps; l++) for (let i = 0; i < x.length; i++) { const v = x[i], y = b0 * v + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = v; y2 = y1; y1 = y; if (l === laps - 1) x[i] = y; }
  return x;
}

// --- a plucked string: a burst of noise goes round and round a delay line and loses its edge on every lap
export interface Pluck { f: number; secs: number; seed?: number; /** 0..1 */ bright?: number; /** where along the string */ pick?: number; /** the palm resting on the bridge, 0..1 */ mute?: number; ring?: number }
export function pluck(rate: number, { f, secs, seed = 1, bright = .6, pick = .13, mute = 0, ring = 1 }: Pluck) {
  const S = .06 + .4 * (1 - bright) + mute * .1, n = Math.floor(rate * secs), out = mono(n), lap = rate / f - S, N = Math.floor(lap - .3), frac = lap - N;
  const c = (1 - frac) / (1 + frac), t60 = (mute > 0 ? .42 - .3 * mute : 7.5 * ring) * (110 / f) ** .4, loss = .001 ** (1 / (f * t60)), r = noise(seed), raw = mono(N), line = mono(N);
  // a finger or a pick is wide and soft, so most of the push goes into the low overtones
  let soft = 0; const open = Math.min(.9, (.02 + .22 * bright * bright) * 48000 / rate); for (let l = 0; l < 2; l++) for (let i = 0; i < N; i++) { soft += (r() * .5 + (i < N * pick ? .55 : -.55 * pick / (1 - pick)) - soft) * open; raw[i] = soft; }
  let mean = 0; for (const v of raw) mean += v / N; const hole = Math.max(1, Math.floor(N * pick)); for (let i = 0; i < N; i++) line[i] = raw[i] - mean - (raw[(i - hole + N) % N] - mean);
  let p = 0, last = 0, ax = 0, ay = 0;
  for (let i = 0; i < n; i++) { const x = line[p], avg = loss * (x * (1 - S) + last * S), ap = c * avg + ax - c * ay; last = x; ax = avg; ay = ap; line[p] = ap; out[i] = x; p = p + 1 === N ? 0 : p + 1; }
  level(out, .8); for (let i = 0; i < 30 && i < n; i++) out[i] *= i / 30; const tail = Math.min(n, rate * .05); for (let i = 0; i < tail; i++) out[n - 1 - i] *= i / tail;
  return out;
}

// --- the amplifier: squash the tops off, twice, then a speaker that hates very low and very high notes
export function amp(x: Mono, rate: number, gain: number, loop = false) {
  const n = x.length, y = mono(n); y.set(x); const laps = loop ? 2 : 1; eq(y, rate, 'high', 90, .7, 0, laps); eq(y, rate, 'bell', 700, .7, 4, laps);
  // three points for every one, so that the new overtones do not fold back as whistles
  let prev = loop ? y[n - 1] : 0; const h: number[] = [0, 0, 0, 0, 0, 0, 0, 0, 0], w = [.03, .07, .12, .17, .22, .17, .12, .07, .03]; let k = 0;
  for (let i = 0; i < n; i++) { const v = y[i]; for (let j = 1; j <= 3; j++) { const u = (prev + (v - prev) * j / 3) * gain, a = Math.tanh(u + .18) - .178, b = Math.tanh(a * 2.6); h[k] = b; k = k === 8 ? 0 : k + 1; } prev = v; let s = 0; for (let j = 0; j < 9; j++) s += h[(k + j) % 9] * w[j]; y[i] = s; }
  eq(y, rate, 'high', 78, .8, 0, laps); eq(y, rate, 'bell', 118, .8, 6, laps); eq(y, rate, 'bell', 430, .9, -3, laps); eq(y, rate, 'bell', 2300, 1, 3.5, laps); eq(y, rate, 'low', 4900, .8, 0, laps); eq(y, rate, 'low', 6000, .7, 0, laps); return y;
}

// --- a room: eight echoes that keep feeding each other
export function room(l: Mono, r: Mono, rate: number, secs: number, wet: number, laps = 1): Stereo {
  const D = [1117, 1373, 1583, 1877, 2081, 2371, 2657, 2953].map((d) => Math.round(d * rate / 48000)), L = D.map((d) => mono(d)), g = D.map((d) => .001 ** (d / rate / secs)), at = D.map(() => 0), damp = D.map(() => 0), a = mono(l.length), b = mono(l.length), y = new Array(8).fill(0);
  for (let lap = 0; lap < laps; lap++) for (let i = 0; i < l.length; i++) {
    let sum = 0; for (let j = 0; j < 8; j++) { damp[j] += (L[j][at[j]] - damp[j]) * .42; y[j] = damp[j] * g[j]; sum += y[j]; } sum *= .25;
    for (let j = 0; j < 8; j++) { L[j][at[j]] = y[j] - sum + (j & 1 ? r[i] : l[i]) * .35; at[j] = at[j] + 1 === D[j] ? 0 : at[j] + 1; }
    if (lap === laps - 1) { a[i] = l[i] + wet * (y[0] + y[2] + y[4] - y[6]); b[i] = r[i] + wet * (y[1] + y[3] + y[5] - y[7]); }
  }
  return [a, b];
}

// --- horns. A steel disc slaps against a magnet a few hundred times a second, and a trumpet or a dish decides which overtones get out.
interface Horn { /** resonances: hertz, how wide in octaves, how strong */ form: [number, number, number][]; /** how quickly overtones fade */ tilt: number; floor: number; /** copies, in cents away from the note */ reeds: number[]; /** a second note, as a ratio, and how loud */ pair?: [number, number]; /** semitones flat at the start, and how long it takes to get up */ scoop: [number, number]; fall?: number; rise: number; growl?: number; air?: number; drive?: number }
export const HORNS = {
  truck: { form: [[330, .8, 1.1], [900, .7, 1.2], [2100, .6, .8]], tilt: .72, floor: .30, reeds: [-9, 0, 8], scoop: [2.2, .045], fall: 1.2, rise: .022, growl: .28, air: .10, drive: 1.5 },
  bus: { form: [[420, .7, 1.2], [1300, .6, 1], [2600, .5, .6]], tilt: .8, floor: .2, reeds: [-6, 5], pair: [1.26, .8], scoop: [1.4, .04], fall: .7, rise: .02, growl: .16, air: .07 },
  auto: { form: [[720, .45, 1.6], [1750, .4, 1.5], [3000, .4, .5]], tilt: .55, floor: .08, reeds: [0], scoop: [4.5, .05], fall: 5, rise: .012, growl: .10, air: .05, drive: 1.3 },
  taxi: { form: [[850, .5, 1], [2300, .45, 1.7], [3300, .4, 1.1]], tilt: .5, floor: .16, reeds: [-4, 3], pair: [1.25, .85], scoop: [1, .03], rise: .010, growl: .06, air: .02 },
  hatch: { form: [[1000, .5, .8], [2700, .4, 1.8], [3900, .35, .8]], tilt: .48, floor: .14, reeds: [0], pair: [1.19, .7], scoop: [.8, .02], rise: .007, growl: .04 },
  suv: { form: [[640, .6, 1.1], [1900, .5, 1.3], [3100, .4, .9]], tilt: .55, floor: .16, reeds: [-5, 5], pair: [1.335, .8], scoop: [1, .03], rise: .012, growl: .08 },
  scooter: { form: [[1500, .5, .7], [2950, .35, 2.0], [4300, .3, 1.0]], tilt: .38, floor: .20, reeds: [-3, 4], scoop: [.9, .016], rise: .006, growl: .05 },
  bike: { form: [[1200, .5, 1.2], [2500, .4, 1.4]], tilt: .5, floor: .14, reeds: [0], scoop: [1.1, .02], rise: .008, growl: .10 },
} satisfies Record<string, Horn>;
export type HornName = keyof typeof HORNS;
function tone(rate: number, f: number, h: Horn, seed: number) { const n = 2048, t = new Float32Array(n + 1), H = Math.min(90, Math.floor(Math.min(15500, rate * .45) / f)), r = noise(seed); for (let k = 1; k <= H; k++) { const fk = f * k; let a = h.floor; for (const [c, w, s] of h.form) a += s * Math.exp(-((Math.log2(fk / c) / w) ** 2)); a *= k ** -h.tilt * (1 + r() * .22) * Math.min(1, (16500 - fk) / 4000); const p = Math.PI * k * k / H * .8; for (let i = 0; i < n; i++) t[i] += a * Math.sin(TAU * k * i / n + p); } t[n] = t[0]; let m = 0; for (const v of t) m = Math.max(m, Math.abs(v)); for (let i = 0; i <= n; i++) t[i] /= m; return t; }
export function honk(rate: number, name: HornName, f: number, secs: number, seed = 1): Mono {
  const h: Horn = HORNS[name], tail = .05, n = Math.round(rate * (secs + tail)), out = mono(n), r = noise(seed * 31 + 7), voices = [...h.reeds.map((c) => [2 ** (c / 1200), 1]), ...(h.pair ? h.reeds.map((c) => [h.pair![0] * 2 ** (-c / 1200), h.pair![1]]) : [])];
  let hiss = 0, wob = 0, grit = 0; const tables = voices.map(([k], i) => tone(rate, f * k, h, seed + i)), ph = voices.map(() => Math.abs(r()) * 2048), slow = 26 + 7 * r();
  for (let i = 0; i < n; i++) {
    const t = i / rate, up = 1 - Math.exp(-t / h.scoop[1]), end = Math.max(0, (t - secs) / tail), bend = 2 ** ((-h.scoop[0] * (1 - up) - (h.fall ?? .4) * end) / 12); wob += (r() - wob) * .0009; grit += (r() - grit) * .02; let s = 0;
    voices.forEach(([k, a], j) => { const T = tables[j], p = ph[j], q = p | 0; s += a * (T[q] + (T[q + 1] - T[q]) * (p - q)); ph[j] = (p + 2048 * f * k * bend * (1 + wob * .09) / rate) % 2048; });
    hiss += (r() - hiss) * .5; const rough = 1 - (h.growl ?? 0) * (.5 + .5 * Math.sin(TAU * slow * t + grit * 9)), e = (1 - Math.exp(-t / h.rise)) * (.82 + .18 * Math.exp(-t * 7)) * (end ? (1 - Math.min(1, end)) ** 2 : 1); s = s / Math.sqrt(voices.length) * rough + hiss * (h.air ?? 0) * (1 + 3 * Math.exp(-t * 28)); out[i] = (h.drive ? Math.tanh(s * h.drive) / Math.tanh(h.drive) : s) * e;
  }
  return level(out, .85);
}

// --- things a street has lying about, in the order they join in
export const kit = {
  /** a Bullet: one fat thump, and the breath after it */
  bullet: (rate: number, soft = false) => { const x = mono(rate * .34), r = noise(2); let ph = 0, lp = 0; for (let i = 0; i < x.length; i++) { const t = i / rate; ph += TAU * (50 + 105 * Math.exp(-t * 30)) / rate; lp += (r() - lp) * .09; const u = Math.max(0, t - .085); x[i] = Math.tanh(1.9 * (Math.sin(ph) * Math.exp(-t * 11) + r() * .35 * Math.exp(-t * 300) + .28 * Math.sin(TAU * 2100 * t) * Math.exp(-t * 480))) + (u > 0 ? (lp * 2.4 * Math.sin(TAU * 88 * u) + .30 * Math.sin(TAU * 96 * u)) * Math.exp(-u * 26) * Math.min(1, u * 400) : 0); } return level(ends(x, rate), soft ? .5 : 1); },
  /** air brakes: a valve snaps, and then the bus sighs */
  brake: (rate: number, long = false) => { const n = Math.round(rate * (long ? .52 : .30)), x = mono(n), a = mono(n), b = mono(n), r = noise(3); for (let i = 0; i < n; i++) { a[i] = r(); b[i] = r(); } eq(a, rate, 'high', 1500, .6); eq(a, rate, 'bell', 4600, .8, 6); eq(b, rate, 'band', 7200, .9); for (let i = 0; i < n; i++) { const t = i / rate; x[i] = Math.tanh(1.5 * (a[i] * (.80 * Math.exp(-t * 17) + .35 * Math.exp(-t * 90)) + b[i] * .9 * Math.min(1, t * 60) * Math.exp(-t * (long ? 6.5 : 13)) + .85 * Math.sin(TAU * (178 + 90 * Math.exp(-t * 70)) * t) * Math.exp(-t * 24) + .3 * Math.sin(TAU * 336 * t) * Math.exp(-t * 34))); } return level(ends(x, rate, .0005, .04), .95); },
  /** relay, relay */
  tick: (rate: number, tock: boolean) => { const x = mono(rate * .05), r = noise(tock ? 9 : 5), f = tock ? [1480, 2900, 5200] : [2150, 3900, 6900]; for (let i = 0; i < x.length; i++) { const t = i / rate; let s = r() * 1.2 * Math.exp(-t * 900); f.forEach((v, j) => { s += Math.sin(TAU * v * t + j) * Math.exp(-t * (190 + j * 160)) * [.8, .6, .5][j]; }); x[i] = s; } return level(ends(x, rate, .0003, .01), .8); },
  /** a car goes into a hole: a thud, a spring, and everything in the glovebox */
  hole: (rate: number) => { const n = Math.round(rate * .62), x = mono(n), r = noise(14), w = mono(n); let ph = 0, sq = 0, lp = 0; for (let i = 0; i < n; i++) { const t = i / rate; ph += TAU * (62 + 60 * Math.exp(-t * 20)) / rate; lp += (r() - lp) * .12; x[i] = Math.tanh(1.7 * (Math.sin(ph) * Math.exp(-t * 7.5) + lp * 2 * Math.exp(-t * 34))); const u = t - .10; if (u > 0) { sq += TAU * (620 + 520 * Math.sin(Math.min(1, u * 9) * Math.PI)) / rate; x[i] += .07 * Math.sin(sq + Math.sin(sq * 2) * .8) * Math.exp(-u * 15) * Math.min(1, u * 90); } w[i] = r() * Math.min(1, t * 22) * Math.exp(-t * 8.5); }
    eq(w, rate, 'band', 2300, .7); for (let i = 0; i < n; i++) x[i] += w[i] * .55; for (let k = 0; k < 13; k++) { const at = rate * (.03 + .02 * k + .012 * r()), f = 1700 + 1500 * r(), g = mono(rate * .03); for (let i = 0; i < g.length; i++) { const t = i / rate; g[i] = (Math.sin(TAU * f * t) + .6 * Math.sin(TAU * f * 1.71 * t)) * Math.exp(-t * 220); } add(x, g, at, .15 * Math.exp(-k * .20)); } return level(ends(x, rate), .95); },
  bell: (rate: number, hard = 1) => { const x = mono(rate * .5), r = noise(6), P: [number, number, number][] = [[587.3, 1, 8.5], [880.6, .82, 10], [1476, .30, 18], [2218, .26, 26], [3360, .16, 40]]; for (let i = 0; i < x.length; i++) { const t = i / rate; let s = r() * .30 * Math.exp(-t * 700); for (const [f, a, d] of P) s += a * Math.sin(TAU * f * t) * Math.exp(-t * d); x[i] = Math.tanh(s * 1.3); } return level(ends(x, rate, .0004, .08), .85 * hard); },
  /** a two-stroke engine, one stroke of it */
  tuk: (rate: number, hard: number) => { const n = Math.round(rate * .11), x = mono(n), a = mono(n), r = noise(12); for (let i = 0; i < n; i++) a[i] = r() * Math.exp(-i / rate * 120); const b = a.slice(); eq(a, rate, 'band', 128, 3.2); eq(b, rate, 'band', 820, 2.2); for (let i = 0; i < n; i++) x[i] = Math.tanh((a[i] * 9 + b[i] * 2.6) * 2.2); return level(ends(x, rate, .0008, .03), hard); },
  kick: (rate: number) => { const x = mono(rate * .36), r = noise(2); let ph = 0; for (let i = 0; i < x.length; i++) { const t = i / rate; ph += TAU * (46 + 128 * Math.exp(-t * 33)) / rate; x[i] = Math.tanh(1.8 * (Math.sin(ph) * Math.exp(-t * 8.5) + r() * .5 * Math.exp(-t * 260) + .33 * Math.sin(TAU * 2600 * t) * Math.exp(-t * 420))); } return level(ends(x, rate), 1); },
  snare: (rate: number) => { const n = Math.round(rate * .32), x = mono(n), h = mono(n), r = noise(3); for (let i = 0; i < n; i++) h[i] = r(); eq(h, rate, 'high', 900, .6); eq(h, rate, 'bell', 3800, .8, 5); for (let i = 0; i < n; i++) { const t = i / rate; x[i] = Math.tanh(1.5 * (.85 * Math.sin(TAU * (182 + 60 * Math.exp(-t * 60)) * t) * Math.exp(-t * 19) + .4 * Math.sin(TAU * 331 * t) * Math.exp(-t * 26) + h[i] * .75 * Math.exp(-t * 13))); } return level(ends(x, rate, .0005), .95); },
  brass: (rate: number, secs: number, fade: number, seed: number) => { const n = Math.round(rate * secs), x = mono(n), r = noise(seed), f = [317, 463, 587, 741, 1093, 1429].map((v) => v * (6.1 + .4 * (seed % 3))); for (let i = 0; i < n; i++) { const t = i / rate; let s = 0; for (const v of f) s += Math.sign(Math.sin(TAU * v * t)); x[i] = (s * .1 + r() * .8) * (Math.exp(-t * fade) + .35 * Math.exp(-t * fade * 6)); } eq(x, rate, 'high', 5200, .7); eq(x, rate, 'low', 13500, .7); return level(ends(x, rate, .0006), .8); },
  tom: (rate: number, f: number) => { const x = mono(rate * .4); let ph = 0; for (let i = 0; i < x.length; i++) { const t = i / rate; ph += TAU * f * (1 + .6 * Math.exp(-t * 26)) / rate; x[i] = Math.tanh(1.5 * Math.sin(ph) * Math.exp(-t * 8.5)); } return level(ends(x, rate), .9); },
  /** the deep side of a dhol slides up as the stick comes off it */
  dhol: (rate: number) => { const x = mono(rate * .42), r = noise(18); let ph = 0; for (let i = 0; i < x.length; i++) { const t = i / rate; ph += TAU * (74 + 34 * (1 - Math.exp(-t * 12)) + 60 * Math.exp(-t * 60)) / rate; x[i] = Math.tanh(1.7 * (Math.sin(ph) * Math.exp(-t * 7.5) + .3 * Math.sin(ph * 2.01) * Math.exp(-t * 16) + r() * .5 * Math.exp(-t * 320))); } return level(ends(x, rate), .95); },
  stick: (rate: number, hard: number) => { const x = mono(rate * .10), r = noise(19); for (let i = 0; i < x.length; i++) { const t = i / rate; x[i] = Math.tanh(1.6 * ((Math.sin(TAU * 742 * t) + .7 * Math.sin(TAU * 1180 * t) + .5 * Math.sin(TAU * 1690 * t)) * Math.exp(-t * 52) + r() * .9 * Math.exp(-t * 210))); } return level(ends(x, rate, .0004), hard); },
  clap: (rate: number) => { const n = Math.round(rate * .28), x = mono(n), r = noise(23); for (let k = 0; k < 9; k++) { const at = Math.abs(r()) * .022 * rate, g = mono(rate * .2); for (let i = 0; i < g.length; i++) { const t = i / rate; g[i] = r() * (Math.exp(-t * 130) + .10 * Math.exp(-t * 20)); } add(x, eq(g, rate, 'band', 1100 + 900 * r(), 1.1), at, 1); } return level(ends(x, rate), .8); },
};
/** The policeman's whistle. There is a pea in it. */
export function whistle(rate: number, secs: number, seed = 1) { const n = Math.round(rate * secs), x = mono(n), r = noise(seed + 60), h = mono(n); let ph = 0, pea = 0; for (let i = 0; i < n; i++) { const t = i / rate, u = i / n; pea += TAU * (34 + 10 * Math.min(1, t * 9)) / rate; const flap = .5 + .5 * Math.tanh(3 * Math.sin(pea)), f = 2637 * (.93 + .07 * Math.min(1, t * 30)) * (1 + .028 * flap) * (1 - .05 * Math.max(0, u - .86) / .14); ph += TAU * f / rate; const e = Math.min(1, t * 130) * Math.min(1, (n - i) / (rate * .03)); x[i] = (Math.sin(ph) + .22 * Math.sin(2 * ph) + .08 * Math.sin(3 * ph)) * (.45 + .55 * flap) * e; h[i] = r() * e * (.5 + .5 * flap); } eq(h, rate, 'band', 2900, 1.6); for (let i = 0; i < n; i++) x[i] += h[i] * .55; return level(ends(x, rate, .001, .01), .8); }
/** She has one note, and it is a D, which wants very badly to become a G. */
export function moo(rate: number) {
  const n = Math.round(rate * 1.25), x = mono(n), r = noise(71), H = 40, ph = new Float64Array(1); let wob = 0; const amp_ = new Float32Array(H + 1);
  for (let i = 0; i < n; i++) { const t = i / rate, u = i / n, f = (i < 1 ? 1 : 1) * hz(50) * 2 ** ((-7 * Math.exp(-t * 9) - 6 * Math.max(0, u - .80) / .2 * Math.max(0, u - .80) / .2) / 12) * (1 + .012 * Math.sin(TAU * 5.4 * t) * Math.min(1, t * 2) + wob * .05); wob += (r() - wob) * .002; ph[0] += f / rate; if (i % 48 === 0) { const open = Math.min(1, Math.max(0, (t - .12) * 4)) * (1 - .55 * Math.max(0, (u - .72) / .28)), F1 = 235 + 270 * open, F2 = 620 + 330 * open; for (let k = 1; k <= H; k++) { const fk = f * k; amp_[k] = k ** -.75 * (.03 + Math.exp(-(((fk - F1) / 110) ** 2)) + (.10 + .75 * open) * Math.exp(-(((fk - F2) / 150) ** 2)) + .16 * open * Math.exp(-(((fk - 2300) / 420) ** 2))); } } let s = 0; const p = ph[0] % 1; for (let k = 1; k <= 24; k++) s += amp_[k] * Math.sin(TAU * k * p + k * k * .11); x[i] = s * Math.min(1, t * 14) * Math.min(1, (n - i) / (rate * .16)) * (1 + .10 * r()); }
  return level(x, .9);
}

// --- loops: four bars, the end joined to the beginning
const len = (rate: number) => Math.round(rate * BAR * LOOP);
const lay = (rate: number, hits: Hit[], make: (h: Hit) => Mono, human = .0014, seed = 1) => { const x = mono(len(rate)), r = noise(seed), kept = new Map<string, Mono>(); for (const h of hits) { const id = `${h.len}/${h.m}/${h.v}`; let y = kept.get(id); if (!y) kept.set(id, y = make(h)); add(x, y, (when(h.s) + r() * human) * rate, h.v * (1 + r() * .05), true); } return x; };
const steps = (h: Hit, k = 1) => when(h.s + h.len) - when(h.s) - (1 - k) * STEP;

/** Who plays in the street, one voice each, so that everyone can be heard from where they are standing. */
export const street = {
  tick: (rate) => { const a = kit.tick(rate, false), b = kit.tick(rate, true), x = mono(len(rate)); PARTS.tick.forEach((h) => add(x, h.v === 1 ? a : b, when(h.s) * rate, h.v === 1 ? 1 : .75, true)); return level(x, .8); },
  bullet: (rate) => { const x = lay(rate, PARTS.bullet, (h) => kit.bullet(rate, h.v < 1), .0006), idle = kit.tuk(rate, .22); for (let s = 2; s < 64; s += 4) add(x, idle, when(s) * rate, 1, true); return level(x, .95); },
  bus: (rate) => { const x = mono(len(rate)), a = kit.brake(rate), b = kit.brake(rate, true); for (const h of PARTS.bus) add(x, h.s === 60 || h.s === 28 ? b : a, when(h.s) * rate, h.v * (h.v < 1 ? .5 : 1), true); return level(x, .9); },
  pothole: (rate) => level(lay(rate, PARTS.pothole, () => kit.hole(rate), .0008, 4), .92),
  cow: (rate) => level(lay(rate, PARTS.cow, () => kit.bell(rate), .0016, 5), .85),
  truck: (rate) => level(eq(lay(rate, PARTS.truck, (h) => honk(rate, 'truck', hz(h.m!), steps(h) * .80, 30 + h.m!), .001, 6), rate, 'bell', 95, .8, 4, 2), .9),
  auto: (rate) => { const n = len(rate), x = lay(rate, PARTS.auto, (h) => { const p = mono(rate * .2), acc = h.v === 1; for (const [d, k] of acc ? [[0, 1], [7, .8], [12, .5]] : [[0, 1]]) add(p, pluck(rate, { f: hz(h.m! + d), secs: acc ? .19 : .12, seed: 30 + h.m! + d, bright: acc ? .66 : .5, mute: acc ? .35 : .85, pick: .1 }), 0, k); return p; }, .0012, 7); level(x, 1); const y = level(amp(x, rate, 7, true), .8), a = kit.tuk(rate, .9), b = kit.tuk(rate, .55); for (let s = 0; s < 64; s++) add(y, PARTS.auto.some((h) => h.s === s && h.v === 1) ? a : b, when(s) * rate, .55, true); for (let i = 0; i < n; i++) y[i] = Math.tanh(y[i] * 1.1); return level(y, .85); },
  taxi: (rate) => level(lay(rate, PARTS.taxi, (h) => { const p = mono(rate * .6); for (const [d, k] of [[0, 1], [h.m === 69 ? 5 : h.m === 71 ? 3 : 4, .8], [7, .75]]) add(p, honk(rate, d ? 'taxi' : 'suv', hz(h.m! - 12 + d) * (d ? 1 : 1), h.len * STEP * .86, 40 + d), 0, k); return p; }, .0012, 8), .85),
  scooter: (rate) => level(lay(rate, PARTS.scooter, (h) => honk(rate, 'scooter', hz(h.m!), steps(h) * .72, 50 + h.m!), .001, 9), .8),
  whistle: (rate) => level(lay(rate, PARTS.whistle, (h) => whistle(rate, .085, h.s), .001, 10), .6),
} satisfies Record<string, (rate: number) => Mono>;

/** And who plays when the whole town has joined in. */
function strums(rate: number, seed: number, late: number) {
  const n = len(rate), x = mono(n), r = noise(seed), kept = new Map<string, Mono>();
  for (const h of FULL.chug) { const bar = h.s >> 4, dur = steps(h) * .97, tight = [3, 11].includes(h.s % 16); [0, 7, 12, ...(tight ? [] : [16 - (bar === 2 ? 1 : 0)])].forEach((d, j) => { let m = ROOTS[bar] + d; if (bar === 1 || bar === 3) m -= 0; const id = `${m}/${h.len}/${tight}`; let y = kept.get(id); if (!y) kept.set(id, y = pluck(rate, { f: hz(m) * (1 + (seed % 5 - 2) * .0008), secs: dur, seed: seed + m * 7, bright: tight ? .56 : .72, mute: tight ? .25 : 0, pick: .11, ring: 1.4 })); add(x, y, (when(h.s) + late + j * .005 + r() * .0016) * rate, [1, .85, .6, .38][j], true); }); }
  level(x, 1); return level(amp(x, rate, 5.2, true), .8);
}
export const town = {
  drums: (rate) => {
    const n = len(rate), l = mono(n), r = mono(n), R = noise(8), k = kit.kick(rate), s = kit.snare(rate), c = kit.clap(rate), hat = kit.brass(rate, .09, 42, 1), open = kit.brass(rate, .30, 12, 2), crash = kit.brass(rate, 2.0, 2.3, 3), toms = [172, 130, 96].map((f) => kit.tom(rate, f));
    const put = (x: Mono, st: number, a: number, pan = 0) => { const at = when(st) * rate; add(l, x, at, a * (1 - Math.max(0, pan)), true); add(r, x, at + 9, a * (1 + Math.min(0, pan)), true); };
    for (const h of FULL.kick) put(k, h.s, h.s % 16 ? .86 : 1); for (const h of FULL.snare) { put(s, h.s, .9 * (h.s > 61 ? .8 : 1)); if (h.s % 8 === 4) put(c, h.s, .42, .15); } for (const h of FULL.hat) put(h.s % 8 === 6 ? open : hat, h.s, (h.v === 1 ? .30 : .19) * (1 + R() * .14), .3); put(crash, 0, .40, -.25); [[56, 0], [57, 0], [58, 1], [59, 1]].forEach(([st, i]) => put(toms[i], st, .62, i ? -.2 : .25));
    const o = room(l, r, rate, .8, .20, 2); for (const x of o) for (let i = 0; i < n; i++) x[i] = Math.tanh(x[i] * 1.05); return o;
  },
  dhol: (rate) => { const lo = lay(rate, FULL.dhol, () => kit.dhol(rate), .002, 11), hi = lay(rate, FULL.stick, (h) => kit.stick(rate, h.v), .002, 12), l = mono(lo.length), r = mono(lo.length); for (let i = 0; i < lo.length; i++) { l[i] = lo[i] + hi[i] * .30; r[i] = lo[i] + hi[i] * .58; } return room(l, r, rate, .5, .16, 2).map((x) => level(x, .85)); },
  bass: (rate) => { const x = mono(len(rate)); FULL.chug.forEach((h) => { const bar = h.s >> 4, st = h.s % 16, low = ROOTS[bar] - 12 + (ROOTS[bar] < 40 ? 12 : 0), m = st === 6 ? low + 12 : st === 14 ? [low + 7, low + 2, low - 2, low + 2][bar] : low; add(x, pluck(rate, { f: hz(m), secs: steps(h) * .95, seed: 50 + st, bright: .52, pick: .16 }), when(h.s) * rate, st % 8 ? .85 : 1, true); }); level(x, 1); for (let i = 0; i < x.length; i++) x[i] = Math.tanh(x[i] * 2.6); eq(x, rate, 'low', 760, .7, 0, 2); eq(x, rate, 'high', 34, .7, 0, 2); eq(x, rate, 'bell', 72, .8, 5, 2); return [level(x, .85)]; },
  guitars: (rate) => { const a = strums(rate, 21, 0), b = strums(rate, 34, .010), l = mono(a.length), r = mono(a.length); for (let i = 0; i < a.length; i++) { l[i] = a[i] * .95 + b[i] * .18; r[i] = b[i] * .95 + a[i] * .18; } return [l, r]; },
  /** every horn in town, on the off beats */
  brass: (rate) => { const n = len(rate), l = mono(n), r = mono(n), tri = [[55, 59, 62, 67], [57, 62, 66, 69], [55, 59, 64, 67], [55, 60, 64, 67]]; for (const h of FULL.stab) tri[h.s >> 4].forEach((m, j) => { const x = honk(rate, (['suv', 'taxi', 'truck', 'hatch'] as const)[j], hz(m), h.len * STEP * .9, 70 + j + h.s); add(l, x, when(h.s) * rate, j % 2 ? .9 : .4, true); add(r, x, when(h.s) * rate + 240, j % 2 ? .4 : .9, true); }); return room(l, r, rate, .7, .3, 2).map((x) => level(x, .8)); },
  lead: (rate) => { const line = (hits: Hit[], seed: number) => { const x = lay(rate, hits, (h) => { const secs = steps(h) * .98, y = pluck(rate, { f: hz(h.m! - 12), secs, seed: seed + h.m!, bright: .82, pick: .18, ring: 2.2 }); return y; }, .001, seed); level(x, 1); return level(amp(x, rate, 9, true), .8); }; return [line(HOOK, 90)]; },
  above: (rate) => { const x = lay(rate, ABOVE, (h) => pluck(rate, { f: hz(h.m! - 12), secs: steps(h) * .98, seed: 140 + h.m!, bright: .8, pick: .18, ring: 2.2 }), .001, 15); level(x, 1); return [level(amp(x, rate, 8, true), .8)]; },
} satisfies Record<string, (rate: number) => Mono[]>;

// --- one-offs
/** Everyone at once. It starts with the people nearest to you and spreads. */
export function chaos(rate: number): Stereo {
  const secs = 3.3, l = mono(rate * secs), r = mono(rate * secs), R = noise(404), U = () => Math.abs(R()), names = Object.keys(HORNS) as HornName[], base: Record<HornName, number> = { truck: 150, bus: 270, auto: 330, taxi: 400, hatch: 440, suv: 370, scooter: 560, bike: 420 };
  for (let i = 0; i < 84; i++) { const far = U(), n = names[(U() * 8) | 0], at = .05 + (i / 84) ** .8 * 1.9 + U() * .12, x = honk(rate, n, base[n] * 2 ** ((R() * 5) / 12), .07 + U() * U() * .75, 500 + i), pan = R() * .9, k = .85 / (1 + far * far * 7); if (far > .35) eq(x, rate, 'low', 5200 - 3600 * far, .6); add(l, x, (at + far * .02) * rate, k * Math.min(1, 1 - pan)); add(r, x, (at + far * .02) * rate, k * Math.min(1, 1 + pan)); }
  const o = room(l, r, rate, 1.3, .32); for (const x of o) { ends(x, rate, .001, .5); for (let i = 0; i < x.length; i++) x[i] = Math.tanh(x[i] * .55); } const k = .9 / Math.max(peak(o[0]), peak(o[1])); for (const x of o) for (let i = 0; i < x.length; i++) x[i] *= k; return o;
}
/** Seven seconds of everything going up, and then a gap. */
export function climb(rate: number): Stereo {
  const secs = 7.0, n = Math.round(rate * secs), l = mono(n), r = mono(n), R = noise(808), roll = kit.snare(rate); let a = 0, b = 0, pa = 0, pb = 0;
  for (let i = 0; i < n; i++) { const u = i / n, open = .01 + .5 * u * u * u; a += (R() - a) * open; b += (R() - b) * open; pa = a * .5 + pa * .5; pb = b * .5 + pb * .5; const g = u * u * .9; l[i] = (a - pa * .4) * g; r[i] = (b - pb * .4) * g; }
  const T = tone(rate, 330, HORNS.suv, 5); [[0, 0], [7, .1], [12, .2], [16, .32]].forEach(([d, from], j) => { let p = j * 300; for (let i = Math.round(from * n); i < n; i++) { const t = i / rate, u = i / n, f = hz(43 + d + 24 * u ** 1.7), beat = t / (u < .5 ? .25 : u < .8 ? .125 : .0625), gate = .35 + .65 * Math.max(0, 1 - (beat % 1) * 1.5); p = (p + 2048 * f / rate) % 2048; const q = p | 0, s = (T[q] + (T[q + 1] - T[q]) * (p - q)) * gate * u * .22; l[i] += s * (j % 2 ? .4 : 1); r[i] += s * (j % 2 ? 1 : .4); } });
  for (let s = 16; s < 56; s += s < 32 ? 2 : s < 48 ? 1 : .5) { const u = s / 56; add(l, roll, when(s) * rate, .06 + .42 * u * u); add(r, roll, when(s) * rate, .06 + .42 * u * u); } const k = .9 / Math.max(peak(l), peak(r)); for (const x of [l, r]) { ends(x, rate, .2, .004); for (let i = 0; i < n; i++) x[i] *= k; } return [l, r];
}
/** Somewhere a fuse gives up: a clack, and a hum that dies. */
export function thunk(rate: number) { const x = mono(rate * .9), r = noise(29); for (let i = 0; i < x.length; i++) { const t = i / rate, f = 100 * Math.exp(-Math.max(0, t - .05) * 1.6); x[i] = Math.tanh(1.6 * (r() * 1.1 * Math.exp(-t * 420) + Math.sin(TAU * (90 + 160 * Math.exp(-t * 60)) * t) * Math.exp(-t * 22) + .5 * Math.sin(TAU * 1240 * t) * Math.exp(-t * 90))) + .16 * Math.sign(Math.sin(TAU * f * t)) * Math.exp(-t * 6.5) * Math.min(1, t * 30); } eq(x, rate, 'low', 5200, .7); return level(ends(x, rate, .0004, .2), .85); }
/** Something enormous landing. */
export function boom(rate: number) { const x = mono(rate * 2.4), r = noise(77); let ph = 0, lp = 0; for (let i = 0; i < x.length; i++) { const t = i / rate; ph += TAU * (36 + 88 * Math.exp(-t * 9)) / rate; lp += (r() - lp) * (.02 + .3 * Math.exp(-t * 14)); x[i] = Math.tanh(1.8 * (Math.sin(ph) * Math.exp(-t * 2.1) + lp * 1.5 * Math.exp(-t * 3.4))); } return level(ends(x, rate, .001, .3), .95); }
/** G major, on two guitars and every horn that is moving at last. */
export function chord(rate: number, secs = 7): Stereo {
  const side = (seed: number, late: number) => { const x = mono(rate * secs); SHAPES[0].forEach((f, i) => add(x, pluck(rate, { f: hz(OPEN[i] + f) * (1 + (seed % 7 - 3) * .0007), secs: secs - .2, seed: seed + i * 13, bright: .75, ring: 1.5 }), rate * (.014 * i + late), i < 3 ? 1 : .6)); level(x, 1); return amp(x, rate, 5); }, a = side(3, 0), b = side(8, .011);
  [43, 50, 55, 59, 62, 67, 71, 74].forEach((m, i) => { const x = honk(rate, (['truck', 'bus', 'suv', 'taxi', 'suv', 'hatch', 'scooter', 'scooter'] as const)[i], hz(m), 1.5 + (i % 3) * .3, 300 + i), n = x.length; for (let q = 0; q < n; q++) x[q] *= Math.exp(-q / n * 1.6); add(i % 2 ? a : b, x, rate * .004 * i, .26); add(i % 2 ? b : a, x, rate * .004 * i + 300, .12); });
  const [l, r] = room(a, b, rate, 2.4, .34), k = .85 / Math.max(peak(l), peak(r)); for (const c of [l, r]) { ends(c, rate, .001, 2.2); for (let i = 0; i < c.length; i++) c[i] *= k; } return [l, r];
}
/** Two and a half thousand engines, all in first gear. */
export function drive(rate: number): Stereo {
  const secs = 13, n = Math.round(rate * secs), side = (seed: number) => { const x = mono(n), r = noise(seed), w = mono(n); for (let i = 0; i < n; i++) w[i] = r(); eq(w, rate, 'band', 420, .4); eq(w, rate, 'low', 2400, .6); for (let i = 0; i < n; i++) { const u = i / n; x[i] = w[i] * .8 * Math.sin(Math.PI * Math.min(1, u * 1.02) ** .55) ** 1.4; }
    for (let v = 0; v < 26; v++) { const at = Math.abs(r()) * secs * .72, dur = 1.6 + Math.abs(r()) * 1.6, f0 = 38 + Math.abs(r()) * 60, y = mono(rate * dur); let p = 0; for (let i = 0; i < y.length; i++) { const t = i / rate, u = t / dur, gear = (u * 2.4) % 1, f = f0 * (1 + .9 * gear + .35 * Math.floor(u * 2.4)); p += f / rate; const q = p % 1; y[i] = (Math.exp(-q * 7) - .14 + .4 * Math.exp(-((q + .5) % 1) * 9)) * Math.sin(Math.PI * u) ** .8; } eq(y, rate, 'low', 900, .7); add(x, y, at * rate, .13); } return x; };
  const [l, r] = room(side(1), side(2), rate, 1.4, .3); return [level(ends(l, rate, .2, 2), .7), level(ends(r, rate, .2, 2), .7)];
}
/** An evening street: engines that would rather be off, somebody's impatience a long way away. */
export function idle(rate: number): Stereo {
  const secs = 12, n = Math.round(rate * secs), side = (seed: number) => { const x = mono(n), r = noise(seed); let a = 0; for (let l = 0; l < 2; l++) for (let i = 0; i < n; i++) { a += (r() - a) * .012; x[i] = a * 5; } [[13, .5], [17.5, .4], [21, .32], [28, .2]].forEach(([f, k], j) => { const m = Math.round(f * secs) / secs, y = mono(n); for (let i = 0; i < n; i++) { const q = (i / rate * m + j * .3) % 1; y[i] = Math.exp(-q * 9) * (1 + .3 * Math.sin(TAU * Math.round(.7 * secs) / secs * i / rate + j)); } eq(y, rate, 'band', 90 + j * 34, .9, 0, 2); for (let i = 0; i < n; i++) x[i] += y[i] * k * 1.6; });
    for (let k = 0; k < 9; k++) { const nm = (['taxi', 'hatch', 'auto', 'scooter', 'bus'] as const)[(Math.abs(r()) * 5) | 0], h = honk(rate, nm, 300 * 2 ** (r() * .5), .08 + Math.abs(r()) * .3, seed * 9 + k); eq(h, rate, 'low', 900, .6); eq(h, rate, 'low', 1300, .6); add(x, h, Math.abs(r()) * n, .10 + .09 * Math.abs(r()), true); } return x; };
  const [l, r] = room(side(31), side(32), rate, 1.8, .5, 2); return [level(l, .6), level(r, .6)];
}
/** Later on, when everyone has gone: crickets, and a town breathing. */
export function night(rate: number): Stereo {
  const secs = 8, n = Math.round(rate * secs), side = (seed: number) => { const x = mono(n), r = noise(seed); let a = 0; for (let l = 0; l < 2; l++) for (let i = 0; i < n; i++) { a += (r() - a) * .02; x[i] = a * 1.2; } for (const [f, per, k] of [[4300, .5, .05], [4720, .8, .035], [3950, 1, .03]]) { const o = Math.abs(r()) * per; for (let i = 0; i < n; i++) { const t = (i / rate + o) % per; if (t < .19) x[i] += k * Math.sin(TAU * f * i / rate) * Math.max(0, Math.sin(TAU * 27 * t)) * Math.sin(Math.PI * t / .19); } } return x; };
  return [level(side(61), .5), level(side(62), .5)];
}
/** An auto that does not want to start, and then does. */
export function crank(rate: number) { const x = mono(rate * 4.6), a = kit.tuk(rate, .9), w = mono(rate * .42), r = noise(15); let p = 0; for (let i = 0; i < w.length; i++) { const t = i / rate; p += (62 + 40 * t) / rate; w[i] = ((p % 1) - .5) * .5 * Math.sin(Math.PI * i / w.length) + r() * .08 * Math.sin(Math.PI * i / w.length); } eq(w, rate, 'band', 520, .8); for (const t of [0, .62, 1.18]) add(x, w, Math.max(0, t - .34) * rate, .5); CRANK.forEach((t, i) => add(x, a, (t + .02) * rate, i < 3 ? .8 : 1)); for (let t = 2.53, i = 0; t < 4.4; t += .098 - Math.min(.028, i * .001), i++) add(x, a, t * rate, .9 * Math.min(1, (4.6 - t) * 1.1)); return level(ends(x, rate, .001, .2), .85); }
/** The same engine, once it has made up its mind. One second, round and round; playing it faster is the accelerator. */
export function putt(rate: number) { const n = Math.round(rate), x = mono(n), a = kit.tuk(rate, .9), b = kit.tuk(rate, .72), r = noise(16); for (let i = 0; i < 10; i++) add(x, i % 2 ? b : a, (i / 10 + r() * .003 + .003) * rate, 1, true); eq(x, rate, 'low', 2600, .7, 0, 2); return level(x, .8); }
/** a small printer with bad news */
export function printer(rate: number) { const x = mono(rate * 1.1), r = noise(33); for (let i = 0; i < x.length; i++) { const t = i / rate, line = (t % .11) / .11; x[i] = line < .72 ? (Math.sign(Math.sin(TAU * 310 * t)) * .25 + r() * .3 + .3 * Math.sin(TAU * 1240 * t)) : 0; } eq(x, rate, 'band', 1700, .6); return level(ends(x, rate), .5); }
/** the street itself, for the browser to run the live sounds through */
export function hall(rate: number, secs = 1.9): Stereo { const make = (seed: number) => { const n = Math.floor(rate * secs), x = mono(n), r = noise(seed); let s = 0; for (let i = 0; i < n; i++) { const t = i / n; s += (r() - s) * (.60 - .48 * t); x[i] = s * Math.exp(-t * 6.4) * Math.min(1, i / (rate * .010)); } for (const [at, k] of [[.031, .5], [.047, .35], [.083, .3]]) x[Math.round((at + seed * .0017) * rate)] += k; return x; }; return [make(5), make(6)]; }

/** strings for the visitor to play: every other fret, the ones between are played a touch faster */
export const STRINGS = Array.from({ length: 25 }, (_, i) => 40 + i * 2);
export const string = (rate: number, m: number) => level(pluck(rate, { f: hz(m), secs: 3.2, seed: 200 + m, bright: .78, pick: .17, ring: 1.8 }), .8);
/** single honks for anyone who is not in the band; the note is set when it is played */
export const TOOT: Record<HornName, number> = { truck: 52, bus: 59, auto: 64, taxi: 67, hatch: 69, suv: 64, scooter: 76, bike: 67 };
export const toot = (rate: number, n: HornName) => honk(rate, n, hz(TOOT[n]), n === 'truck' ? .42 : n === 'scooter' ? .16 : .26, 900);
