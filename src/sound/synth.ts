// Every sound on the site is worked out here, from arithmetic. There are no recordings.
// Plain functions on arrays of samples: they run in a worker on the site, and in Node when they are being checked.

export type Mono = Float32Array<ArrayBuffer>;
export type Stereo = [Mono, Mono];
export const BPM = 140, BARS = 8, STEP = 60 / BPM / 4;
export const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

const mono = (n: number): Mono => new Float32Array(Math.max(1, Math.round(n)));
export function noise(seed: number) { let a = Math.imul(seed + 11, 2654435761) | 0; return () => { a = (Math.imul(a, 1664525) + 1013904223) | 0; return a / 2147483648; }; }
const peak = (x: Mono) => { let m = 0; for (const v of x) m = Math.max(m, Math.abs(v)); return m; };
export const level = (x: Mono, to = .9) => { const k = to / (peak(x) || 1); for (let i = 0; i < x.length; i++) x[i] *= k; return x; };

// --- filters (the usual two-pole recipes)
type Kind = 'low' | 'high' | 'bell' | 'band';
export function eq(x: Mono, rate: number, kind: Kind, f: number, q = .707, gain = 0, laps = 1) {
  const w = 2 * Math.PI * Math.min(f, rate * .48) / rate, c = Math.cos(w), al = Math.sin(w) / (2 * q), A = 10 ** (gain / 40); let b0 = 1, b1 = 0, b2 = 0, a0 = 1, a1 = -2 * c, a2 = 1 - al;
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
  return cab(y, rate, laps);
}
export function cab(y: Mono, rate: number, laps = 1) {
  eq(y, rate, 'high', 78, .8, 0, laps); eq(y, rate, 'bell', 118, .8, 7, laps); eq(y, rate, 'bell', 430, .9, -3, laps); eq(y, rate, 'bell', 2300, 1, 3.5, laps); eq(y, rate, 'low', 4700, .8, 0, laps); eq(y, rate, 'low', 5600, .7, 0, laps); return y;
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

// --- held notes: a spectrum with random phases, turned back into sound. It loops without a seam.
export function spin(re: Float64Array, im: Float64Array) {
  const n = re.length; for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
  for (let len = 2; len <= n; len <<= 1) { const h = len >> 1, a = 2 * Math.PI / len, wr = Math.cos(a), wi = Math.sin(a); for (let i = 0; i < n; i += len) { let cr = 1, ci = 0; for (let k = i; k < i + h; k++) { const xr = re[k + h] * cr - im[k + h] * ci, xi = re[k + h] * ci + im[k + h] * cr; re[k + h] = re[k] - xr; im[k + h] = im[k] - xi; re[k] += xr; im[k] += xi; const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t; } } }
}
/** @param partials [frequency, strength, width in cents] */
export function held(rate: number, bits: number, partials: [number, number, number][], seed: number, hiss?: (f: number) => number) {
  const n = 1 << bits, re = new Float64Array(n), im = new Float64Array(n), mag = new Float64Array(n >> 1), r = noise(seed), bin = rate / n;
  for (const [f, a, cents] of partials) { if (f > rate * .45) continue; const w = Math.max(bin * .8, f * (2 ** (cents / 1200) - 1)), lo = Math.max(1, Math.floor((f - w * 3) / bin)), hi = Math.min(n / 2 - 1, Math.ceil((f + w * 3) / bin)); const e = a / Math.sqrt(w / bin); for (let i = lo; i <= hi; i++) { const d = (i * bin - f) / w; mag[i] += e * Math.exp(-d * d); } }
  if (hiss) for (let i = 2; i < n / 2; i++) mag[i] += hiss(i * bin);
  for (let i = 1; i < n / 2; i++) { const p = r() * Math.PI; re[i] = mag[i] * Math.cos(p); im[i] = mag[i] * Math.sin(p); }
  spin(re, im); const out = mono(n); for (let i = 0; i < n; i++) out[i] = re[i]; return level(out, .8);
}

const E2 = hz(40);
/** what a string sounds like while time is hardly moving */
const string = (n: number) => Math.sin(n * Math.PI * .2) / n ** .6 * Math.exp(-n * .03);
export const loops = {
  clean: (rate: number) => held(rate, 17, Array.from({ length: 60 }, (_, i) => [E2 * (i + 1) * (1 + .00004 * i * i), Math.abs(string(i + 1)) + .002, 5 + i * .22]), 3),
  shimmer: (rate: number) => held(rate, 17, [12, 16, 18, 24, 27, 32, 36, 40, 48, 54, 64, 72, 80, 96].map((n, i) => [E2 * n, 1 / (1 + i * .22), 9]), 5),
  grit: (rate: number) => { const x = held(rate, 17, Array.from({ length: 40 }, (_, i) => [E2 * (i + 1), Math.abs(string(i + 1)), 2.5]), 9); for (const [f, a] of [[hz(47), .7], [hz(52), .5]] as const) { const y = held(rate, 17, Array.from({ length: 24 }, (_, i) => [f * (i + 1), Math.abs(string(i + 1)), 2.5]), Math.round(f)); for (let i = 0; i < x.length; i++) x[i] += y[i] * a; } return level(amp(x, rate, 7, true), .7); },
  choir: (rate: number) => held(rate, 18, [52, 59, 64, 67, 71].flatMap((m, k) => Array.from({ length: 26 }, (_, i): [number, number, number] => { const f = hz(m) * (i + 1), v = Math.exp(-(((f - 620) / 260) ** 2)) + .7 * Math.exp(-(((f - 1080) / 240) ** 2)) + .22 * Math.exp(-(((f - 2700) / 500) ** 2)) + .02; return [f, v * [1, .8, .8, .45, .5][k], 16]; })), 21),
  // the mains in India runs at 50 cycles a second
  hum: (rate: number) => held(rate, 16, [[50, .5, 1], [100, 1, 1], [150, .5, 1], [200, .32, 1], [250, .2, 1], [300, .22, 1], [400, .1, 1], [600, .06, 1], [900, .03, 1]], 31),
  wind: (rate: number) => held(rate, 17, [], 41, (f) => Math.exp(-((Math.log2(f / 520) / 1.1) ** 2)) + .16 * Math.exp(-((Math.log2(f / 2600) / .8) ** 2))),
};

// --- one-offs
const add = (to: Mono, x: Mono, at: number, k = 1, wrap = false) => { let j = Math.round(at); for (let i = 0; i < x.length; i++, j++) { if (j >= to.length) { if (!wrap) return; j -= to.length; } to[j] += x[i] * k; } };
/** the note the whole site is about: a low E, straight from the string */
export const note = (rate: number) => { const x = pluck(rate, { f: E2, secs: 7, seed: 4, bright: .78, pick: .2 }); eq(x, rate, 'bell', 2000, .8, 5); eq(x, rate, 'low', 5200, .7); return level(x, .85); };

/** Two guitars, every string, everything turned up, and a high note creeping in where the string starts to feed on its own sound. */
export function chord(rate: number, secs = 9): Stereo {
  const side = (seed: number, late: number) => { const x = mono(rate * secs); [40, 47, 52, 55, 59, 64].forEach((m, i) => add(x, pluck(rate, { f: hz(m) * (1 + (seed % 7 - 3) * .0007), secs: secs - .2, seed: seed + i * 13, bright: .75, ring: 1.6 }), rate * (.012 * i + late), i < 3 ? 1 : .55)); level(x, 1);
    for (let i = 0; i < x.length; i++) { const t = i / rate, k = Math.min(1, Math.max(0, (t - 2.2) / 3)); x[i] = x[i] * (1 + t * .5) + .2 * k * k * (Math.sin(2 * Math.PI * hz(76) * t + .12 * Math.sin(2 * Math.PI * 5.2 * t) * 6) + .4 * Math.sin(2 * Math.PI * hz(83) * t)); } return amp(x, rate, 11); };
  const [l, r] = room(side(3, 0), side(8, .011), rate, 2.8, .38); for (const c of [l, r]) { const n = c.length; for (let i = 0; i < n; i++) c[i] = Math.tanh(c[i] * .8) * Math.min(1, (n - i) / (rate * 2.4)); } const k = .85 / Math.max(peak(l), peak(r)); for (const c of [l, r]) for (let i = 0; i < c.length; i++) c[i] *= k; return [l, r];
}

/** Something enormous landing. */
export function boom(rate: number) {
  const x = mono(rate * 2.6), r = noise(77); let ph = 0, lp = 0; for (let i = 0; i < x.length; i++) { const t = i / rate; ph += 2 * Math.PI * (34 + 88 * Math.exp(-t * 9)) / rate; lp += (r() - lp) * (.02 + .3 * Math.exp(-t * 14)); x[i] = Math.tanh(1.8 * (Math.sin(ph) * Math.exp(-t * 1.9) + lp * 1.5 * Math.exp(-t * 3.2))) * Math.min(1, i / 60) * Math.min(1, (x.length - i) / (rate * .3)); } return level(x, .95);
}

/** A few thousand people who have just seen something good. */
export function crowd(rate: number, secs = 6): Stereo {
  const n = Math.round(rate * secs), side = (seed: number) => {
    const x = mono(n), r = noise(seed), base = mono(n); for (let i = 0; i < n; i++) base[i] = r(); eq(base, rate, 'band', 900, .55, 0, 2); eq(base, rate, 'low', 3400, .6, 0, 2); for (let i = 0; i < n; i++) x[i] = base[i] * .9;
    for (let v = 0; v < 90; v++) { const at = Math.abs(r()) * n, len = Math.floor(rate * (.5 + Math.abs(r()) * .9)), f0 = 240 + Math.abs(r()) * 420, up = 1 + r() * .45, voice = mono(len); let ph = 0; const wob = 4 + Math.abs(r()) * 4; for (let i = 0; i < len; i++) { const u = i / len, t = i / rate; ph += 2 * Math.PI * f0 * (1 + (up - 1) * Math.sin(u * Math.PI)) * (1 + .012 * Math.sin(wob * 6.28 * t)) / rate; voice[i] = (Math.sin(ph) + .6 * Math.sin(2 * ph) + .45 * Math.sin(3 * ph) + .2 * Math.sin(4 * ph)) * Math.sin(u * Math.PI) ** .7; } add(x, voice, at, .012 + .022 * Math.abs(r()), true); }
    return x; };
  const [l, r] = room(side(101), side(202), rate, 1.6, .5, 2); return [level(l, .6), level(r, .6)];
}

/** The hall itself, for the browser to run the live guitar through. */
export function hall(rate: number, secs = 2.4): Stereo { const make = (seed: number) => { const n = Math.floor(rate * secs), x = mono(n), r = noise(seed); let s = 0; for (let i = 0; i < n; i++) { const t = i / n; s += (r() - s) * (.62 - .5 * t); x[i] = s * Math.exp(-t * 6.2) * Math.min(1, i / (rate * .012)); } return x; }; return [make(5), make(6)]; }

// --- the band
export const ROOTS = [40, 40, 48, 50, 40, 43, 45, 47];                    // E  E  C  D  E  G  A  B
const RIDES = [1, 1, 0, 0, 1, 1, 0, 0];                                    // gallop, or let the chords ring

function guitars(rate: number, seed: number, late: number) {
  const n = Math.round(rate * STEP * 16 * BARS), x = mono(n), at = (bar: number, s: number) => (bar * 16 + s) * STEP * rate + late * rate, r = noise(seed), cache = new Map<string, Mono>();
  const hit = (m: number, steps: number, mute: number, k: number, bar: number, s: number) => { const id = `${m}/${steps}/${mute}/${s % 4}`; let y = cache.get(id); if (!y) { y = pluck(rate, { f: hz(m) * (1 + (seed % 5 - 2) * .0009), secs: STEP * steps * .97, seed: seed + m * 7 + s % 4, bright: mute ? .55 : .7, mute, pick: .1, ring: 1.4 }); cache.set(id, y); } add(x, y, at(bar, s) + r() * rate * .0018, k * (1 + r() * .06), true); };
  const five = (m: number, steps: number, bar: number, s: number, k = 1) => { hit(m, steps, 0, k, bar, s); hit(m + 7, steps, 0, k * .85, bar, s); hit(m + 12, steps, 0, k * .6, bar, s); };
  ROOTS.forEach((m, b) => {
    if (RIDES[b]) { for (const s of [0, 4, 8]) { five(m, 1.9, b, s); hit(m, 1, .75, 1, b, s + 2); hit(m, 1, .75, .95, b, s + 3); } if (b % 4 === 1) { five(b === 1 ? 43 : 42, 2, b, 12); five(b === 1 ? 45 : 43, 2, b, 14); } else { five(m, 1.9, b, 12); hit(m, 1, .75, 1, b, 14); hit(m, 1, .75, 1, b, 15); } }
    else { five(m, 6, b, 0); five(m, 6, b, 6); if (b === 7) { five(47, 2, b, 12); five(47, 1.9, b, 14); } else five(m, 4, b, 12); }
  });
  level(x, 1); return level(amp(x, rate, 8, true), .8);
}

function bass(rate: number) {
  const n = Math.round(rate * STEP * 16 * BARS), x = mono(n); ROOTS.forEach((m, b) => { const low = m >= 45 ? m - 12 : m - 12; for (let s = 0; s < 16; s += 2) { let k = low; if (b === 1 && s >= 12) k = s === 12 ? 31 : 33; if (b === 5 && s >= 12) k = s === 12 ? 30 : 31; add(x, pluck(rate, { f: hz(k), secs: STEP * 1.95, seed: 50 + s, bright: .5, pick: .16 }), (b * 16 + s) * STEP * rate, s % 4 ? .8 : 1, true); } });
  level(x, 1); for (let i = 0; i < n; i++) x[i] = Math.tanh(x[i] * 2.4); eq(x, rate, 'low', 620, .7, 0, 2); eq(x, rate, 'high', 36, .7, 0, 2); eq(x, rate, 'bell', 70, .8, 6, 2); return level(x, .8);
}

export const kit = {
  kick: (rate: number) => { const x = mono(rate * .34), r = noise(2); let ph = 0; for (let i = 0; i < x.length; i++) { const t = i / rate; ph += 2 * Math.PI * (47 + 130 * Math.exp(-t * 34)) / rate; x[i] = Math.tanh(1.7 * (Math.sin(ph) * Math.exp(-t * 9.5) + r() * .5 * Math.exp(-t * 260) + .35 * Math.sin(2 * Math.PI * 2600 * t) * Math.exp(-t * 420))) * Math.min(1, (x.length - i) / 400); } return level(x, 1); },
  snare: (rate: number) => { const n = Math.round(rate * .32), x = mono(n), h = mono(n), r = noise(3); for (let i = 0; i < n; i++) h[i] = r(); eq(h, rate, 'high', 900, .6); eq(h, rate, 'bell', 3800, .8, 5); for (let i = 0; i < n; i++) { const t = i / rate; x[i] = Math.tanh(1.5 * (.85 * Math.sin(2 * Math.PI * (182 + 60 * Math.exp(-t * 60)) * t) * Math.exp(-t * 19) + .4 * Math.sin(2 * Math.PI * 331 * t) * Math.exp(-t * 26) + h[i] * .75 * Math.exp(-t * 13))) * Math.min(1, (n - i) / 400); } return level(x, .95); },
  brass: (rate: number, secs: number, fade: number, seed: number) => { const n = Math.round(rate * secs), x = mono(n), r = noise(seed), f = [317, 463, 587, 741, 1093, 1429].map((v) => v * (6.1 + .4 * (seed % 3))); for (let i = 0; i < n; i++) { const t = i / rate; let s = 0; for (const v of f) s += Math.sign(Math.sin(2 * Math.PI * v * t)); x[i] = (s * .1 + r() * .8) * (Math.exp(-t * fade) + .35 * Math.exp(-t * fade * 6)) * Math.min(1, i / 30, (n - i) / (rate * .02)); } eq(x, rate, 'high', 5200, .7); eq(x, rate, 'low', 13500, .7); return level(x, .8); },
  tom: (rate: number, f: number) => { const x = mono(rate * .4); let ph = 0; for (let i = 0; i < x.length; i++) { const t = i / rate; ph += 2 * Math.PI * f * (1 + .6 * Math.exp(-t * 26)) / rate; x[i] = Math.tanh(1.5 * Math.sin(ph) * Math.exp(-t * 8.5)) * Math.min(1, (x.length - i) / 400); } return level(x, .9); },
};
function drums(rate: number): Stereo {
  const n = Math.round(rate * STEP * 16 * BARS), l = mono(n), r = mono(n), k = kit.kick(rate), s = kit.snare(rate), hat = kit.brass(rate, .09, 42, 1), ride = kit.brass(rate, .34, 13, 2), crash = kit.brass(rate, 2.1, 2.1, 3), toms = [168, 128, 94].map((f) => kit.tom(rate, f)), R = noise(8);
  const put = (x: Mono, bar: number, st: number, a: number, pan = 0) => { const at = (bar * 16 + st) * STEP * rate; add(l, x, at, a * (1 - Math.max(0, pan)), true); add(r, x, at + 9, a * (1 + Math.min(0, pan)), true); };
  for (let b = 0; b < BARS; b++) {
    const go = RIDES[b], kicks = go ? [0, 2, 3, 6, 7, 8, 10, 11, 14, 15] : [0, 6, 8, 10, 14]; const fill = b === 7;
    for (const st of kicks) if (!fill || st < 8) put(k, b, st, st % 4 ? .82 : 1); for (const st of [4, 12]) if (!fill || st < 8) put(s, b, st, .95);
    for (let st = 0; st < 16; st += 2) if (!fill || st < 8) put(go ? hat : ride, b, st, (st % 4 ? .2 : .32) * (1 + R() * .15), go ? .35 : -.4);
    if (b % 4 === 0 || !go && b % 2 === 0) put(crash, b, 0, .42, b % 4 ? -.3 : .3); if (fill) { for (let i = 0; i < 8; i++) put(i < 2 ? s : toms[Math.min(2, (i - 2) >> 1)], b, 8 + i, .8 + .04 * i, i < 2 ? 0 : i < 4 ? .4 : i < 6 ? 0 : -.4); put(k, b, 8, 1); put(k, b, 12, 1); }
    if (b === 3) for (const st of [13, 14, 15]) put(st === 15 ? toms[2] : toms[0], b, st, .6);
  }
  const out = room(l, r, rate, .9, .22, 2); for (const c of out) for (let i = 0; i < n; i++) c[i] = Math.tanh(c[i] * 1.1); return out;
}
/** Eight bars that loop for ever, in three layers. */
export const band = {
  drums, bass: (rate: number): Stereo => { const b = bass(rate); return [b, b]; },
  guitars: (rate: number): Stereo => { const a = guitars(rate, 21, 0), b = guitars(rate, 34, .009), l = mono(a.length), r = mono(a.length); for (let i = 0; i < a.length; i++) { l[i] = a[i] * .95 + b[i] * .2; r[i] = b[i] * .95 + a[i] * .2; } return [l, r]; },
};
/** notes for the solo, two frets apart; the ones between are played a touch faster */
export const LEAD = Array.from({ length: 20 }, (_, i) => 52 + i * 2);
export const lead = (rate: number, m: number) => { const x = pluck(rate, { f: hz(m), secs: 3.2, seed: 200 + m, bright: .8, pick: .17, ring: 2.2 }); return level(x, .8); };
