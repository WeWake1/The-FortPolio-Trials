// Green. Two and a half thousand vehicles go up the neck in six streams, one for every string, and one of them will not start.
import { CRANK } from '../sound/strokes';
import type { City } from '../world/city';
import { dice } from '../world/plan';
import { BRAKE, HEAD, LEFT, LIFT, PITCH, RIGHT, ROLL, ROW, KINDS, X, Y, YAW, Z } from '../world/traffic';
import { over, path, round, street, view, type Pose } from './camera';
import { clamp, fade, mix, smooth, spring } from './line';

/** when the starter handle is pulled, when the engine runs, how fast it goes, when it gets to the nut */
export const PULL = 17.2, RIDE = PULL + 3.4; const FAST = 19, PICK = 1.4, SLOW = 6.3;
/** frets on the G string that suit the song, from the stop line up to the open string. The further up the neck, the longer until the next one */
const NOTES: [number, number, number[]][] = [[19, 74, [43, 50]], [16, 71, []], [14, 69, [48]], [12, 67, []], [9, 64, [40, 47]], [7, 62, []], [4, 59, [50]], [2, 57, []], [0, 55, [43, 59, 62, 67]]];
const LUT = 12;

const twelfth = (x: number) => Math.exp(-(((x - 183.5) / 11) ** 2));
export class Leave {
  /** seconds since the light changed */ e = -1; /** the auto on its own */ ride = { x: 101.4, z: 1.75, yaw: 0, v: 0 };
  private kind: Uint8Array; private lane: Uint8Array; private start: Float32Array; private pace: Float32Array; private curve: Float32Array; private len: Float32Array; private dist: number[] = [0]; private aspect = 0; private way!: (t: number) => Pose; private luck: Float32Array;
  constructor(private city: City) {
    const T = city.traffic, n = T.n, D = dice(1201), plan = city.plan, stay = T.named.get('auto')!; this.kind = new Uint8Array(n); this.lane = new Uint8Array(n); this.start = new Float32Array(n); this.pace = new Float32Array(n); this.curve = new Float32Array(n * (LUT + 1) * 2); this.len = new Float32Array(n); this.luck = Float32Array.from({ length: n }, () => D());
    const rest: number[] = []; for (let i = 0; i < n; i++) { const x = T.home[i * 3], z = T.home[i * 3 + 1]; if (i === stay) { this.kind[i] = 2; continue; } if (x > 95.4 && x < 121 && Math.abs(z) < 17.5) { this.lane[i] = clamp(Math.round(z / 5.21 + 2.5), 0, 5); this.start[i] = .62 + (118 - x) * .072 + this.luck[i] * .22; this.pace[i] = [3.6, 3.9, 3.8, 3.6, 2.5, 2.3, 5.6, 5.4][T.type[i]]; this.kind[i] = 0; } else { this.kind[i] = 1; rest.push(i); } }
    // the front row knows each other by now
    const own: Record<string, [number, number]> = { scooter: [.30, 6.4], pothole: [1.15, 3.4], truck: [1.0, 2.3], bus: [.95, 2.4], bullet: [1.5, 4.6], taxi: [2.15, 3.8] }; for (const [k, [s, a]] of Object.entries(own)) { const i = T.named.get(k); if (i !== undefined) { this.kind[i] = 0; this.start[i] = s; this.pace[i] = a; this.lane[i] = { scooter: 2, pothole: 1, truck: 2, bus: 4, bullet: 3, taxi: 3 }[k]!; } }
    // everyone else: along the horns, round the corner, into a lane. Shortest way first
    for (const i of rest) { const x = T.home[i * 3], z = T.home[i * 3 + 1], horn = x > 84 && Math.abs(z) > 17; this.len[i] = horn ? (x - 78) + Math.abs(z) + 24 : Math.hypot(100 - x, z * .9); }
    rest.sort((a, b) => this.len[a] - this.len[b]); const queue = [0, 0, 0, 0, 0, 0], at = [2.7, 2.35, 2.9, 3.0, 2.5, 2.8]; const share = 2496 / n;
    for (const i of rest) {
      const x = T.home[i * 3], z = T.home[i * 3 + 1]; let l = 0, best = 1e9; for (let k = 0; k < 6; k++) { const c = queue[k] + Math.abs((k - 2.5) * 5.4 - clamp(z * .4, -14, 14)) * .8; if (c < best) { best = c; l = k; } } const q = queue[l]++; this.lane[i] = l; this.start[i] = at[l]; at[l] += (.42 * Math.exp(-q / 9) + .0205) * share;
      const zl = plan.string(l, 100), horn = x > 84 && Math.abs(z) > 17, P = horn ? [x, z, mix(x, 74, .92), z * 1.0, 66, zl * 2.2, 100, zl] : [x, z, x + (100 - x) * .34, mix(z, zl, .12), x + (100 - x) * .62, zl + (z - zl) * .10, 100, zl]; let s = 0, px = x, pz = z;
      for (let k = 0; k <= LUT; k++) { const u = k / LUT, v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u, cx = a * P[0] + b * P[2] + c * P[4] + d * P[6], cz = a * P[1] + b * P[3] + c * P[5] + d * P[7]; s += Math.hypot(cx - px, cz - pz); this.curve[(i * (LUT + 1) + k) * 2] = px = cx; this.curve[(i * (LUT + 1) + k) * 2 + 1] = pz = cz; } this.len[i] = Math.max(.5, s);
    }
    for (let k = 1; k < 700; k++) this.dist.push(this.dist[k - 1] + this.speed(k * .05) * .05);
  }
  private speed(e: number) { return e < 0 ? 0 : 9 + 56 * smooth(4, 10, e); }
  private far(e: number) { const k = clamp(e / .05, 0, 698), i = k | 0; return mix(this.dist[i], this.dist[i + 1], k - i); }
  /** where a lane runs, with a way round the auto and the cow, and round the trees */
  private side(l: number, x: number) { const z = this.city.plan.string(l, x); return z + (l === 3 ? 2.75 * smooth(92, 98.5, x) * (1 - smooth(114, 126, x)) + .5 * smooth(116, 124, x) : l === 2 ? -.5 * smooth(116, 124, x) : 0); }
  /** the auto goes round the cow like everybody else, and between the two trees at the twelfth */
  private alone(x: number) { return mix(1.75 + 3.45 * smooth(102, 109.2, x), this.city.plan.string(3, x) + .85, smooth(113.6, 124, x)) - 2.7 * twelfth(x) + (x > 350 ? smooth(358, 404, x) * 7.0 : 0); }
  /** seconds after setting off at which it gets to x */
  private reach(x: number) { let t = (x - 101.4) / FAST + PICK; for (let k = 0; k < 8; k++) t = (x - 101.4) / FAST + PICK * (1 - Math.exp(-t / PICK)); return t; }
  private along(t: number) { if (t <= 0) return 101.4; const end = this.nut; if (t < end) return 101.4 + FAST * (t - PICK * (1 - Math.exp(-t / PICK))); const s = Math.min(SLOW, t - end); return 356.4 + FAST * s - FAST * s * s / (2 * SLOW); }
  private nut = this.reach(356.4);
  get done() { return RIDE + this.nut + SLOW; }
  /** when we let it go on without us */ get parting() { return RIDE + this.nut + .2; }
  /** the auto's lamp, for whatever answers to it */ get beam() { return this.e > PULL + 1.6 ? this.ride.x + 1.4 : -1e3; }
  /** every note of the way: seconds since green, the melody, and what goes under it */
  notes() { const { frets, nutX } = this.city.plan.d; return NOTES.map(([f, m, low]) => ({ at: RIDE + this.reach(f ? frets[f - 1] : nutX), x: f ? frets[f - 1] : nutX, fret: f, midi: m, low })); }

