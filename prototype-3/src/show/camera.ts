// Where we look from. A view is a place to look at, how far off we are, how steeply we look down and which way is ahead: moving between two of those always swings round in an arc and never turns the picture upside down.
import type { PerspectiveCamera } from 'three';
import { clamp, mix } from './line';

type V3 = [number, number, number];
export interface Pose { x: number; y: number; z: number; /** metres */ d: number; /** degrees down from the horizon; 90 is straight down */ tilt: number; /** degrees from up the neck; -90 looks north, with the neck running to the right */ turn: number; fov: number; blur: number; focus: number }
const DEG = Math.PI / 180, KEYS = ['x', 'y', 'z', 'd', 'tilt', 'turn', 'fov', 'blur', 'focus'] as const;
/** from here to there, the way the bench says it */
export const view = (e: V3, a: V3, fov: number, blur = 0, focus = 0): Pose => { const dx = a[0] - e[0], dy = a[1] - e[1], dz = a[2] - e[2], d = Math.hypot(dx, dy, dz); return { x: a[0], y: a[1], z: a[2], d, tilt: Math.asin(-dy / d) / DEG, turn: Math.atan2(dz, dx) / DEG, fov, blur, focus: focus || d }; };
/** Where everybody is stuck. A tall window is too narrow for the truck, so it leans towards the auto and the guitar on its back. */
export const street = (aspect: number) => aspect < .95 ? view([94.6, 1.65, 1.0], [118, 2.9, .6], 38, .0050, 7.0) : view([94.6, 1.65, .1], [118, 2.9, .1], 38, .0050, 7.6);
/** From the sky: a stretch of ground that has to fit, half as wide and half as high as this, in metres. */
export const over = (x: number, z: number, tilt: number, turn: number, w: number, h: number, fov: number, aspect: number, blur = 0): Pose => { const k = Math.tan(fov * DEG / 2), d = Math.max(w / k / aspect, h / k); return { x, y: 0, z, d, tilt, turn, fov, blur, focus: d }; };
/** where the camera itself is */
export const eye = (p: Pose): V3 => { const a = p.tilt * DEG, b = p.turn * DEG; return [p.x - Math.cos(a) * Math.cos(b) * p.d, p.y + Math.sin(a) * p.d, p.z - Math.cos(a) * Math.sin(b) * p.d]; };
/** From one view to another, round somebody: `u` of the way there, with our eyes on them (`look`) until we have seen enough (`leave`). */
export function round(a: Pose, b: Pose, who: V3, u: number, look: number, leave: number): Pose {
  const ball = (e: V3) => { const [x, y, z] = e.map((v, i) => v - who[i]), r = Math.hypot(x, y, z); return [Math.log(r), Math.asin(y / r), Math.atan2(z, x)]; }, A = ball(eye(a)), B = ball(eye(b)), [l, h, w] = A.map((v, i) => mix(v, B[i], u)), r = Math.exp(l), at = (['x', 'y', 'z'] as const).map((q, i) => mix(mix(a[q], who[i], look), b[q], leave)) as V3;
  return view([who[0] + r * Math.cos(h) * Math.cos(w), who[1] + r * Math.sin(h), who[2] + r * Math.cos(h) * Math.sin(w)], at, mix(a.fov, b.fov, u), mix(a.blur, b.blur, u), Math.exp(mix(Math.log(a.focus), Math.log(b.focus), u)));
}
export const blend = (a: Pose, b: Pose, k: number): Pose => { const o = { ...a }; for (const q of KEYS) o[q] = q === 'd' || q === 'focus' ? Math.exp(mix(Math.log(a[q]), Math.log(b[q]), k)) : mix(a[q], b[q], k); return o; };
/** Views at given moments, and a smooth way through them that never overshoots. */
export function path(keys: [number, Pose][]) {
  const n = keys.length, t = keys.map((k) => k[0]), val = (i: number, q: typeof KEYS[number]) => q === 'd' || q === 'focus' ? Math.log(keys[i][1][q]) : keys[i][1][q];
  const slope = Object.fromEntries(KEYS.map((q) => { const D = Array.from({ length: n - 1 }, (_, i) => (val(i + 1, q) - val(i, q)) / (t[i + 1] - t[i])); return [q, keys.map((_, i) => i === 0 || i === n - 1 ? 0 : D[i - 1] * D[i] <= 0 ? 0 : 3 * (t[i + 1] - t[i - 1]) / ((2 * t[i + 1] - t[i] - t[i - 1]) / D[i - 1] + (t[i + 1] + t[i] - 2 * t[i - 1]) / D[i]))]; })) as Record<typeof KEYS[number], number[]>;
  return (at: number): Pose => { if (at <= t[0]) return keys[0][1]; if (at >= t[n - 1]) return keys[n - 1][1]; let i = 0; while (t[i + 1] < at) i++; const h = t[i + 1] - t[i], u = (at - t[i]) / h, u2 = u * u, u3 = u2 * u, o = {} as Pose; for (const q of KEYS) { const v = (2 * u3 - 3 * u2 + 1) * val(i, q) + (u3 - 2 * u2 + u) * h * slope[q][i] + (3 * u2 - 2 * u3) * val(i + 1, q) + (u3 - u2) * h * slope[q][i + 1]; o[q] = q === 'd' || q === 'focus' ? Math.exp(v) : v; } return o; };
}

