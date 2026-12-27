import * as THREE from 'three';
import { SAMPLES } from '../stage/strings';
import type { Act, World } from '../world';
import { swing, swingWires } from './move';

/** The pointer flies it. The six strings trail behind as wind. */
export function planeAct(w: World): Act {
  const g = w.guitar, pose = g.poses.plane, parts = (pose.groups.plane as string[]).map((n) => g.id(n)), at = new THREE.Vector3(...pose.anchors.focus);
  const q = new THREE.Quaternion(), e = new THREE.Euler(0, 0, 0, 'YZX'), by = new THREE.Vector3(), none = new THREE.Quaternion();
  return {
    update(k, _dt, time) {
      if (w.calm) return false;
      const { x, y } = w.pointer;
      e.set(x * .42 + .05 * Math.sin(time * .8), -x * .12, -y * .14 + .025 * Math.sin(time * 1.1 + 1)); q.setFromEuler(e).slerp(none, 1 - k);
      by.set(0, (.14 * Math.sin(time * 1.1) - y * .25) * k, x * .3 * k);
      swing(g, parts, at, q, by); swingWires(w.strings, at, q, by);
      const s = w.strings.path;
      for (let i = 0; i < 6; i++) for (let j = 0; j < SAMPLES; j++) { const o = (i * SAMPLES + j) * 3, back = Math.max(0, at.x - s[o]) * .11 * k; s[o + 1] += Math.sin(time * 2.6 + s[o] * 1.5 + i) * back * .35; s[o + 2] += Math.cos(time * 2.1 + s[o] * 1.2 + i * 1.7) * back * .4; }
      return true;
    },
  };
}
