import { BARS, LEAD, STEP } from './synth';

const LOOPS = ['clean', 'shimmer', 'grit', 'choir', 'hum', 'wind'] as const; type Loop = (typeof LOOPS)[number];
const mix = (a: number, b: number, k: number) => a + (b - a) * k, S = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** loud between b and c, silent before a and after d */
const hump = (a: number, b: number, c: number, d: number, x: number) => S(a, b, x) * (1 - S(c, d, x));

/** What each stretch of the journey sounds like. */
const SCORE: Record<Loop, (t: number) => number> = {
  clean: (t) => .85 * (1 - S(4.2, 5, t)) + .3 * hump(4.2, 5, 7.6, 8.1, t),
  shimmer: (t) => .2 * hump(2.4, 3.3, 4.2, 4.6, t) + .1 * hump(4.2, 4.7, 5.4, 5.8, t) + .05 * hump(7.9, 8.3, 8.9, 9.1, t),
  hum: (t) => .3 * hump(4, 4.5, 5.5, 6, t) + .42 * hump(6.6, 7.1, 7.9, 8.2, t) + .16 * hump(9, 9.3, 9.9, 10.3, t),
  wind: (t) => .75 * hump(5.4, 5.8, 6.7, 7, t) + .5 * hump(10, 10.4, 11.2, 11.7, t) + .1 * hump(7.9, 8.2, 8.9, 9.1, t),
  grit: (t) => .5 * hump(7, 7.8, 7.95, 8.2, t) + .1 * hump(8.1, 8.3, 8.9, 9.1, t) + .8 * S(9, 9.7, t) * (1 - .45 * S(10.1, 10.7, t)),
  choir: (t) => .75 * hump(7.8, 8.2, 8.9, 9.15, t) + .2 * hump(10.2, 10.7, 11.6, 12.4, t),
};

export class Sound {
  /** the visitor wants to hear something */
  on = true;
  private bank = new Map<string, AudioBuffer>(); private waiting = new Map<string, () => void>(); private ctx?: AudioContext;
  private master!: GainNode; private meter!: AnalyserNode; private seen = new Uint8Array(256); private film!: GainNode; private open!: BiquadFilterNode; private wet!: GainNode; private fx!: GainNode; private solo!: GainNode; private bandBus!: GainNode; private bandLow!: BiquadFilterNode; private bend!: ConstantSourceNode; private wobble!: OscillatorNode; private howl!: OscillatorNode; private howlGain!: GainNode;
  private loops = new Map<Loop, { src: AudioBufferSourceNode; gain: GainNode }>(); private layers: { src: AudioBufferSourceNode; gain: GainNode }[] = []; private lead?: { gain: GainNode; src: AudioBufferSourceNode; until: number };
  private pace = 0;

  constructor() {
    const w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
    w.onmessage = (e: MessageEvent<{ name: string; ch: Float32Array<ArrayBuffer>[] }>) => { const { name, ch } = e.data; if (name === 'done') { w.terminate(); return; } const b = new AudioBuffer({ numberOfChannels: ch.length, length: ch[0].length, sampleRate: 48000 }); ch.forEach((c, i) => b.copyToChannel(c, i)); this.bank.set(name, b); this.waiting.get(name)?.(); if (this.ctx) this.startLoops(); };
    w.onerror = () => { this.on = false; };
  }
  has(name: string) { return this.bank.has(name); }
  /** resolves when a sound has been worked out */
  ready(name: string) { return this.has(name) ? Promise.resolve() : new Promise<void>((r) => this.waiting.set(name, r)); }
  get running() { return this.ctx?.state === 'running'; }
  get now() { return this.ctx?.currentTime ?? 0; }
  /** how much later than `now` something is actually heard */
  get lag() { return this.ctx ? this.ctx.baseLatency + (this.ctx.outputLatency || 0) : 0; }

  /** Call from a click, tap or key: browsers allow sound only then. */
  unlock() { if (!this.ctx) this.build(); if (this.ctx!.state !== 'running') void this.ctx!.resume(); }
  mute(quiet: boolean) { this.on = !quiet; if (this.ctx) this.master.gain.setTargetAtTime(quiet ? 0 : .8, this.now, .04); }
  /** the page has gone out of sight, or come back */
  rest(away: boolean) { if (!this.ctx) return; if (away) void this.ctx.suspend(); else void this.ctx.resume(); }

