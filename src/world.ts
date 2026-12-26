import type * as THREE from 'three';
import type { Sound } from './audio';
import type { Guitar } from './stage/guitar';
import type { Stage } from './stage/stage';
import type { Strings } from './stage/strings';

export interface Controls {
  /** 0..10, as on the knobs */
  volume: number; tone: number;
  /** five-way switch, 1..5 */
  position: number;
  /** tremolo arm: 0 at rest, 1 pulled all the way */
  bend: number;
  /** which way the arm is being pulled */
  lean: number;
}

/** What every act gets to work with. */
export interface World {
  stage: Stage; guitar: Guitar; strings: Strings; sound: Sound; tags: Tags;
  controls: Controls;
  /** eased pointer, -1..1 from the middle of the window */
  pointer: { x: number; y: number };
  /** sideways drag on the stage, in pixels since it started; null when nobody is dragging */
  drag: number | null;
  /** how far the wrong-shadow mode has turned the guitar on its hook */
  turn: number;
  /** the visitor asked for less motion */
  calm: boolean;
}

export interface Act {
  /** Move the shape's parts in place. `k` fades the act out while pieces are flying. True while something is still moving. */
  update(k: number, dt: number, time: number): boolean;
  /** Walk the camera round the shape. `h` is how far through the section the page has scrolled. */
  orbit?(h: number, dt: number): { yaw: number; pivot: THREE.Vector3; zoom: number; moving: boolean };
}

/** Small paper tags that hang on a point in the picture. */
export class Tags {
  private live = new Map<string, { el: HTMLElement; at: THREE.Vector3; on: boolean; text: string; fresh: boolean }>();
  constructor(readonly root: HTMLElement) {}

  put(id: string, text: string, at: THREE.Vector3, on: boolean) {
    let t = this.live.get(id);
    if (!t) { if (!on) return; const el = document.createElement('span'); el.className = `tag ${id.split(':')[0]}`; this.root.append(el); t = { el, at: at.clone(), on: false, text: '', fresh: true }; this.live.set(id, t); }
    t.at.copy(at); t.fresh = true;
    if (t.text !== text) t.el.textContent = t.text = text;
    if (t.on !== on) { t.on = on; t.el.classList.toggle('on', on); }
  }

  /** Tags that would sit on top of each other take turns to stand a line higher. */
  place(project: (p: THREE.Vector3) => { x: number; y: number }) {
    let last = -1e4, up = false;
    for (const t of this.live.values()) {
      // a tag nobody asked for this time belongs to a shape that is gone
      if (t.on && !t.fresh) { t.on = false; t.el.classList.remove('on'); }
      t.fresh = false; if (!t.on) continue;
      const s = project(t.at); up = Math.abs(s.x - last) < t.el.offsetWidth + 4 && !up; last = s.x;
      t.el.style.transform = `translate(${s.x.toFixed(1)}px, ${(up ? s.y - 25 : s.y).toFixed(1)}px) translate(-50%, -50%)`;
    }
  }
}
