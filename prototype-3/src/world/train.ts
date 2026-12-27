// The String Line. It crosses the end of the neck, which is where a guitar has its nut, and it does so in time with the song.
import * as THREE from 'three';
import { paint } from '../gfx/shared';
import { SEEN } from '../gfx/pipeline';
import { art } from './bits';
import { Blocks, geometry, solid } from './solid';
import { GLOWS, LAMP_FRAG, LAMP_VERT } from './traffic';

const CARS = 4, LONG = 17.4, STEP = 18, HIGH = 3.5, HALF = 1.42, DECK = 9.98, FAST = 26, EVERY = 16;
function car(): Blocks {
  const b = new Blocks();
  for (let c = 0; c < CARS; c++) {
    const x0 = (c - CARS / 2) * STEP + .3, x1 = x0 + LONG, y0 = .55, y1 = y0 + 2.86, [u, v, w, h] = art('train'), uv = (flip: boolean) => { const a = flip ? u + w : u, e = flip ? u : u + w; return [[a, v + h], [e, v + h], [e, v], [a, v]]; };
    b.quad([[x0, y0, HALF], [x1, y0, HALF], [x1, y1, HALF], [x0, y1, HALF]], 'decal', 1, 0, uv(false)).quad([[x1, y0, -HALF], [x0, y0, -HALF], [x0, y1, -HALF], [x1, y1, -HALF]], 'decal', 1, 0, uv(false));
    b.box(x0, x1, y1, HIGH + .3, -HALF, HALF, 'white', { side: .42, front: .1, back: .1 }).box(x0 + 1.2, x1 - 1.2, HIGH + .2, HIGH + .62, -.8, .8, 'steel', { side: .12 }).box(x0 + .5, x1 - .5, 0, y0, -HALF + .1, HALF - .1, 'dark', { ends: 'dark' });
    b.box(x1, x1 + .6, .7, 3.0, -.9, .9, 'trim', { ends: 'trim' });
  }
  for (const s of [-1, 1]) { // both ends can drive
    const x = s * (CARS / 2 * STEP - (s > 0 ? .3 : -.3)), [u, v, w, h] = art('train2', [.12, 0, .76, 1]), q = (y0: number, y1: number, m: string, d: number, uv?: number[][]) => b.quad(s > 0 ? [[x + d, y0, HALF], [x + d, y0, -HALF], [x + d, y1, -HALF], [x + d, y1, HALF]] : [[x - d, y0, -HALF], [x - d, y0, HALF], [x - d, y1, HALF], [x - d, y1, -HALF]], m, 1, 0, uv);
    q(.55, 3.42, 'white', .02); q(1.75, 3.15, 'glass', .06); q(.75, 1.45, 'decal', .06, [[u, v + h], [u + w, v + h], [u + w, v], [u, v]]);
  }
  return b;
}
export class Train {
  readonly group = new THREE.Group(); readonly lamps: THREE.Mesh; private at = { value: [new THREE.Vector4(0, -1e3, 0, 0), new THREE.Vector4(0, -1e3, 0, 0)] };
  constructor(readonly x: number) {
    const mat = solid({ head: 'uniform vec4 uAt[2];', place: 'vec4 w_ = uAt[gl_InstanceID]; p = vec3(w_.x - p.z * w_.w, p.y + w_.y, w_.z + p.x * w_.w); n = vec3(-n.z * w_.w, n.y, n.x * w_.w);', glow: 'art_ * art_ * smoothstep(.06, .13, art_.r - art_.b) * step(.8, art_.r) * 2.6 * uLamp * step(abs(vB.y - 13.), .5)' }, { uAt: this.at }, { side: THREE.DoubleSide });
    const g = geometry(car().shape(), true) as THREE.InstancedBufferGeometry; g.instanceCount = 2; const m = new THREE.Mesh(g, mat); m.frustumCulled = false; this.group.add(m);
    const l: number[] = [], c: number[] = []; for (let k = 0; k < CARS; k++) for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { l.push((k - CARS / 2) * STEP + 2 + i * 2.9, 2.35, s * (HALF + .05), .17); c.push(17, 11.5, 6); } const E = CARS / 2 * STEP; for (const s of [-1, 1]) { l.push(E + .1, 1.1, s * .93, .15); c.push(34, 32, 27); l.push(-E - .1, 1.1, s * .93, .12); c.push(16, .5, .25); }
    const q = new THREE.InstancedBufferGeometry(), n = l.length / 4; q.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 1, -1, 1, 1, -1, 1], 2)); q.setIndex([0, 1, 2, 0, 2, 3]); q.setAttribute('iA', new THREE.InstancedBufferAttribute(new Float32Array([...l, ...l]), 4)); q.setAttribute('iC', new THREE.InstancedBufferAttribute(new Float32Array([...c, ...c]), 3)); q.instanceCount = n * 2; q.boundingSphere = new THREE.Sphere();
    this.lamps = new THREE.Mesh(q, paint('train lamps', `in vec2 position; in vec4 iA; in vec3 iC; uniform vec4 uAt[2]; uniform float uLamp; ${LAMP_VERT} void main(){ vec4 w = uAt[gl_InstanceID / ${n}]; lamp(vec3(w.x - iA.z * w.w, w.y + iA.y, w.z + iA.x * w.w), iA.w, iC * uLamp, position, .8); }`, LAMP_FRAG, { ...SEEN, uAt: this.at }, GLOWS)); this.lamps.frustumCulled = false;
  }
  /** One each way. They pass in the middle of the road at these seconds of the song, sixteen apart, so that a jump of eight bars does not show. */
  update(t: number) { const go = (a: number) => (((t - a + EVERY / 2) % EVERY + EVERY) % EVERY - EVERY / 2) * FAST, [a, b] = this.at.value; a.set(this.x - 1.78, DECK, go(10.4), 1); b.set(this.x + 1.78, DECK, -go(2.6), -1); }
}
