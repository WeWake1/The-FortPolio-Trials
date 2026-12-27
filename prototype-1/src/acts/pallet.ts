import * as THREE from 'three';
import { SAMPLES } from '../stage/strings';
import type { Act, World } from '../world';
import { clamp, ease } from './move';

/** The width slider. No board is added or stretched: the five deck boards spread out and the drawing follows. */
export function palletAct(w: World): Act {
  const g = w.guitar, pose = g.poses.pallet, flex = pose.flex!, base = pose.notes.width as number, half = base / 200;
  const input = document.querySelector<HTMLInputElement>('#pallet-width')!, out = document.querySelector<HTMLOutputElement>('#pallet-width-out')!;
  let want = base, now = base;
  input.addEventListener('input', () => { want = Number(input.value); out.value = `${want} mm`; w.strings.amp[1] = Math.max(w.strings.amp[1], .025); });
  const at = new THREE.Vector3(), tag = (id: string, text: string, dz: number, on: boolean) => { const [x, y, z] = pose.anchors[id]; w.tags.put(`size:${id}`, text, at.set(x, y, z + dz), on); };
  // dimension line 1 measures the width, line 4 a board that only moves half as far
  const shift = [1, 0, 1, 1, .5, 1];
  return {
    update(k, dt) {
      now = w.calm ? want : ease(now, want, 11, dt); if (Math.abs(now - want) < .05) now = want;
      const d = (now - base) / 200 * k;
      if (d) {
        for (let i = 0; i < flex.length; i++) g.cur[i * 7 + 2] -= flex[i] * d;
        for (let s = 0; s < 6; s++) for (let i = 0; i < SAMPLES; i++) { const o = (s * SAMPLES + i) * 3 + 2, z = w.strings.path[o]; w.strings.path[o] = z + d * (s === 1 ? clamp(z / half, -1, 1) : shift[s]); }
      }
      const on = k > .98;
      tag('length', `${pose.notes.length} mm`, d, on); tag('width', `${Math.round(now)} mm`, 0, on); tag('height', `${pose.notes.height} mm`, d, on);
      return now !== want;
    },
  };
}