  private build() {
    const c = this.ctx = new AudioContext({ latencyHint: 'interactive' }), G = (v: number) => { const g = c.createGain(); g.gain.value = v; return g; }, F = (type: BiquadFilterType, f: number, q = .7, gain = 0) => { const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.gain.value = gain; return b; };
    const chain = (...n: AudioNode[]) => { n.reduce((a, b) => (a.connect(b), b)); };
    this.master = G(this.on ? .8 : 0); const guard = c.createDynamicsCompressor(); guard.threshold.value = -9; guard.ratio.value = 12; guard.attack.value = .003; guard.release.value = .16; this.meter = c.createAnalyser(); this.meter.fftSize = 256; 
    // the browser's compressor turns everything up as well, so bring it back down, then round off whatever still sticks out
    const trim = G(.56), round = c.createWaveShaper(), soft = new Float32Array(2049); for (let i = 0; i < 2049; i++) { const x = i / 1024 - 1, a = Math.abs(x); soft[i] = Math.sign(x) * (a < .6 ? a : .6 + .36 * Math.tanh((a - .6) / .36)); } round.curve = soft; chain(this.master, guard, trim, round, this.meter, c.destination);
    this.wet = G(1); if (this.has('hall')) { const h = c.createConvolver(); h.buffer = this.bank.get('hall')!; const out = G(.55); chain(this.wet, h, out, this.master); }
    this.film = G(1.9); this.open = F('lowpass', 900, .5); chain(this.film, this.open, this.master); const send = G(.35); chain(this.open, send, this.wet);
    this.fx = G(1); this.fx.connect(this.master);
    this.bandBus = G(1); this.bandLow = F('lowpass', 20000, .7); chain(this.bandBus, this.bandLow, this.master); const bs = G(.05); chain(this.bandLow, bs, this.wet);
    // the solo goes through its own amplifier: tighten, squash, squash again, speaker
    this.solo = G(1); const curve = (k: number, lean: number) => { const a = new Float32Array(1025); for (let i = 0; i < 1025; i++) a[i] = Math.tanh((i / 512 - 1) * k + lean) - Math.tanh(lean); return a; };
    const one = c.createWaveShaper(), two = c.createWaveShaper(); one.curve = curve(9, .22); one.oversample = '4x'; two.curve = curve(3.2, -.1); two.oversample = '4x'; const out = G(.3);
    chain(this.solo, F('highpass', 150), F('peaking', 850, .7, 6), one, F('lowpass', 6500), two, F('highpass', 110), F('peaking', 1500, .8, 3), F('peaking', 420, .9, -2), F('lowpass', 4600, .8), F('lowpass', 7000), out, this.master);
    const late = c.createDelay(1), back = G(.34), dull = F('lowpass', 2600), level = G(.3); late.delayTime.value = STEP * 6; chain(out, late, dull, level, this.master); chain(dull, back, late); const ls = G(.5); chain(out, ls, this.wet);
    this.bend = c.createConstantSource(); this.bend.offset.value = 0; this.bend.start(); this.wobble = c.createOscillator(); this.wobble.frequency.value = 5.7; this.wobble.start();
    // the note that feeds on itself
    this.howl = c.createOscillator(); this.howl.type = 'triangle'; this.howl.frequency.value = 659.3; this.howlGain = G(0); const shake = G(3); this.wobble.connect(shake); shake.connect(this.howl.frequency); chain(this.howl, this.howlGain, this.master); this.howlGain.connect(this.wet); this.howl.start();
    this.startLoops();
  }
  private startLoops() {
    for (const n of LOOPS) { if (this.loops.has(n) || !this.has(n)) continue; const c = this.ctx!, src = c.createBufferSource(), gain = c.createGain(); src.buffer = this.bank.get(n)!; src.loop = true; gain.gain.value = 0; src.playbackRate.value = .25; src.connect(gain).connect(this.film); src.start(0, Math.random() * src.buffer.duration); this.loops.set(n, { src, gain }); }
  }
  private play(name: string, to: AudioNode, gain = 1, when = 0, rate = 1) {
    const c = this.ctx, b = this.bank.get(name); if (!c || !b) return; const src = c.createBufferSource(), g = c.createGain(); src.buffer = b; src.playbackRate.value = rate; g.gain.value = gain; src.connect(g).connect(to); src.start(when); return { src, gain: g };
  }

