import * as THREE from 'three';
import type { Act, World } from '../world';
import { clamp, ease, smooth } from './move';

const SIDE = -.9, AWAY = .66;

/** A face from one spot in the room and loose junk from anywhere else. */
export function faceAct(w: World): Act {
  const pivot = new THREE.Vector3(...w.guitar.poses.face.anchors.focus);
  const section = document.querySelector<HTMLElement>('#deepfake')!;
  let mine = 0, start = 0, was = false;
  return {
    update: () => mine !== 0,
    orbit(h, dt) {
      // arrive from the side, stand in front of it, then walk round to the other side
      const page = w.calm ? (h > .53 ? AWAY : 0) : SIDE * (1 - smooth(h / .2)) + AWAY * smooth((h - .5) / .16);
      if (w.drag !== null) { if (!was) start = mine; mine = clamp(start - w.drag * .005, -1.35 - page, 1.35 - page); was = true; }
      else { was = false; mine = w.calm ? 0 : ease(mine, 0, 2.6, dt); }
      section.classList.toggle('turned', h > .53);
      const yaw = page + mine;
      return { yaw, pivot, zoom: 1 - .16 * Math.sin(Math.min(1.4, Math.abs(yaw))) ** 2, moving: mine !== 0 || was };
    },
  };
}