  /** For someone who asked for less movement: from when on, and the moment whose view is held until the next one. Once for every sign, as if somebody had left a camera there. */
  stills(): [number, number][] { return [[4.2, 8.3], [11, 14], [PULL - .9, PULL - .5], ...[...this.city.signs.at.map((x) => x - 22), 341].map((x) => [RIDE + this.reach(x), RIDE + this.reach(x)] as [number, number]), [this.done - 2.6, this.done], [this.done + 9, this.done + 16]]; }

  /** Everyone's place at this moment. Runs after the jam has had its say about hopping and swaying. */
  update(e: number, dt: number) {
    this.e = e; if (e < 0) return; const T = this.city.traffic, r = T.rows, n = T.n, sky = smooth(4.8, 7, e);
    for (let i = 0; i < n; i++) {
      const o = i * ROW, x0 = T.home[i * 3], z0 = T.home[i * 3 + 1], yaw0 = T.home[i * 3 + 2], k = this.kind[i], l = this.lane[i]; if (k === 2) continue; let x = x0, z = z0, yaw = yaw0, v = 0;
      if (k === 0) { const t = e - this.start[i]; if (t > 0) { const top = 24 + 40 * smooth(4, 10, e), a = this.pace[i], up = top / a; const q = t < up ? .5 * a * t * t : .5 * a * up * up + top * (t - up); v = Math.min(top, a * t); x = x0 + q; const cow = l === 3 && x0 < 113, s = this.side(l, x), w = cow ? smooth(0, 5.5, q) : smooth(0, 26, q); let to = s; if (T.named.get('scooter') === i) to = mix(-1.0, mix(-1.9, s, smooth(118, 150, x)), smooth(105, 111, x)); z = mix(z0, to, w); const dz = z - r[o + Z]; if (dt > .001 && v > 1) yaw = clamp(Math.atan2(dz, Math.max(.05, v * dt)), -.5, .5) * .8; const rise = fade(t, 1.6) * clamp(t * 4); r[o + PITCH] += .045 * rise; } }
      else { const raw = this.far(e) - this.far(this.start[i]) + this.len[i]; if (raw > 0) { let q = raw * raw / (raw + 7); v = this.speed(e) * Math.min(1, raw / 8); const L = this.len[i], K = i * (LUT + 1); if (q < L) { const u = q / L * LUT, a = Math.min(LUT - 1, u | 0), f = u - a, A = (K + a) * 2; x = mix(this.curve[A], this.curve[A + 2], f); z = mix(this.curve[A + 1], this.curve[A + 3], f); const dir = Math.atan2(this.curve[A + 3] - this.curve[A + 1], this.curve[A + 2] - this.curve[A]); yaw = yaw0 + (dir - yaw0) * smooth(0, 6, q); if (x > 92) z += this.side(l, x) - this.city.plan.string(l, x); } else { x = 100 + q - L; z = this.side(l, x); yaw = 0; } } }
      const gone = x > 452; r[o + X] = x; r[o + Y] = gone ? -100 : 0; r[o + Z] = z; r[o + YAW] = yaw; const go = clamp(v / 2.5); r[o + HEAD] = mix(mix(.12, 0, sky), mix(.85, .16, sky), go); r[o + BRAKE] = mix(1, mix(.42, 1.15, sky), go); r[o + LEFT] = -v; r[o + RIGHT] = 0; if (go > 0) { r[o + LIFT] *= 1 - go * .7; r[o + ROLL] *= 1 - go * .6; }
    }
    // the one that is left
    const i = T.named.get('auto')!, o = i * ROW, t = e - PULL, off = e - RIDE; let shake = 0; for (const c of CRANK) shake += spring(t - c, 9, 34); const runs = t > CRANK[3]; const x = this.along(off), z = this.alone(x), was = this.ride.x; this.ride.v = dt > .001 ? (x - was) / dt : this.ride.v; const yaw = off > 0 ? Math.atan2(this.alone(x + .4) - this.alone(x - .1), .5) : 0; this.ride = { x, z, yaw, v: this.ride.v };
    r[o + X] = x; r[o + Z] = z; r[o + YAW] = yaw; r[o + LIFT] = .012 * shake + (runs ? .006 * Math.sin(e * 74) : 0); r[o + ROLL] = .03 * shake + (runs ? .007 * Math.sin(e * 61) : 0); r[o + PITCH] = off > 0 ? .035 * fade(off, 1.3) * clamp(off * 5) - (off > this.nut ? .02 * smooth(this.nut, this.nut + 1, off) * (1 - smooth(this.nut + SLOW - .3, this.nut + SLOW, off)) : 0) : 0;
    const lit = t < 0 ? 0 : t < CRANK[3] ? .35 * fade((t % .6), 5) : 1; r[o + HEAD] = off > this.nut + SLOW + 1 ? .5 : lit; r[o + BRAKE] = off < 0 ? (e < 4 ? 1 : .3) : off > this.nut ? 1 : .35;
  }
  /** put everyone back for the next red light */
  restore() { const T = this.city.traffic; this.e = -1; this.ride = { x: 101.4, z: 1.75, yaw: 0, v: 0 }; for (let i = 0; i < T.n; i++) { const o = i * ROW; T.rows[o + X] = T.home[i * 3]; T.rows[o + Y] = 0; T.rows[o + Z] = T.home[i * 3 + 1]; T.rows[o + YAW] = T.home[i * 3 + 2]; } }

