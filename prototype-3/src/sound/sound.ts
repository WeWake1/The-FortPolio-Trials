// Plays what the synth has worked out: loops that keep time with the song, single sounds on top, and two amplifiers for the visitor.
import { BAR, LOOP, STEP, when as swung } from '../song.ts';
import { AIR, LOOPS, MIX, NOTES, SOUNDS, type Loop, type Name } from './mix.ts';

const SPAN = BAR * LOOP;
interface Voice { src: AudioBufferSourceNode; gain: GainNode; pan: StereoPannerNode }
interface Shot { /** loudness */ k?: number; /** by the audio clock; left out means now */ at?: number; pan?: number; rate?: number; /** how much of the street answers */ echo?: number; loop?: boolean; /** seconds into the sound to begin at */ from?: number }

export class Sound {
  /** the visitor wants to hear something */
  on = true;
  /** the audio clock when the song began, and how many seconds of the song have been left out since */
  begun = 0; skipped = 0;
  private bank = new Map<Name, AudioBuffer>(); private waiting = new Map<Name, (() => void)[]>(); private lost = false; private ctx?: AudioContext;
  private master!: GainNode; private wet!: GainNode; private bus!: { street: GainNode; town: GainNode; air: GainNode; fx: GainNode; tail: GainNode; crunch: GainNode; solo: GainNode; clean: GainNode }; private near!: BiquadFilterNode; private haze!: BiquadFilterNode; private bend!: ConstantSourceNode; private wobble!: OscillatorNode;
  private loops = new Map<Loop, Voice>(); private want = new Map<Loop, number>(); private pans = new Map<Loop, number>(); private held: (Voice | undefined)[] = []; private lead?: Voice & { until: number };

  constructor(rate = 48000, hands = 2) {
    let next = 0; for (let i = 0; i < hands; i++) {
      const w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' }), go = () => { if (next < SOUNDS.length) w.postMessage({ name: SOUNDS[next++], rate }); else w.terminate(); };
      w.onmessage = (e: MessageEvent<{ name: Name; rate: number; ch: Float32Array<ArrayBuffer>[] }>) => { const { name, ch } = e.data, b = new AudioBuffer({ numberOfChannels: ch.length, length: ch[0].length, sampleRate: e.data.rate }); ch.forEach((c, j) => b.copyToChannel(c, j)); this.bank.set(name, b); this.waiting.get(name)?.forEach((f) => f()); this.waiting.delete(name); this.hang(); go(); };
      // no sound is a pity, but it must not keep anyone waiting
      w.onerror = () => { this.lost = true; for (const l of this.waiting.values()) l.forEach((f) => f()); this.waiting.clear(); }; go();
    }
  }
  has(name: Name) { return this.bank.has(name); }
  /** resolves once a sound has been worked out */
  ready(name: Name) { return this.has(name) || this.lost ? Promise.resolve() : new Promise<void>((r) => { const l = this.waiting.get(name) ?? []; l.push(r); this.waiting.set(name, l); }); }

  // --- clocks
  get running() { return this.ctx?.state === 'running'; }
  get now() { return this.ctx?.currentTime ?? 0; }
  /** how much later than `now` something is actually heard */
  get lag() { return this.ctx ? this.ctx.baseLatency + (this.ctx.outputLatency || 0) : 0; }
  /** seconds into the song, as the visitor hears it; undefined if the browser keeps us quiet */
  get heard() { return this.running && this.begun ? this.now - this.lag - this.begun + this.skipped : undefined; }
  /** second `t` of the song, by the audio clock */
  when(t: number) { return this.begun + t - this.skipped; }
  /** The next sixteenth, or every second or fourth of them. If one went by a moment ago, now is close enough. */
  next(every = 1, grace = .035) { const t = this.now - this.begun + this.skipped; if (!this.begun || t < 0) return this.now; const u = t % SPAN; let s = Math.max(0, (Math.floor(u / STEP / every) - 1) * every); while (swung(s) < u - grace) s += every; return Math.max(this.now, this.when(t - u + swung(s))); }