  /** The low E, slowing down with everything else until it is only a rumble. */
  pluck(slow = 2.3) { const p = this.play('note', this.fx, .9); if (!p) return; const t = this.now, r = p.src.playbackRate; r.setValueAtTime(1, t); r.setValueAtTime(1, t + .1); r.exponentialRampToValueAtTime(.05, t + slow); p.gain.gain.setValueAtTime(.9, t + slow - .5); p.gain.gain.linearRampToValueAtTime(0, t + slow + 1.2); p.src.stop(t + slow + 1.3); p.gain.connect(this.wet); }

  /** Every frame of the journey. Scrolling faster plays the frozen note faster, and so higher and louder.
   *  @param t place on the timeline @param speed screens a second @param k how much of this to hear at all */
  journey(t: number, speed: number, k: number, dt: number) {
    if (!this.ctx) return; const v = Math.min(1.5, Math.abs(speed) / 1.1); this.pace += (v - this.pace) * (1 - Math.exp(-dt * (v > this.pace ? 7 : 2.2))); const p = this.pace, at = this.now, back = speed < -.05 ? .944 : 1;
    this.film.gain.setTargetAtTime(k * (.16 + .84 * Math.min(1, p)), at, .06); this.open.frequency.setTargetAtTime(260 * 2 ** (5.4 * Math.min(1, p) ** .6), at, .05);
    for (const [n, l] of this.loops) { l.gain.gain.setTargetAtTime(k > 0 ? SCORE[n](t) : 0, at, .08); l.src.playbackRate.setTargetAtTime((n === 'hum' ? 1 : n === 'choir' ? mix(.5, 1, Math.min(1, p)) : n === 'wind' ? mix(.5, 1.6, p / 1.5) : mix(.25, 1, Math.min(1, p) ** .7) * (p > 1 ? 1 + (p - 1) * .5 : 1)) * back, at, .07); }
    this.howlGain.gain.setTargetAtTime(k * .07 * S(10.9, 12.3, t), at, .2);
  }

  /** Time picks up speed again: everything rises until the moment it lands. */
  rise(secs: number) {
    if (!this.ctx) return; const t = this.now; this.film.gain.cancelScheduledValues(t); this.film.gain.setTargetAtTime(.9, t, .1); this.open.frequency.setTargetAtTime(9000, t, secs * .4);
    for (const [n, l] of this.loops) { const k = { clean: .5, shimmer: .12, grit: .8, choir: .2, hum: .1, wind: 1 }[n]; l.gain.gain.cancelScheduledValues(t); l.gain.gain.setTargetAtTime(k, t, secs * .35); l.src.playbackRate.cancelScheduledValues(t); l.src.playbackRate.setValueAtTime(.25, t); l.src.playbackRate.exponentialRampToValueAtTime(2.4, t + secs); }
    this.film.gain.setValueAtTime(.9, t + secs - .09); this.film.gain.linearRampToValueAtTime(0, t + secs - .05); this.howlGain.gain.cancelScheduledValues(t); this.howlGain.gain.setTargetAtTime(0, t + secs - .1, .02);
  }
  /** Everything stops, even the last chord. */
  hush() { if (!this.ctx) return; this.stopBand(0); this.silence(); const old = this.fx; old.gain.setTargetAtTime(0, this.now, .12); setTimeout(() => old.disconnect(), 900); this.fx = this.ctx.createGain(); this.fx.connect(this.master); }
  silence() { if (!this.ctx) return; for (const g of [this.film.gain, this.howlGain.gain]) { g.cancelScheduledValues(this.now); g.setTargetAtTime(0, this.now, .05); } }

