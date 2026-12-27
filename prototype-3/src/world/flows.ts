import * as THREE from 'three';
import { paint } from '../gfx/shared';
import { SEEN } from '../gfx/pipeline';
import type { Lamp } from './lights';
import { dice, type Plan } from './plan';
import { GLOWS, LAMP_FRAG, LAMP_VERT } from './traffic';

const N = 128;
/** The rest of town, where traffic moves. Two lights for every vehicle, white in front and red behind, kept to the left of the road. */
export class Flows {
  readonly mesh: THREE.Mesh; readonly u = { uDrive: { value: 0 }, uShow: { value: 1 } };
  constructor(plan: Plan, share = 1) {
    const f = plan.rows('flow'), D = dice(77), lines: { p: [number, number][]; big: boolean }[] = []; for (let i = 0; i < f.n; i++) { const k = f.a[i * 4 + 2]; (lines[k] ??= { p: [], big: !!f.a[i * 4 + 3] }).p.push([f.a[i * 4] / 20, f.a[i * 4 + 1] / 20]); }
    const tex = new Float32Array(lines.length * N * 4), rows: number[] = [], more: number[] = [];
    lines.forEach(({ p, big }, k) => {
      const s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const L = s[s.length - 1]; let j = 0; for (let i = 0; i < N; i++) { const a = L * i / (N - 1); while (j < p.length - 2 && s[j + 1] < a) j++; const t = (a - s[j]) / (s[j + 1] - s[j] || 1); tex.set([p[j][0] + (p[j + 1][0] - p[j][0]) * t, p[j][1] + (p[j + 1][1] - p[j][1]) * t, 0, 0], (k * N + i) * 4); }
      for (const way of [1, -1]) { const v = way * (big ? 8 + D() * 6 : 5 + D() * 3); for (let a = D() * 30; a < L; a += ((big ? 11 : 70) + D() * D() * (big ? 60 : 160)) / share) { rows.push(k, a, v, big ? 1.7 + (D() < .5 ? 0 : 2.6) : 1.6); more.push(L, .75 + .5 * D()); } }
    });
    const t = new THREE.DataTexture(tex, N, lines.length, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; const g = new THREE.InstancedBufferGeometry(), c: number[] = [], w: number[] = []; for (const q of [0, 1]) { c.push(-1, -1, 1, -1, 1, 1, -1, 1); w.push(q, q, q, q); } g.setAttribute('position', new THREE.Float32BufferAttribute(c, 2)); g.setAttribute('which', new THREE.Float32BufferAttribute(w, 1)); g.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]); g.setAttribute('iA', new THREE.InstancedBufferAttribute(new Float32Array(rows), 4)); g.setAttribute('iB', new THREE.InstancedBufferAttribute(new Float32Array(more), 2)); g.instanceCount = rows.length / 4; g.boundingSphere = new THREE.Sphere();
    this.mesh = new THREE.Mesh(g, paint('flows', `in vec2 position; in float which; in vec4 iA; in vec2 iB; uniform sampler2D uWays; uniform float uDrive, uShow; uniform vec3 uEye; ${LAMP_VERT}
      void main(){ float L = iB.x, s = mod(iA.y + uDrive * iA.z, L), way = sign(iA.z), q = s / L * ${N - 1}.; int i = int(min(floor(q), ${N - 2}.)), k = int(iA.x + .5); vec2 a = texelFetch(uWays, ivec2(i, k), 0).xy, b = texelFetch(uWays, ivec2(i + 1, k), 0).xy, d = normalize(b - a + 1e-5) * way, p = mix(a, b, q - float(i)) + vec2(d.y, -d.x) * iA.w + d * (which < .5 ? 1.8 : -1.8);
        vec3 at = vec3(p.x, .8, p.y), to = normalize(uEye - at); float face = dot(to.xz, d) * (which < .5 ? 1. : -1.), seen = max(smoothstep(-.1, .5, face), .6 * smoothstep(.3, .9, to.y)) * smoothstep(0., 12., min(s, L - s)); lamp(at, which < .5 ? .34 : .30, (which < .5 ? vec3(1., .84, .62) * 9. : vec3(1., .03, .014) * 7.) * seen * iB.y * uShow, position, .6); }`, LAMP_FRAG, { ...SEEN, uWays: { value: t }, ...this.u }, GLOWS)); this.mesh.frustumCulled = false;
  }
}
/** Lamps along every street in town, and a red light on whatever is tall enough to worry an aeroplane. */
export function townLamps(plan: Plan, list: Lamp[]) {
  const p = plan.rows('posts'); for (let i = 0; i < p.n; i++) list.push({ x: p.a[i * 3] / 20, y: 7.4, z: p.a[i * 3 + 1] / 20, r: .26, color: p.a[i * 3 + 2] ? [15, 17, 19] : [22, 10.6, 3.2], reach: 0, beat: 5 });
  const h = plan.rows('houses'); for (let i = 0; i < h.n; i++) { const o = i * 7; if (h.a[o + 5] < 9) continue; list.push({ x: h.a[o] / 20, y: h.a[o + 5] * 3.2 + 2.2, z: h.a[o + 1] / 20, r: .5, color: [18, .8, .4], reach: 0, beat: 4 }); }
}
