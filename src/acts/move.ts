import * as THREE from 'three';
import type { Guitar } from '../stage/guitar';
import type { Strings } from '../stage/strings';

const p = new THREE.Vector3(), r = new THREE.Quaternion();
export const clamp = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const smooth = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
/** Ease towards a target at a rate that does not depend on the frame rate. */
export const ease = (from: number, to: number, rate: number, dt: number) => { const v = to + (from - to) * Math.exp(-rate * dt); return Math.abs(v - to) < 1e-4 ? to : v; };

/** Turn some parts together round a point, then shift them. */
export function swing(g: Guitar, list: Iterable<number>, at: THREE.Vector3, q: THREE.Quaternion, by?: THREE.Vector3) {
  for (const i of list) {
    const o = i * 7;
    p.fromArray(g.cur, o).sub(at).applyQuaternion(q).add(at); if (by) p.add(by); p.toArray(g.cur, o);
    r.fromArray(g.cur, o + 3).premultiply(q).toArray(g.cur, o + 3);
  }
}

/** The same for the strings. `from` and `to` count points along all six. */
export function swingWires(s: Strings, at: THREE.Vector3, q: THREE.Quaternion, by?: THREE.Vector3) {
  for (let o = 0; o < s.path.length; o += 3) { p.fromArray(s.path, o).sub(at).applyQuaternion(q).add(at); if (by) p.add(by); p.toArray(s.path, o); }
}

/** Turn one part on the spot. */
export function spin(g: Guitar, i: number, q: THREE.Quaternion) { r.fromArray(g.cur, i * 7 + 3).premultiply(q).toArray(g.cur, i * 7 + 3); }
