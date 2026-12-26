import * as THREE from 'three';
import type { Act, World } from '../world';
import { clamp, smooth, spin, swing } from './move';

const STAGES = ['Pending', 'In progress', 'Packing', 'Dispatched'], BEAT = 2.8, MOVE = 1.3;

/** Four boxes move along the line. There are no spare boxes, so the last one hops back to the start. */
export function conveyorAct(w: World): Act {
  const g = w.guitar, pose = g.poses.conveyor, st = (pose.notes.stations as number[]).map((x) => x / 100);
  const rollers = (pose.groups.rollers as string[]).map((n) => g.id(n)), boxes = (pose.groups.parcels as string[][]).map((b) => b.map((n) => g.id(n)));
  const q = new THREE.Quaternion(), roll = new THREE.Vector3(0, 0, 1), up = new THREE.Vector3(0, 1, 0), at = new THREE.Vector3(), by = new THREE.Vector3();
  let clock = 0;
  return {
    update(k, dt) {
      if (!w.calm && k > .98) clock += dt;
      const n = Math.floor(clock / BEAT), go = clamp((clock % BEAT) / MOVE), u = smooth(go);
      if (go >= 1 && (clock - dt) % BEAT < MOVE && dt) w.sound.knock(.35);
      if (go < 1) { q.setFromAxisAngle(roll, -(n * 3 + u * 3) * Math.PI * 2 * k); for (const r of rollers) spin(g, r, q); }
      boxes.forEach((box, j) => {
        const from = (j + n) % 4, to = (from + 1) % 4, hop = from === 3 ? Math.sin(Math.PI * u) : 0;
        by.set(st[from] + (st[to] - st[from]) * u - st[j], hop * .75, hop * 2.1).multiplyScalar(k);
        at.fromArray(g.cur, box[0] * 7); q.setFromAxisAngle(up, from === 3 ? u * Math.PI * 2 * k : 0); swing(g, box, at, q, by);
      });
      STAGES.forEach((s, i) => { const [x, y, z] = pose.anchors[`s${i}`]; w.tags.put(`stage:${i}`, s, at.set(x, y + .2, z), k > .98); });
      return !w.calm;
    },
  };
}