  /** Call from a click, tap or key: browsers allow sound only then. */
  unlock() { if (!this.ctx) this.build(); if (this.ctx!.state !== 'running') void this.ctx!.resume(); }
  mute(quiet: boolean) { this.on = !quiet; if (this.ctx) this.master.gain.setTargetAtTime(quiet ? 0 : .8, this.now, .04); }
  /** the page has gone out of sight, or come back */
  rest(away: boolean) { if (!this.ctx) return; if (away) void this.ctx.suspend(); else void this.ctx.resume(); }

  private build() {
    const c = this.ctx = new AudioContext({ latencyHint: 'interactive' }), G = (v: number) => { const g = c.createGain(); g.gain.value = v; return g; }, F = (type: BiquadFilterType, f: number, q = .7, gain = 0) => { const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.gain.value = gain; return b; }, chain = (...n: AudioNode[]) => { n.reduce((a, b) => (a.connect(b), b)); };
    this.master = G(this.on ? .8 : 0); const guard = c.createDynamicsCompressor(); guard.threshold.value = -9; guard.ratio.value = 12; guard.attack.value = .003; guard.release.value = .16;
    // the browser's compressor turns everything up as well, so bring it back down, then round off whatever still sticks out
    const trim = G(.56), round = c.createWaveShaper(), soft = new Float32Array(2049); for (let i = 0; i < 2049; i++) { const x = i / 1024 - 1, a = Math.abs(x); soft[i] = Math.sign(x) * (a < .6 ? a : .6 + .36 * Math.tanh((a - .6) / .36)); } round.curve = soft; chain(this.master, guard, trim, round, c.destination);
    this.wet = G(1); void this.ready('hall').then(() => { const b = this.bank.get('hall'); if (!b) return; const h = c.createConvolver(); h.buffer = b; chain(this.wet, h, G(.55), this.master); });
    this.bus = { street: G(1), town: G(1), air: G(1), fx: G(1), tail: G(1), crunch: G(1), solo: G(1), clean: G(1) }; const { street, town, air, fx, crunch, solo, clean } = this.bus;
    this.near = F('lowpass', 20000, .5); chain(street, this.near, this.master); chain(this.near, G(.16), this.wet); this.haze = F('lowpass', 20000, .5); chain(town, this.haze, this.master); chain(this.haze, G(.05), this.wet); air.connect(this.master); fx.connect(this.master); this.bus.tail.connect(this.wet);
    chain(clean, F('highpass', 90), F('peaking', 2600, .8, 3), this.master); chain(clean, G(.7), this.wet);
    const curve = (k: number, lean: number) => { const a = new Float32Array(1025); for (let i = 0; i < 1025; i++) a[i] = Math.tanh((i / 512 - 1) * k + lean) - Math.tanh(lean); return a; }, shaper = (k: number, lean: number) => { const s = c.createWaveShaper(); s.curve = curve(k, lean); s.oversample = '4x'; return s; };
    // whole chords go through an amplifier that is only just breaking up
    { const out = G(.36); chain(crunch, F('highpass', 120), F('peaking', 700, .7, 3), shaper(3.4, .16), F('highpass', 90), F('peaking', 2400, .9, 4), F('peaking', 430, .9, -3), F('lowpass', 5200, .8), out, this.master); chain(out, G(.4), this.wet); }
    // the solo goes through its own: tighten, squash, squash again, speaker
    { const out = G(.205); chain(solo, F('highpass', 150), F('peaking', 850, .7, 6), shaper(9, .22), F('lowpass', 6500), shaper(3.2, -.1), F('highpass', 110), F('peaking', 1500, .8, 3), F('peaking', 420, .9, -2), F('lowpass', 4600, .8), F('lowpass', 7000), out, this.master);
      const late = c.createDelay(1), back = G(.34), dull = F('lowpass', 2600); late.delayTime.value = STEP * 6; chain(out, late, dull, G(.3), this.master); chain(dull, back, late); chain(out, G(.5), this.wet); }
    this.bend = c.createConstantSource(); this.bend.offset.value = 0; this.bend.start(); this.wobble = c.createOscillator(); this.wobble.frequency.value = 5.7; this.wobble.start(); this.hang();
  }
  private voice(name: Name, to: AudioNode, k: number, pan = 0, rate = 1): Voice | undefined { const c = this.ctx, b = this.bank.get(name); if (!c || !b) return; const src = c.createBufferSource(), gain = c.createGain(), p = c.createStereoPanner(); src.buffer = b; src.playbackRate.value = rate; gain.gain.value = k; p.pan.value = pan; src.connect(gain).connect(p).connect(to); return { src, gain, pan: p }; }

