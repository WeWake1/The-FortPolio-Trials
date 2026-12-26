import * as THREE from 'three';
import type { World } from '../world';
import { clamp } from './move';
import { PROFILE } from './profile';

type P = [number, number];
const shape = (pts: P[]) => new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
const box = (x0: number, y0: number, x1: number, y1: number) => shape([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
const cut = (s: THREE.Shape, ...holes: THREE.Shape[]) => { s.holes.push(...holes); return s; };
const disc = (x: number, y: number, r: number) => { const s = new THREE.Shape(); s.absarc(x, y, r, 0, Math.PI * 2, false); return s; };

function plane(): THREE.Shape[] {
  const half: P[] = [[1, 0], [.94, .05], [.8, .078], [.3, .085], [-.14, .9], [-.34, .9], [-.12, .085], [-.62, .07], [-.84, .36], [-1, .36], [-.9, .05], [-.95, 0]];
  const turn = ([x, y]: P): P => { const a = .5; return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; };
  const pod = (sg: number) => shape(([[.34, .36], [.34, .44], [.04, .44], [.04, .36]] as P[]).map(([x, y]) => turn([x, y * sg])));
  return [shape([...half, ...half.slice(1, -1).reverse().map(([x, y]): P => [x, -y])].map(turn)), pod(1), pod(-1)];
}
function padlock(): THREE.Shape[] {
  const hoop = new THREE.Shape(); hoop.moveTo(-.44, 0); hoop.lineTo(-.44, .42); hoop.absarc(0, .42, .44, Math.PI, 0, true); hoop.lineTo(.44, 0); hoop.lineTo(.28, 0); hoop.lineTo(.28, .42); hoop.absarc(0, .42, .28, 0, Math.PI, false); hoop.lineTo(-.28, 0); hoop.closePath();
  return [hoop, cut(box(-.64, -.95, .64, .06), disc(0, -.36, .13), box(-.055, -.72, .055, -.42))];
}

/** What each shadow is, which project it opens, and how large it is on the wall. */
export const SHADOWS: { id: string; name: string; size: number; make: () => THREE.Shape[] }[] = [
  { id: 'pallet-maker', name: 'Pallet Maker', size: 4.5, make: () => [cut(box(-1, -.36, 1, .36), box(-.72, -.2, -.16, .16), box(.16, -.2, .72, .16))] },
  { id: 'orderflow', name: 'OrderFlow', size: 4.4, make: () => [cut(box(-1, -.16, 1, .02), ...Array.from({ length: 10 }, (_, i) => disc(-.9 + i * .2, -.07, .05))), box(-.86, -.72, -.76, -.16), box(.76, -.72, .86, -.16), box(-.05, -.72, .05, -.16), box(-.84, .05, -.46, .44), box(-.24, .05, .16, .56), box(.4, .05, .74, .36)] },
  { id: 'deepfake', name: 'Deepfake detector', size: 3.3, make: () => [shape(PROFILE)] },
  { id: 'sentinel', name: 'Sentinel', size: 3.1, make: padlock },
  { id: 'flight-ai', name: 'Flight AI', size: 4.6, make: plane },
];

const LAMP_Z = 10, LAMP_Y = 12.5, HIDE_Z = -1.15;

/**
 * The guitar stops casting its shadow and a hidden cut-out casts one instead.
 * Each cut-out narrows to a line, as if it were turning edge-on, before the next
 * one takes over. They stay parallel to the wall, so no shadow is ever skewed.
 */
export class WrongShadow {
  /** 0..1, from the far left to the far right of the rail */
  lamp = .5;
  /** how far the guitar has turned on its hook */
  turn = 0;
  private group = new THREE.Group(); private live = false;

  constructor(private world: World) {
    // cut-outs reach the shadow map and nothing else
    const mat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide });
    for (const s of SHADOWS) { const m = new THREE.Mesh(new THREE.ShapeGeometry(s.make(), 24), mat); m.castShadow = true; m.visible = false; m.frustumCulled = false; this.group.add(m); }
    world.stage.scene.add(this.group);
  }

  get index() { return Math.min(4, Math.floor(this.lamp * 5)); }

  update(on: boolean) {
    const { stage, guitar, strings } = this.world;
    if (on !== this.live) { this.live = on; guitar.castShadow(!on); strings.mesh.castShadow = !on; if (!on) { this.turn = 0; for (const m of this.group.children) m.visible = false; } }
    if (!on) return;
    const i = this.index, f = clamp(this.lamp * 5 - i) * 2 - 1, near = Math.abs(f) ** 4, side = this.lamp * 2 - 1;
    const key = stage.studio.key.position.set(side * 7.5, LAMP_Y, LAMP_Z), wall = -stage.room.mesh.position.z;
    // line the cut-out up between the lamp and the spot on the wall where the shadow should fall
    const k = (LAMP_Z - HIDE_Z) / (LAMP_Z + wall), sx = -side * 1.1, sy = 8.9, x = key.x + (sx - key.x) * k, y = key.y + (sy - key.y) * k;
    this.group.children.forEach((m, j) => {
      m.visible = j === i; if (j !== i) return;
      const size = SHADOWS[i].size * k; m.position.set(x, y, HIDE_Z); m.scale.set(size * Math.cos(near * 1.56), size, size);
    });
    this.turn = near * 1.5;
  }
}