  /** The chord, the thump in the chest, and everyone in the room. */
  land(big = 1) { this.play('chord', this.fx, .85 * big); this.play('boom', this.fx, .8 * big); this.cheer(.55 * big, 7); }
  thump(k = .6) { this.play('boom', this.fx, k); }
  cheer(k: number, secs: number) { const p = this.play('crowd', this.fx, 0); if (!p) return; p.src.loop = true; const t = this.now, g = p.gain.gain; g.setValueAtTime(0, t); g.linearRampToValueAtTime(k, t + .5); g.setValueAtTime(k, t + secs * .4); g.exponentialRampToValueAtTime(.001, t + secs); p.src.stop(t + secs + .1); }

  // --- the band
  /** When bar one starts, by the audio clock. */
  begun = 0;
  startBand(wait: number) {
    if (!this.ctx) { this.begun = 0; return; } this.stopBand(0); this.begun = this.now + wait; this.bandBus.gain.cancelScheduledValues(0); this.bandBus.gain.value = 1; this.bandLow.frequency.cancelScheduledValues(0); this.bandLow.frequency.value = 20000;
    for (const n of ['drums', 'bass', 'guitars']) { const p = this.play(n, this.bandBus, 0, this.begun); if (!p) continue; p.src.loop = true; p.src.loopEnd = BARS * 16 * STEP; this.layers.push(p); }
  }
  /** 0..1 for each of drums, bass and guitars */
  layer(levels: number[]) { this.layers.forEach((l, i) => l.gain.gain.setTargetAtTime(levels[i] * [.42, .34, .5][i], this.now, .12)); }
  /** Pull the plug: the record slows down and stops. */
  stopBand(secs: number) {
    const t = this.now; for (const l of this.layers) { if (secs) { l.src.playbackRate.setValueAtTime(1, t); l.src.playbackRate.exponentialRampToValueAtTime(.05, t + secs); l.gain.gain.setTargetAtTime(0, t + secs * .7, secs * .2); } l.src.stop(t + secs + .4 * Math.sign(secs)); } this.layers = [];
    if (this.lead) { const l = this.lead; if (secs) l.src.playbackRate.exponentialRampToValueAtTime(.05, t + secs); l.gain.gain.setTargetAtTime(0, t + secs * .7, .08); this.lead = undefined; }
  }

  /** One note of the solo. It rings until `until`, or until the next one. */
  sing(midi: number, when: number, until: number, force = 1) {
    if (!this.ctx) return; const m = LEAD.reduce((a, b) => Math.abs(b - midi) < Math.abs(a - midi) ? b : a), p = this.play(`lead${m}`, this.solo, 0, when, 2 ** ((midi - m) / 12)); if (!p) return; const { src, gain } = p, g = gain.gain;
    g.setValueAtTime(0, when); g.linearRampToValueAtTime(.5 + .4 * force, when + .004); this.bend.connect(src.detune); const w = this.ctx.createGain(); w.gain.setValueAtTime(0, when); w.gain.setValueAtTime(0, when + .28); w.gain.linearRampToValueAtTime(34, when + .7); this.wobble.connect(w).connect(src.detune);
    const old = this.lead; if (old && old.until > when) { old.gain.gain.cancelScheduledValues(when); old.gain.gain.setTargetAtTime(0, when, .006); old.src.stop(when + .1); } src.onended = () => { this.bend.disconnect(src.detune); w.disconnect(); this.wobble.disconnect(w); };
    this.lead = { gain, src, until: 1e9 }; if (until < 1e8) this.choke(until);
  }
  /** Lift the finger. */
  choke(when: number) { const l = this.lead; if (!l || l.until < when) return; const t = Math.max(when, this.now); l.until = t; l.gain.gain.setTargetAtTime(0, t, .05); l.src.stop(t + .5); }
  /** Lean on the tremolo arm. */
  lean(semis: number) { if (this.ctx) this.bend.offset.setTargetAtTime(semis * 100, this.now, .025); }

  /** How loud it is right now, 0..1. */
  get loud() { if (!this.running || !this.on) return 0; this.meter.getByteTimeDomainData(this.seen); let s = 0; for (const v of this.seen) s += ((v - 128) / 128) ** 2; return Math.min(1, Math.sqrt(s / this.seen.length) * 4.2); }
}