  // --- loops. They all run from the moment the song begins, silently, so that opening one is always in time.
  private hang() {
    if (!this.ctx) return;
    for (const n of [...LOOPS, ...AIR] as Loop[]) {
      const air = (AIR as readonly string[]).includes(n); if (this.loops.has(n) || !this.has(n) || (!air && !this.begun)) continue; const town = n in MIX.town && !(n in MIX.street), v = this.voice(n, air ? this.bus.air : town ? this.bus.town : this.bus.street, 0, this.pans.get(n) ?? 0)!, from = Math.max(this.now + .03, air ? 0 : this.begun);
      v.src.loop = true; if (!air) v.src.loopEnd = SPAN; v.src.start(from, air ? 0 : (from - this.begun) % SPAN); const k = this.want.get(n) ?? 0; if (k) v.gain.gain.setTargetAtTime(k, from, .02); this.loops.set(n, v);
    }
  }
  /** The song starts in `wait` seconds. */
  begin(wait = .06) { this.stop(); this.skipped = 0; if (!this.ctx) return; this.begun = this.now + wait; this.hang(); }
  /** How loud a loop is from `at` on, by the audio clock. */
  open(n: Loop, k: number, at = 0, soft = .004) { this.want.set(n, k); const g = this.loops.get(n)?.gain.gain; if (!g) return; const t = Math.max(this.now, at); g.cancelScheduledValues(t); g.setTargetAtTime(k, t, soft); }
  /** how fast a loop goes round; 1 is how it was made */
  pace(n: Loop, k: number) { this.loops.get(n)?.src.playbackRate.setTargetAtTime(k, this.now, .08); }
  /** where in the picture a player stands, -1..1 */
  place(n: Loop, pan: number) { if (Math.abs((this.pans.get(n) ?? 9) - pan) < .03) return; this.pans.set(n, pan); this.loops.get(n)?.pan.pan.setTargetAtTime(pan, this.now, .06); }
  /** 0 is right next to us, 1 is far below */
  distance(street: number, town: number) { if (!this.ctx) return; const f = (k: number) => 20000 * .02 ** Math.min(1, Math.max(0, k)); this.near.frequency.setTargetAtTime(f(street), this.now, .08); this.haze.frequency.setTargetAtTime(f(town), this.now, .08); }
  /** the band steps back for a soloist */
  duck(k: number) { if (this.ctx) this.bus.town.gain.setTargetAtTime(1 - k, this.now, .15); }
  /** Every loop that belongs to the song falls silent. */
  close(at = 0, soft = .004) { for (const n of LOOPS) this.open(n, 0, at, soft); }
  stop() { for (const [n, v] of this.loops) { if ((AIR as readonly string[]).includes(n)) continue; v.gain.gain.cancelScheduledValues(this.now); v.gain.gain.setTargetAtTime(0, this.now, .02); v.src.stop(this.now + .2); this.loops.delete(n); } for (const n of LOOPS) this.want.delete(n); this.begun = 0; }