  // --- where to look from
  /** how much of a tall window the addresses cover, from the bottom */ foot = .36;
  frame(aspect: number) {
    if (aspect === this.aspect) return; this.aspect = aspect; const A = aspect, tall = A < .95, first: [number, Pose][] = [[0, street(A)], [3.6, tall ? view([94.8, 1.75, .9], [118, 2.7, .6], 39, .0045, 13) : view([94.8, 1.75, .05], [118, 2.7, .1], 39, .0045, 13)], [6.3, view([98, 21, 5], [128, 0, 0], 46, .002)]];
    this.way = path([...first, ...(tall
      ? [[8.2, over(62, 0, 50, 8, 92, 130, 46, A)], [10.8, over(150, 4, 74, 0, 112, 262, 46, A)], [14.0, over(184, 6, 88, 0, 128, 296, 46, A)]] as [number, Pose][]
      : [[8.3, over(70, 2, 46, -40, 170, 84, 46, A)], [10.6, over(130, 6, 62, -78, 246, 112, 46, A)], [14.0, over(180, 10, 86, -90, 300, 134, 46, A)]] as [number, Pose][]),
      [PULL - .5, view([95.7, 1.55, 5.0], [101.9, 1.18, 1.75], 38, .012)], [RIDE + .2, view([95.9, 1.45, 4.4], [101.9, 1.15, 1.75], 36, .012)]]);
  }
  pose(e: number): Pose {
    if (e < RIDE) return this.way(e); const off = e - RIDE, x = this.along(off), z = this.alone(x), tall = this.aspect < .95, A = this.aspect, start = smooth(0, 2.2, off);
    // behind it all the way, first close, then a little higher, so that whatever hangs over the road can be read; and at the end from above, where the road says whose it is
    const k = smooth(1, 9, off), side = (tall ? 1.1 : 2.9 - .5 * k) * (1 - .92 * twelfth(x - 6)), chase = view([x - 7.4 - 1.0 * k, 2.1 + .6 * k, z + side], [x + 9, 3.0 + .3 * k, z + side * .9 + (tall ? 1.55 : 0)], tall ? 50 : 44, .0065, 7.6 + 1.2 * k), p = start < 1 ? mixPose(this.way(RIDE), chase, start) : chase, n = this.nut, up = smooth(n + .2, n + 5.9, off); if (off < n - .8) return p;
    const name = tall ? over(424, 15, 56, -90, 23, 34, 44, A, .002) : over(411, 14.5, 58, -90, 64, 31, 42, A, .0022), q = up < 1 ? round(p, name, [x, 1, z], up, smooth(n - .8, n + 1.6, off), smooth(n + 2.2, n + 5.9, off)) : name;
    const far = smooth(this.done + 3.5, this.done + 15, e); if (far <= 0) return q;
    // nobody left. The road is yours. In a tall window the board with the addresses is below the guitar, not beside it
    const H = 489 / Math.max(.3, .88 - this.foot); return mixPose(q, tall ? over(468 - .41 * H, 34, 89.9, 0, 154, H / 2, 46, A) : over(186, 12, 89.9, -90, 306, 137, 46, A), far);
  }
}
function mixPose(a: Pose, b: Pose, k: number): Pose { const o = { ...a }; let turn = b.turn - a.turn; while (turn > 180) turn -= 360; while (turn < -180) turn += 360; for (const q of ['x', 'y', 'z', 'tilt', 'fov', 'blur'] as const) o[q] = mix(a[q], b[q], k); for (const q of ['d', 'focus'] as const) o[q] = Math.exp(mix(Math.log(a[q]), Math.log(b[q]), k)); o.turn = a.turn + turn * k; return o; }
export { KINDS };
