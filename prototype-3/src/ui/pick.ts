// Who is under the pointer?
import * as THREE from 'three';
import type { Member } from '../song';
import type { City } from '../world/city';
import { KINDS, ROW, type Kind } from '../world/traffic';

const HIGH: Record<Kind, number> = { auto: 1.75, hatch: 1.5, sedan: 1.5, suv: 1.85, bus: 3.15, truck: 2.95, scooter: 1.7, bike: 1.65 }, R = new THREE.Vector3();
export interface Found { i?: number; member?: Member; what?: 'cop' | 'signal'; d: number }
/** nx, ny are -1..1, up is up; `slack` is how far off a finger may be, in metres for every metre away */
export function pick(city: City, nx: number, ny: number, slack = 0, far = 130): Found | undefined {
  const c = city.camera, e = c.position, r = R.set(nx, ny, .5).unproject(c).sub(e).normalize(), T = city.traffic; let best: Found | undefined;
  const box = (x: number, y: number, z: number, yaw: number, l: number, h: number, w: number) => { const a = Math.cos(yaw), b = Math.sin(yaw), px = e.x - x, pz = e.z - z, near = Math.hypot(px, e.y - y, pz) * slack, o = [px * a + pz * b, e.y - y - h / 2, -px * b + pz * a], d = [r.x * a + r.z * b, r.y, -r.x * b + r.z * a], s = [l / 2 + near, h / 2 + near, w / 2 + near]; let t0 = 0, t1 = 1e9; for (let k = 0; k < 3; k++) { const q = Math.abs(d[k]) < 1e-6 ? 1e-6 : d[k], u = (-s[k] - o[k]) / q, v = (s[k] - o[k]) / q; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)); } return t0 <= t1 ? t0 : undefined; };
  const take = (d: number | undefined, f: Omit<Found, 'd'>) => { if (d !== undefined && d > .3 && (!best || d < best.d)) best = { ...f, d }; };
  for (let i = 0; i < T.n; i++) { const o = i * ROW, x = T.rows[o], z = T.rows[o + 2]; if (T.rows[o + 1] < -50 || Math.abs(x - e.x) > far || Math.abs(z - e.z) > far) continue; take(box(x, 0, z, T.rows[o + 3], T.len[i], HIGH[KINDS[T.type[i]]], T.wide[i]), { i }); }
  take(box(111.4, 0, 2.6, Math.PI / 2, 2.5, 1.75, .8), { member: 'cow' }); take(box(114.6, .46, .2, 0, .6, 1.95, .8), { what: 'cop' }); take(box(119.2, 4.5, 1.25, 0, .5, 2.7, 1.1), { what: 'signal' });
  if (best?.i !== undefined) for (const [n, i] of T.named) if (i === best.i) best.member = n as Member; return best;
}