  // --- one at a time
  shot(name: Name, { k = 1, at = 0, pan = 0, rate = 1, echo = 0, loop = false, from = 0 }: Shot = {}) { const v = this.ctx && this.voice(name, this.bus.fx, k, pan, rate); if (!v) return; if (echo) { const s = this.ctx!.createGain(); s.gain.value = echo; v.pan.connect(s).connect(this.bus.tail); } v.src.loop = loop; v.src.start(Math.max(this.now, at), from); return v; }
  fade(v: Voice | undefined, at: number, soft: number) { if (!v) return; const t = Math.max(this.now, at); v.gain.gain.cancelScheduledValues(t); v.gain.gain.setTargetAtTime(0, t, soft); v.src.stop(t + soft * 7); }
  /** Whatever is still ringing stops at this moment, however it was started. What is started from now on does not. */
  hush(soft = .02, at = 0) { if (!this.ctx) return; const t = Math.max(this.now, at); for (const [n, to] of [['fx', this.master], ['tail', this.wet]] as const) { const old = this.bus[n]; old.gain.setTargetAtTime(0, t, soft); setTimeout(() => old.disconnect(), 1000 * (t - this.now + soft * 9)); (this.bus[n] = this.ctx.createGain()).connect(to); } this.held.forEach((v) => v && this.fade(v, t, soft)); this.held = []; this.choke(t); }

  // --- six strings. Each can sound only one note, like the ones on a guitar.
  private note(midi: number, to: AudioNode, k: number, pan = 0) { const m = NOTES.reduce((a, b) => Math.abs(b - midi) < Math.abs(a - midi) ? b : a), v = this.ctx && this.voice(`note-${m}`, to, k, pan, 2 ** ((midi - m) / 12)); if (v) this.tie(v, this.bend); return v; }
  /** let something pull on the pitch of a note; where a browser cannot do that, the note stays straight */
  private tie(v: Voice, to: AudioNode, on = true) { if (!v.src.detune) return; if (on) to.connect(v.src.detune); else to.disconnect(v.src.detune); }
  /** @param clean straight into the street, with no amplifier */
  pick(string: number, midi: number, force = 1, at = 0, clean = false, pan = 0) { if (!this.ctx) return; const v = this.note(midi, clean ? this.bus.clean : this.bus.crunch, 0, pan); if (!v) return; const t = Math.max(this.now, at); v.gain.gain.setValueAtTime(0, t); v.gain.gain.linearRampToValueAtTime(force * (clean ? .5 : .42), t + .003); v.src.start(t); const old = this.held[string]; if (old) this.fade(old, t, clean ? .05 : .01); v.src.onended = () => this.tie(v, this.bend, false); this.held[string] = v; }
  /** One note of the solo. It rings until `until`, or until the next one. */
  sing(midi: number, at: number, until: number, force = 1) {
    if (!this.ctx) return; const v = this.note(midi, this.bus.solo, 0); if (!v) return; const t = Math.max(this.now, at), g = v.gain.gain; g.setValueAtTime(0, t); g.linearRampToValueAtTime(.5 + .4 * force, t + .004); v.src.start(t);
    const w = this.ctx!.createGain(); w.gain.value = 0; w.gain.setValueAtTime(0, t + .28); w.gain.linearRampToValueAtTime(34, t + .7); this.wobble.connect(w); this.tie(v, w); if (this.lead && this.lead.until > t) this.fade(this.lead, t, .006);
    v.src.onended = () => { this.tie(v, this.bend, false); w.disconnect(); this.wobble.disconnect(w); }; this.lead = { ...v, until: 1e9 }; if (until < 1e8) this.choke(until);
  }
  /** Lift the finger. */
  choke(at: number) { const l = this.lead; if (!l || l.until < at) return; l.until = Math.max(at, this.now); this.fade(l, l.until, .05); }
  /** Lean on the tremolo arm: this many semitones. */
  lean(semis: number) { if (this.ctx) this.bend.offset.setTargetAtTime(semis * 100, this.now, .025); }
}
