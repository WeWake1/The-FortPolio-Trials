import * as THREE from 'three';
import list from './materials.json';
import { paint, TURN } from '../gfx/shared';

/** One moulded thing. `att` holds the material, how open each corner is to the sky (0..255), a tag for parts that move on their own, and a spare. */
export interface Shape { pos: Float32Array | Int16Array; nor: Int8Array; att: Uint8Array; uv?: Float32Array | Uint16Array; idx: Uint16Array | Uint32Array; unit?: number }
export const MAT = Object.fromEntries(list.map((m, i) => [m.n, i])) as Record<string, number>;
const MAX = 48, A = Array.from({ length: MAX }, () => new THREE.Vector4()), B = Array.from({ length: MAX }, () => new THREE.Vector4());
list.forEach((m, i) => { const c = new THREE.Color(m.c); A[i].set(c.r, c.g, c.b, m.r); B[i].set(m.m ?? 0, m.k ?? 0, 0, 0); });
export const TABLE = { uMatA: { value: A }, uMatB: { value: B }, uAtlas: { value: null as THREE.Texture | null } };

/** Boxes with their corners pulled about: enough for anything seen from the sky. */
export class Blocks {
  private p: number[] = []; private n: number[] = []; private a: number[] = []; private i: number[] = []; private t: number[] = [];
  quad(q: number[][], mat: string, open: number | number[] = 1, tag = 0, uv: number[][] = [[0, 0], [1, 0], [1, 1], [0, 1]]) {
    const [a, b, , d] = q, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(n[0], n[1], n[2]) || 1, at = this.p.length / 3;
    q.forEach((c, k) => { this.p.push(c[0], c[1], c[2]); this.n.push(n[0] / l * 127, n[1] / l * 127, n[2] / l * 127); this.a.push(MAT[mat], Math.round((typeof open === 'number' ? open : open[k]) * 255), tag, 0); this.t.push(...uv[k]); }); this.i.push(at, at + 1, at + 2, at, at + 2, at + 3); return this;
  }
  /** x0..x1 long, y0..y1 high, z0..z1 wide; the top can be pulled in at the front, the back and the sides */
  box(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, mat: string, o: { front?: number; back?: number; side?: number; top?: string; ends?: string; open?: number; foot?: number; tag?: number; bottom?: boolean } = {}) {
    const f = o.front ?? 0, b = o.back ?? 0, s = o.side ?? 0, hi = o.open ?? 1, lo = o.foot ?? .5, tag = o.tag ?? 0, w = [lo, lo, hi, hi], L = [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], T = [[x0 + b, y1, z0 + s], [x1 - f, y1, z0 + s], [x1 - f, y1, z1 - s], [x0 + b, y1, z1 - s]];
    this.quad([L[3], L[2], T[2], T[3]], mat, w, tag); this.quad([L[1], L[0], T[0], T[1]], mat, w, tag); this.quad([L[2], L[1], T[1], T[2]], o.ends ?? mat, w, tag); this.quad([L[0], L[3], T[3], T[0]], o.ends ?? mat, w, tag); this.quad([T[3], T[2], T[1], T[0]], o.top ?? mat, hi, tag); if (o.bottom) this.quad([L[0], L[1], L[2], L[3]], mat, lo * .5, tag); return this;
  }
  /** a round pillar, ball or bucket: rings of [radius, height] */
  turned(rings: [number, number][], cx: number, cz: number, mat: string, seg = 10, open: number | number[] = 1, tag = 0) {
    for (let k = 0; k + 1 < rings.length; k++) { const [r0, y0] = rings[k], [r1, y1] = rings[k + 1], at = this.p.length / 3, dy = y1 - y0, dr = r1 - r0, l = Math.hypot(dy, dr) || 1; for (let i = 0; i <= seg; i++) { const t = i / seg * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); for (const [r, y, j] of [[r0, y0, k], [r1, y1, k + 1]] as const) { this.p.push(cx + r * c, y, cz + r * s); this.n.push(c * dy / l * 127, -dr / l * 127, s * dy / l * 127); this.a.push(MAT[mat], Math.round((typeof open === 'number' ? open : open[j]) * 255), tag, 0); this.t.push(i / seg, j / rings.length); } if (i < seg) { const q = at + i * 2; this.i.push(q, q + 1, q + 3, q, q + 3, q + 2); } } } return this;
  }
  shape(): Shape { return { pos: new Float32Array(this.p), nor: Int8Array.from(this.n, Math.round), att: new Uint8Array(this.a), uv: new Float32Array(this.t), idx: new Uint32Array(this.i) }; }
}

