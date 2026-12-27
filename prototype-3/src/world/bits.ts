import * as THREE from 'three';
import atlas from './atlas.json';
import { Blocks, geometry, MAT, solid } from './solid';

type V3 = [number, number, number];
export interface Bit { yaw?: number; pitch?: number; roll?: number; open?: number; seed?: number; color?: string | V3; art?: string; part?: [number, number, number, number]; taper?: number }
const COL = new THREE.Color(), SIZE = atlas.size as [number, number];
/** a picture in the atlas as [u, v, width, height], or a part of one */
export function art(name: string, part: [number, number, number, number] = [0, 0, 1, 1]) { const [x, y, w, h] = (atlas as unknown as Record<string, number[]>)[name], [a, b, c, d] = part; return [(x + 1 + (w - 2) * a) / SIZE[0], (y + 1 + (h - 2) * b) / SIZE[1], (w - 2) * c / SIZE[0], (h - 2) * d / SIZE[1]]; }

/** Everything in the city that can be made of boxes, cans and balls, drawn in three goes. */
export class Bits {
  private rows: Record<'box' | 'can' | 'ball', number[]> = { box: [], can: [], ball: [] }; private M = new THREE.Matrix4(); private stack: THREE.Matrix4[] = []; private at = new THREE.Matrix4(); private turn = 0;
  /** what follows is placed relative to here */
  within(x: number, y: number, z: number, yaw: number, f: () => void) { this.stack.push(this.at.clone()); const t = this.turn; this.at.multiply(this.M.makeTranslation(x, y, z)).multiply(this.M.makeRotationY(-yaw)); this.turn += yaw; f(); this.at = this.stack.pop()!; this.turn = t; return this; }
  private put(kind: 'box' | 'can' | 'ball', p: V3, s: V3, mat: string, o: Bit) { const v = new THREE.Vector3(...p).applyMatrix4(this.at), c = o.color ? (typeof o.color === 'string' ? COL.set(o.color).toArray() as V3 : o.color) : [1, 1, 1], d = o.art ? art(o.art, o.part) : [o.taper ?? 1, 0, 0, 0]; this.rows[kind].push(v.x, v.y, v.z, this.turn + (o.yaw ?? 0), s[0], s[1], s[2], o.pitch ?? 0, MAT[o.art ? 'decal' : mat], o.open ?? 1, o.seed ?? this.rows[kind].length * .0137 % 1, o.roll ?? 0, d[0], d[1], d[2], d[3], c[0], c[1], c[2], 0); return this; }
  /** middle, then size: long (x), high (y), wide (z). A picture goes on the side that looks towards -x. */
  box(x: number, y: number, z: number, l: number, h: number, w: number, mat: string, o: Bit = {}) { return this.put('box', [x, y, z], [l, h, w], mat, o); }
  /** upright, standing on y; taper is how much of the radius is left at the top */
  can(x: number, y: number, z: number, r: number, h: number, mat: string, o: Bit = {}) { return this.put('can', o.pitch || o.roll ? [x, y, z] : [x, y + h / 2, z], [r * 2, h, r * 2], mat, o); }
  ball(x: number, y: number, z: number, r: number, mat: string, o: Bit & { squash?: V3 } = {}) { const q = o.squash ?? [1, 1, 1]; return this.put('ball', [x, y, z], [r * 2 * q[0], r * 2 * q[1], r * 2 * q[2]], mat, o); }
  /** a beam between two points */
  beam(a: V3, b: V3, t: number, mat: string, o: Bit = {}) { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], flat = Math.hypot(d[0], d[2]); return this.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, Math.hypot(flat, d[1]), t, t, mat, { ...o, yaw: Math.atan2(d[2], d[0]), pitch: Math.atan2(d[1], flat) }); }
  get count() { return (this.rows.box.length + this.rows.can.length + this.rows.ball.length) / 20; }
  build() {
    const box = new Blocks(); const f = .5; box.quad([[-f, -f, -f], [-f, -f, f], [-f, f, f], [-f, f, -f]], 'paint', 1, 0, [[0, 1], [1, 1], [1, 0], [0, 0]]).quad([[f, -f, f], [f, -f, -f], [f, f, -f], [f, f, f]], 'paint', 1, 0, [[0, 1], [1, 1], [1, 0], [0, 0]]).quad([[-f, -f, f], [f, -f, f], [f, f, f], [-f, f, f]], 'paint').quad([[f, -f, -f], [-f, -f, -f], [-f, f, -f], [f, f, -f]], 'paint').quad([[-f, f, f], [f, f, f], [f, f, -f], [-f, f, -f]], 'paint').quad([[-f, -f, -f], [f, -f, -f], [f, -f, f], [-f, -f, f]], 'paint');
    const can = new Blocks().turned([[f, -f], [f, f]], 0, 0, 'paint', 14).turned([[f, f], [0, f]], 0, 0, 'paint', 14), ball = new Blocks(), k = 7; ball.turned(Array.from({ length: k + 1 }, (_, i) => { const a = Math.PI * i / k; return [f * Math.sin(a), -f * Math.cos(a)] as [number, number]; }), 0, 0, 'paint', 12);
    const g = new THREE.Group(), mat = solid({ head: 'in vec4 iA, iB, iC, iD, iE; flat out vec3 vC; flat out float vSeed;', takes: 'flat in vec3 vC; flat in float vSeed;', color: 'vC', seed: 'vSeed', place: /* glsl */ `m = int(iC.x + .5); if (m == ${MAT.decal}) { vU = iD.xy + uv * iD.zw; if (normal.x > -.5) m = ${MAT.dark}; } else if (iD.x != 1.) p.xz *= mix(1., iD.x, position.y + .5); vA = uMatA[m]; vB = uMatB[m]; vOpen = iC.y * mix(.72, 1., position.y + .5); vC = iE.rgb; vSeed = iC.z;
      p *= iB.xyz; n /= iB.xyz; float a = iB.w, b = iC.w; p.yz = turn(p.yz, b); n.yz = turn(n.yz, b); p.xy = turn(p.xy, a); n.xy = turn(n.xy, a); p.xz = turn(p.xz, iA.w) + iA.xz; p.y += iA.y; n.xz = turn(n.xz, iA.w); n = normalize(n);` });
    for (const [name, shape] of [['box', box], ['can', can], ['ball', ball]] as const) { const r = this.rows[name]; if (!r.length) continue; const q = geometry(shape.shape(), true) as THREE.InstancedBufferGeometry, b = new THREE.InstancedInterleavedBuffer(new Float32Array(r), 20, 1); ['iA', 'iB', 'iC', 'iD', 'iE'].forEach((n, i) => q.setAttribute(n, new THREE.InterleavedBufferAttribute(b, 4, i * 4))); q.instanceCount = r.length / 20; const m = new THREE.Mesh(q, mat); m.frustumCulled = false; g.add(m); }
    return g;
  }
}