export class Rig {
  /** the pointer, -1..1, pushes the camera a little */ px = 0; py = 0; shake = 0; calm = false;
  last: Pose = street(16 / 9); private from = this.last; private t0 = -1e9; private len = 1;
  /** whatever comes next grows out of where we are now */
  ease(now: number, secs: number) { this.from = { ...this.last }; this.t0 = now; this.len = Math.max(.001, secs); }
  /** nobody waits for a camera: be there in this many seconds, if it would have taken longer */
  hurry(now: number, secs: number) { if (this.t0 + this.len > now + secs) this.ease(now, secs); }
  apply(cam: PerspectiveCamera, to: Pose, aspect: number, now: number) {
    const u = clamp((now - this.t0) / this.len), k = u * u * u * (u * (6 * u - 15) + 10), p = k < 1 ? blend(this.from, to, k) : { ...to }; this.last = p;
    // hands are never quite still, and a street is never quite quiet
    const w = this.calm ? 0 : 1, near = clamp(1 - Math.log10(Math.max(1, p.d / 20)) / 1.4, .12, 1), s = this.shake * w, turn = p.turn + w * near * (.34 * Math.sin(now * .47) + .15 * Math.sin(now * 1.13 + 1) + this.px * 2.2) + s * Math.sin(now * 61) * .8, tilt = Math.min(89.9, p.tilt + w * near * (.22 * Math.sin(now * .61 + 2) + .10 * Math.sin(now * 1.37) - this.py * 1.3) + s * Math.sin(now * 53 + 1) * .6);
    const a = tilt * DEG, b = turn * DEG, ex = p.x - Math.cos(a) * Math.cos(b) * p.d, ez = p.z - Math.cos(a) * Math.sin(b) * p.d, ey = Math.max(.35, p.y + Math.sin(a) * p.d); cam.position.set(ex, ey, ez); cam.up.set(0, 1, 0); cam.lookAt(p.x, p.y, p.z);
    // a narrow window still has to show most of what a wide one does
    const need = p.d < 60 ? Math.max(1, Math.min(1.62, (1.6 / aspect) ** .55)) : 1; cam.fov = 2 * Math.atan(Math.tan(p.fov * DEG / 2) * need) / DEG; cam.aspect = aspect; cam.near = clamp(ey * .06, .15, 5); cam.far = 9000; cam.updateProjectionMatrix(); return p;
  }
}