export function geometry(s: Shape, copies = false) {
  const g = copies ? new THREE.InstancedBufferGeometry() : new THREE.BufferGeometry(); const n = s.att.length / 4; g.setAttribute('position', new THREE.BufferAttribute(s.pos, s.pos.length / n)); g.setAttribute('unit', new THREE.InstancedBufferAttribute(new Float32Array(1).fill(s.unit ?? 1), 1, false, 1e6)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5); g.setAttribute('normal', new THREE.BufferAttribute(s.nor, s.nor.length / n, true)); g.setAttribute('att', new THREE.BufferAttribute(s.att, 4)); if (s.uv) g.setAttribute('uv', new THREE.BufferAttribute(s.uv, 2, s.uv instanceof Uint16Array)); g.setIndex(new THREE.BufferAttribute(s.idx, 1)); return g;
}

/** Reads a material out of the table and shades with it. `C` is the vehicle's own colour, `D` its lamps: brake, head, left, right. */
export const SOLID = {
  vert: /* glsl */ `uniform vec4 uMatA[${MAX}], uMatB[${MAX}]; flat out vec4 vA, vB; out float vOpen; out vec3 vP, vN; out vec2 vU;`,
  frag: /* glsl */ `flat in vec4 vA, vB; in float vOpen; in vec3 vP, vN; in vec2 vU; uniform sampler2D uAtlas;
    vec3 hue(float h){ float a = h * 6.2832; return clamp(.5 + .75 * vec3(cos(a), cos(a - 2.094), cos(a + 2.094)), 0., 1.); }
    vec3 art_ = vec3(0.); // what is painted here; read in main, because Direct3D will not have a discard any deeper than that
    vec3 shade(vec3 C, float seed, vec4 D){
      vec3 alb = vA.rgb, glow = vec3(0.); float rough = vA.a, metal = vB.x; int k = int(vB.y + .5); vec3 n = normalize(vN); float shut = vOpen * vOpen * .35 + vOpen * .65; vec3 dye = hue(h11(seed * (k == 10 ? 37. : 13.)));
      if (k == 1) alb = C; else if (k == 2) alb = mix(C, vec3(.86, .84, .78), .82);
      else if (k == 4) glow = vec3(1., .86, .64) * D.y * 14.; else if (k == 5) glow = vec3(1., .026, .012) * (D.x * 5.5 + D.y * 1.2 + .10);
      else if (k == 6) glow = vec3(1., .36, .02) * D.z * 14.; else if (k == 7) glow = vec3(1., .36, .02) * D.w * 14.; else if (k == 8) glow = alb * vec3(1., .82, .56) * .9 * uLamp;
      else if (k == 9) alb *= mix(vec3(.55, .5, .48), vec3(1.45, 1.4, 1.3), h11(seed * 91.)); else if (k == 10) alb = mix(dye, vec3(.8), .35 + .5 * h11(seed * 71.)) * (.25 + .6 * h11(seed * 53.)); else if (k == 11) alb = mix(vec3(.05, .07, .14), vec3(.32, .29, .25), h11(seed * 17.));
      else if (k == 12) alb = h11(seed * 29.) < .5 ? vec3(.04) : mix(dye, vec3(.75), .42) * mix(.25, .8, h11(seed * 43.)); else if (k == 13) alb = art_ * art_; else if (k == 14) glow = alb * 5. * uLamp;
      return lit(alb, rough, metal, shut, n, vP) + glow; }`,
};
export const solid = (own: { head: string; place: string; color?: string; seed?: string; lamps?: string; takes?: string; cut?: string; glow?: string }, u: Record<string, THREE.IUniform> = {}, more: Partial<THREE.ShaderMaterialParameters> = {}) => paint('solid',
  `in vec3 position; in vec3 normal; in vec4 att; in vec2 uv; in float unit; ${SOLID.vert} ${TURN} ${own.head}
   void main(){ int m = int(att.x + .5); vA = uMatA[m]; vB = uMatB[m]; vOpen = att.y / 255.; vU = uv; vec3 p = position * unit, n = normal; ${own.place} vP = p; vN = n; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
  `${SOLID.frag} ${own.takes ?? ''} void main(){ if (uUpside > .5 && vP.y < 0.) discard; vec2 ux = dFdx(vU), uy = dFdy(vU); if (abs(vB.y - 13.) < .5) { vec4 t = textureGrad(uAtlas, vU, ux, uy); if (t.a < .5) discard; art_ = t.rgb; } ${own.cut ? `if (${own.cut}) discard;` : ''} vec3 c = shade(${own.color ?? 'vec3(.5)'}, ${own.seed ?? '0.'}, ${own.lamps ?? 'vec4(0.)'})${own.glow ? ` + ${own.glow}` : ''}; o = vec4(air(c, vP), 1.); }`, { ...TABLE, ...u }, more);
