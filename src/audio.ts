/** Everything you hear is worked out in the browser. There are no recordings. */
const OPEN = [82.41, 110, 146.83, 196, 246.94, 329.63];
export const CHORD = [0, 2, 2, 1, 0, 0];

function noise(seed: number) { let a = seed; return () => { a = (Math.imul(a, 1664525) + 1013904223) | 0; return a / 2147483648; }; }

/** A plucked string: a burst of noise goes round and round a delay line and loses its edge on every lap. */
function wire(rate: number, f: number, seconds: number, seed: number) {
  const S = .42, n = Math.floor(rate * seconds), out = new Float32Array(n), lap = rate / f - S, N = Math.floor(lap), frac = lap - N;
  const c = (1 - frac) / (1 + frac), loss = .001 ** (1 / (f * 5.2 * (110 / f) ** .45)), r = noise(seed), raw = new Float32Array(N), line = new Float32Array(N);
  let soft = 0; for (let i = 0; i < N; i++) { soft += (r() - soft) * .5; raw[i] = soft; }
  const pick = Math.max(1, Math.floor(N * .14)); for (let i = 0; i < N; i++) line[i] = raw[i] - raw[(i - pick + N) % N];
  let p = 0, last = 0, ax = 0, ay = 0, top = 0;
  for (let i = 0; i < n; i++) {
    const x = line[p], avg = loss * (x * (1 - S) + last * S), ap = c * avg + ax - c * ay;
    last = x; ax = avg; ay = ap; line[p] = ap; out[i] = x; p = (p + 1) % N; top = Math.max(top, Math.abs(x));
  }
  for (let i = 0; i < n; i++) out[i] *= .8 / top * Math.min(1, i / 40) * Math.min(1, (n - i) / (rate * .4));
  return out;
}

/** One block of wood knocking against another. */
function knock(rate: number, seed: number) {
  const n = Math.floor(rate * .11), out = new Float32Array(n), r = noise(seed), f = 620 + 180 * seed, g = f * 2.62;
  for (let i = 0; i < n; i++) { const t = i / rate; out[i] = (.55 * Math.sin(6.283 * f * t) * Math.exp(-t * 62) + .3 * Math.sin(6.283 * g * t) * Math.exp(-t * 105) + .35 * r() * Math.exp(-t * 420)) * Math.min(1, i / 12); }
  return out;
}

export class Sound {
  level = 0;
  private ctx?: AudioContext; private master!: GainNode; private low!: BiquadFilterNode; private bus!: GainNode; private dry!: GainNode;
  private notes: AudioBuffer[] = []; private wood: AudioBuffer[] = [];
  private live = new Set<{ src: AudioBufferSourceNode; rate: number }>(); private bright = .2; private semis = 0; private lastKnock = 0;

  /** Nothing is created until someone turns the volume up. */
  volume(v: number) {
    this.level = v;
    if (v > 0 && !this.ctx) this.open();
    if (!this.ctx) return;
    if (v > 0 && this.ctx.state === 'suspended') void this.ctx.resume();
    this.master.gain.setTargetAtTime(v * v * .95, this.ctx.currentTime, .03);
  }

  tone(bright: number) { this.bright = bright; if (this.ctx) this.low.frequency.setTargetAtTime(this.cut(), this.ctx.currentTime, .04); }
  private cut() { return 620 * 10 ** this.bright; }

  bend(semis: number) {
    if (semis === this.semis) return;
    this.semis = semis; if (!this.ctx) return;
    for (const l of this.live) l.src.playbackRate.setTargetAtTime(l.rate * 2 ** (semis / 12), this.ctx.currentTime, .008);
  }

  private open() {
    const c = this.ctx = new AudioContext({ latencyHint: 'interactive' }), rate = c.sampleRate;
    const buffer = (d: Float32Array<ArrayBuffer>) => { const b = c.createBuffer(1, d.length, rate); b.copyToChannel(d, 0); return b; };
    this.notes = OPEN.map((f, i) => buffer(wire(rate, f, 3.6, 17 + i * 91))); this.wood = Array.from({ length: 7 }, (_, i) => buffer(knock(rate, i + 1)));
    // pickup, a little drive, the tone knob, the speaker, the room
    this.bus = c.createGain(); this.bus.gain.value = .85;
    const drive = c.createWaveShaper(), curve = new Float32Array(513); for (let i = 0; i < 513; i++) curve[i] = Math.tanh((i / 256 - 1) * 1.9) / Math.tanh(1.9); drive.curve = curve; drive.oversample = '2x';
    this.low = c.createBiquadFilter(); this.low.type = 'lowpass'; this.low.frequency.value = this.cut(); this.low.Q.value = .8;
    const box = c.createBiquadFilter(); box.type = 'highpass'; box.frequency.value = 72;
    const honk = c.createBiquadFilter(); honk.type = 'peaking'; honk.frequency.value = 1900; honk.gain.value = 3; honk.Q.value = .8;
    this.dry = c.createGain(); this.dry.gain.value = 1;
    const wet = c.createConvolver(), n = Math.floor(rate * 1.7), ir = c.createBuffer(2, n, rate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch), r = noise(5 + ch); let s = 0; for (let i = 0; i < n; i++) { s += (r() - s) * (.5 - .38 * i / n); d[i] = s * Math.exp(-i / rate * 3.6); } }
    wet.buffer = ir; const wetGain = c.createGain(); wetGain.gain.value = .22;
    this.master = c.createGain(); this.master.gain.value = 0;
    const guard = c.createDynamicsCompressor(); guard.threshold.value = -12; guard.ratio.value = 6;
    this.bus.connect(drive).connect(this.low).connect(box).connect(honk).connect(this.dry);
    this.dry.connect(this.master); this.dry.connect(wet).connect(wetGain).connect(this.master); this.master.connect(guard).connect(c.destination);
  }

  /** @param s 0 is the low E */
  pluck(s: number, fret = 0, force = 1, wait = 0) {
    const c = this.ctx; if (!c || !this.level) return;
    const src = c.createBufferSource(), g = c.createGain(), rate = 2 ** (fret / 12), at = c.currentTime + wait;
    src.buffer = this.notes[s]; src.playbackRate.value = rate * 2 ** (this.semis / 12); g.gain.value = Math.min(1, .25 + .6 * force) * .62;
    src.connect(g).connect(this.bus); src.start(at);
    const l = { src, rate }; this.live.add(l); src.onended = () => this.live.delete(l);
  }

  strum(frets: number[] = CHORD, gap = .026, force = .9) { frets.forEach((f, s) => this.pluck(s, f, force, s * gap)); }

  /** Pieces landing. Many at once still make only a few knocks. */
  knock(force = .5) {
    const c = this.ctx; if (!c || !this.level || c.currentTime - this.lastKnock < .034) return;
    this.lastKnock = c.currentTime;
    const src = c.createBufferSource(), g = c.createGain(); src.buffer = this.wood[Math.floor(Math.random() * this.wood.length)];
    src.playbackRate.value = .85 + Math.random() * .4; g.gain.value = .12 + .3 * force; src.connect(g).connect(this.dry); src.start();
  }
}
