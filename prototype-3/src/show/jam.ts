// Moves and lights every vehicle: what each of the band does on its own notes, and what the other two and a half thousand make of it.
import { FULL, PARTS, type Member } from '../song';
import { dice, type Plan } from '../world/plan';
import { BRAKE, HEAD, KINDS, LEFT, LIFT, PITCH, RIGHT, ROLL, ROW, type Traffic } from '../world/traffic';
import { chase, clamp, fade, Line, mix, spring } from './line';

export const LINE = Object.fromEntries(Object.entries({ ...PARTS, kick: FULL.kick, snare: FULL.snare, hat: FULL.hat, dhol: FULL.dhol, stick: FULL.stick, chug: FULL.chug, stab: FULL.stab }).map(([k, h]) => [k, new Line(h)])) as Record<Member | 'tick' | 'whistle' | 'kick' | 'snare' | 'hat' | 'dhol' | 'stick' | 'chug' | 'stab', Line>;
export type Driver = Exclude<Member, 'cow'>;
export const DRIVERS: Driver[] = ['bullet', 'bus', 'truck', 'auto', 'pothole', 'taxi', 'scooter'];
/** how high each kind jumps, and how far it tips */
const HOP = [.10, .07, .06, .055, .035, .035, .05, .05], TIP = [.05, .025, .02, .02, .008, .010, .05, .05], BINS = 320, REACH = 5;

