import * as THREE from 'three';
import type { Act, World } from '../world';
import { spin, swing, swingWires } from './move';

/** The guitar hangs and sways a little. Its own knobs, switch and arm follow the controls on the page. */
export function guitarAct(w: World): Act {
  const g = w.guitar, all = g.parts.map((_, i) => i), neck = g.id('neck') * 7;
  const vol = g.id('knob_volume'), tone = g.id('knob_tone'), tip = g.id('switch_tip'), arm = g.id('arm');
  const { a, b } = g.file.switch, slot = new THREE.Vector3(b[0] - a[0], b[1] - a[1], 0);
  const R = new THREE.Quaternion(), O = new THREE.Vector3(), q = new THREE.Quaternion(), v = new THREE.Vector3(), e = new THREE.Euler();
  const front = new THREE.Vector3(), pin = new THREE.Vector3(), hook = new THREE.Vector3();
  const pivot = new THREE.Vector3(-.2, -.374, .1);
  return {
    update(k, _dt, time) {
      const c = w.controls;
      R.fromArray(g.cur, neck + 3); O.fromArray(g.cur, neck);
      front.set(0, 0, 1).applyQuaternion(R);
      spin(g, vol, q.setFromAxisAngle(front, -c.volume * .5236 * k)); spin(g, tone, q.setFromAxisAngle(front, -c.tone * .5236 * k));
      v.copy(slot).multiplyScalar((3 - c.position) / 4 * k).applyQuaternion(R);
      g.cur[tip * 7] += v.x; g.cur[tip * 7 + 1] += v.y; g.cur[tip * 7 + 2] += v.z;
      if (c.bend) swing(g, [arm], pin.copy(pivot).applyQuaternion(R).add(O), q.setFromAxisAngle(front, -c.bend * c.lean * .26 * k));
      if (w.calm && !w.turn) return false;
      const s = w.calm ? 0 : 1;
      hook.set(8.1, 0, 0).applyQuaternion(R).add(O);
      q.setFromEuler(e.set(.006 * s * Math.sin(time * .7) - w.pointer.y * .02 * s, .045 * s * Math.sin(time * .43) + w.pointer.x * .16 * s + w.turn, .007 * s * Math.sin(time * .9) + c.bend * c.lean * -.03));
      q.slerp(R.identity(), 1 - k);
      swing(g, all, hook, q); swingWires(w.strings, hook, q);
      return !w.calm;
    },
  };
}