export class Jam {
  /** the second of the song from which each of them plays; Infinity for whoever is still only waiting */
  readonly since: Record<Member, number> = { bullet: Infinity, bus: Infinity, truck: Infinity, auto: Infinity, cow: Infinity, taxi: Infinity, scooter: Infinity, pothole: Infinity };
  /** everyone losing patience at once, 0..1 */ panic = 0;
  /** indicators keeping time instead of doing as they please */ sync = 0;
  /** how much the rest of the jam jumps about, and how far from the front row that has spread, in metres */ hop = 0; spread = 1e4;
  /** the body in red and the pickguard in white, 0..1; before that everyone simply has a foot on the brake */ guitar = 0;
  /** every lamp on every vehicle: the body, then the pickguard. Until the two are told apart, the first is for everyone */ power = [1, 1];
  /** brightness that runs outwards from the bridge with the drum */ beat = 0;
  /** 0..1 for each vehicle: what is written across the body in brake lights */ mask?: Float32Array; ink = 0;
  /** hits of the band, 0..1, for whoever wants to glow along */ readonly hit: Record<Member, number> = { bullet: 0, bus: 0, truck: 0, auto: 0, cow: 0, taxi: 0, scooter: 0, pothole: 0 };
  /** somebody has just been touched, and jumped */ private poked = new Map<number, number>();
  private far: Float32Array; private from: Float32Array; private luck: Float32Array; private rate: Float32Array; private wave = new Float32Array(BINS); private wave2 = new Float32Array(BINS); private light = new Float32Array(BINS); private wheel = 0; private nose = 0;
  constructor(readonly t: Traffic, plan: Plan) {
    const D = dice(313), n = t.n; this.far = new Float32Array(n); this.from = new Float32Array(n); this.luck = new Float32Array(n); this.rate = new Float32Array(n);
    for (let i = 0; i < n; i++) { const x = t.home[i * 3], z = t.home[i * 3 + 1]; this.far[i] = Math.hypot(x - 106, z - 1); this.from[i] = Math.hypot(x - plan.d.bridge, z); this.luck[i] = D(); this.rate[i] = 1.35 + D() * .5; }
  }
  poke(i: number, at: number) { this.poked.set(i, at); }
  /** @param t seconds into the song, below zero before it starts @param now a clock that never stops */
  update(t: number, now: number, dt: number) {
    const { rows: r, n } = this.t, live = t >= 0;
    // what a kick does to someone this far away: worked out once for every distance instead of once for every vehicle
    for (let b = 0; b < BINS; b++) { const late = t - b / BINS * REACH; this.wave[b] = live && this.hop > 0 && late > 0 ? LINE.kick.sum(late, (a, h) => h.v * spring(a, 7, 19), .8) : 0; this.wave2[b] = live && this.hop > 0 && late > 0 ? LINE.snare.sum(late, (a, h) => h.v * spring(a, 8, 22), .8) : 0; this.light[b] = live && this.beat > 0 && late > 0 ? LINE.kick.sum(late, (a, h) => h.v * fade(a, 7), .7) : 0; }
    const tick = live && this.sync > 0 ? LINE.tick.last(t) : undefined, strong = tick ? tick[0].v === 1 : false, wink = tick ? fade(tick[1], 7) * 1.3 : 0, g = this.guitar;
    for (let i = 0; i < n; i++) {
      const o = i * ROW, d = this.far[i], luck = this.luck[i], k = this.t.type[i], w = this.t.white[i], power = w && g > .5 ? this.power[1] : this.power[0]; let lift = 0, pitch = 0, roll = 0, brake = 1, head = 0;
      if (d < 46) { const s = now * (13 + luck * 7) * 6.28; lift = Math.sin(s) * .0035; roll = Math.sin(s * .5 + luck * 9) * .0022; }
      if (this.hop > 0 && d < this.spread) { const b = Math.min(BINS - 1, d / 85 / REACH * BINS | 0), a = (luck < .62 ? this.wave[b] : this.wave2[b]) * this.hop * clamp((this.spread - d) / 14); lift += a * HOP[k] * (.7 + .6 * luck); pitch = a * TIP[k] * (luck < .3 ? -1 : 1); roll += a * TIP[k] * .7 * (luck * 2 - 1); }
      if (this.panic > 0 && d < 150) { const s = Math.floor(now * 4.4 + luck * 7), q = Math.sin((i * 12.9898 + s * 78.233)) * 43758.5453, f = q - Math.floor(q); if (f < this.panic * .62) { const a = (now * 4.4 + luck * 7) % 1 / 4.4; head = 1.1 * this.panic; lift += spring(a, 9, 30) * HOP[k] * .6; } }
      const left = o + LEFT, right = o + RIGHT; if (this.sync < .5) { const on = luck < .42 && Math.sin((now * this.rate[i] + luck * 5) * 6.28) > 0 ? 1 : 0; r[left] = luck < .2 ? on : 0; r[right] = luck >= .2 ? on : 0; } else { const on = luck < .8 && d < 190 ? wink * power : 0; r[left] = strong ? on : 0; r[right] = strong ? 0 : on; }
      if (g > 0) { const beat = this.beat ? this.light[Math.min(BINS - 1, this.from[i] / 170 / REACH * BINS | 0)] * this.beat : 0, full = w ? 0 : .72 + .62 * beat; brake = mix(brake, full, g); head = mix(head, w ? .72 + .5 * beat : 0, g); if (this.ink > 0 && this.mask) { const m = this.mask[i]; brake = mix(brake, m * 1.5, this.ink); head = mix(head, w ? m * .9 : 0, this.ink); if (w) brake *= 1 - this.ink; } }
      r[o + LIFT] = lift; r[o + PITCH] = pitch; r[o + ROLL] = roll; r[o + BRAKE] = brake * power; r[o + HEAD] = head * power;
    }
    for (const m of DRIVERS) this.play(m, t, dt); this.hit.cow = LINE.cow.sum(t, (a, h) => h.v * fade(a, 9), .6, this.since.cow);
    for (const [i, at] of this.poked) { const a = now - at; if (a > 1.2) { this.poked.delete(i); continue; } r[i * ROW + LIFT] += spring(a, 6, 22) * .16; r[i * ROW + ROLL] += spring(a, 6, 17) * .05; r[i * ROW + HEAD] = Math.max(r[i * ROW + HEAD], fade(a, 6) * 1.2 * this.power[0]); }
  }
  /** Seven instruments with wheels. */
  private play(m: Driver, t: number, dt: number) {
    const i = this.t.named.get(m); if (i === undefined) return; const r = this.t.rows, o = i * ROW, from = this.since[m], L = LINE[m]; let lift = 0, pitch = 0, roll = 0; const hit = this.hit[m] = L.sum(t, (a, h) => h.v * fade(a, 8), .7, from), knock = L.sum(t, (a, h) => h.v * spring(a, 7.5, 21), .9, from);
    if (m === 'bullet') { lift = .045 * knock; pitch = .06 * knock; roll = .025 * L.sum(t, (a, _, j) => (j % 2 ? 1 : -1) * spring(a, 6, 14), .9, from); }
    // the air goes out, the bus kneels, and gets up again in its own time
    else if (m === 'bus') { const k = L.sum(t, (a, h) => h.v * (a < .06 ? a / .06 : Math.exp(-(a - .06) * 4.2)), 1.4, from); lift = -.17 * k; roll = -.030 * k; pitch = -.012 * k; }
    else if (m === 'truck') { lift = .085 * knock; pitch = .030 * L.sum(t, (a, h) => ((h.m ?? 40) - 38) / 6 * spring(a, 6, 16), .9, from); roll = .012 * knock; }
    else if (m === 'auto') { lift = .065 * knock; roll = .055 * L.sum(t, (a, h, j) => h.v * (j % 2 ? 1 : -1) * spring(a, 9, 26), .6, from); }
    else if (m === 'taxi') { lift = .17 * Math.max(0, knock); pitch = .05 * knock; }
    // one wheel of it is in the hole, and gets out, and falls back in
    else if (m === 'pothole') { const k = L.sum(t, (a, h) => h.v * Math.exp(-a * 5.5) * Math.cos(a * 17), 1.1, from), sit = t >= from ? .32 : 1; pitch = -.075 * (sit + 1.15 * k) * .8; lift = -.045 * (sit + k); roll = .045 * (sit + k) * .8; }
    // the front wheel goes as high as the tune does
    else { const l = L.last(t, from), up = l && l[1] < .5 ? clamp((l[0].m! - 63) / 16) : 0; this.wheel = chase(this.wheel, up, up > this.wheel ? 26 : 9, dt); this.nose = chase(this.nose, knock, 30, dt); pitch = .62 * this.wheel + .05 * this.nose; lift = Math.sin(pitch) * .60 + .02 * Math.max(0, knock); roll = .05 * Math.sin(t * 6.283) * this.wheel; }
    if (m === 'pothole' || t >= from) { r[o + LIFT] = r[o + LIFT] * .3 + lift; r[o + PITCH] = pitch; r[o + ROLL] = roll; } if (t >= from && this.guitar < .5) { r[o + BRAKE] = (.55 + 1.5 * hit) * this.power[0]; if (m === 'taxi') r[o + HEAD] = hit * 1.5 * this.power[0]; if (m === 'bullet' || m === 'scooter') r[o + HEAD] = (.25 + .9 * hit) * this.power[0]; }
  }
  /** Which vehicles stand under a drawing. `at` gives 0..1 for a place on the ground. */
  draw(at: (x: number, z: number) => number) { const m = this.mask ??= new Float32Array(this.t.n); for (let i = 0; i < m.length; i++) m[i] = at(this.t.home[i * 3], this.t.home[i * 3 + 1]); }
  reset() { for (const m of Object.keys(this.since) as Member[]) this.since[m] = Infinity; this.panic = this.sync = this.hop = this.guitar = this.beat = this.ink = 0; this.power = [1, 1]; this.spread = 1e4; this.poked.clear(); }
}
export const TYPES = KINDS;
