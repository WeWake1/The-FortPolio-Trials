import * as THREE from 'three';
import { G, paint, TURN } from '../gfx/shared';
import { SEEN } from '../gfx/pipeline';
import { GLOWS, LAMP_FRAG, LAMP_VERT } from './traffic';
import type { Plan } from './plan';

const ADD: Partial<THREE.ShaderMaterialParameters> = { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide };
const quad = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 1, -1, 1, 1, -1, 1], 2)); g.setIndex([0, 1, 2, 0, 2, 3]); g.boundingSphere = new THREE.Sphere(); return g; };

/** A lamp that never moves. `throw` is how far its light reaches along the ground, 0 for none; `on` is what switches it. */
export interface Lamp { x: number; y: number; z: number; r: number; color: [number, number, number]; reach?: number; spill?: number; beat?: number }
/** Everything that shines and stands still. Sprites for the lens, soft circles for the ground. */
export class Lamps {
  readonly mesh: THREE.Mesh; readonly spill: THREE.Mesh; readonly u = { /** 0 is the street lamps' own switch; 1 the name, 2 the amplifier, 3 the frets, 4 beacons, 5 the town, 6 the cable and 7 what runs along it */ uBeats: { value: new Float32Array(8).fill(1) } };
  constructor(list: Lamp[]) {
    const a = new Float32Array(list.length * 4), b = new Float32Array(list.length * 4), c = new Float32Array(list.length * 2); list.forEach((l, i) => { a.set([l.x, l.y, l.z, l.r], i * 4); b.set([...l.color, l.beat ?? 0], i * 4); c.set([l.reach ?? 0, l.spill ?? .05], i * 2); });
    const g = quad(); g.setAttribute('iA', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('iB', new THREE.InstancedBufferAttribute(b, 4)); g.setAttribute('iC', new THREE.InstancedBufferAttribute(c, 2)); g.instanceCount = list.length;
    this.mesh = new THREE.Mesh(g, paint('lamps', `in vec2 position; in vec4 iA, iB; uniform float uLamp, uBeat, uBeats[8]; ${LAMP_VERT} void main(){ int b = int(iB.w + .001); float on = b == 0 ? uLamp : uBeats[b]; if (b == 6) { float q = (fract(fract(iB.w) * 3. - uBeat * .5) - .5) * 6.; on *= .32 + 3.4 * exp(-q * q) * uBeats[7]; } lamp(iA.xyz, iA.w, iB.rgb * on, position, 1.); }`, LAMP_FRAG, { ...SEEN, ...this.u }, GLOWS)); this.mesh.frustumCulled = false;
    this.spill = new THREE.Mesh(g, paint('lamp spill', 'in vec2 position; in vec4 iA, iB; in vec2 iC; uniform vec4 uRect; out vec2 vQ; out vec3 vC; void main(){ vQ = position; vC = iB.rgb * iC.y; gl_Position = iC.x == 0. ? vec4(2.) : vec4((iA.xz + position * iC.x - uRect.xy) / uRect.zw * 2. - 1., 0., 1.); }', 'in vec2 vQ; in vec3 vC; void main(){ float r = 1. - dot(vQ, vQ); if (r <= 0.) discard; o = vec4(vC * r * r * r, 0.); }', { uRect: { value: new THREE.Vector4() } }, ADD)); this.spill.frustumCulled = false;
  }
}

/** Light without a lamp: what lies on the road under somebody who is playing. Lorries have it anyway. */
export class Spots {
  readonly mesh: THREE.Mesh; private a: THREE.InstancedBufferAttribute; private b: THREE.InstancedBufferAttribute;
  constructor(readonly many = 16) { const g = quad(); this.a = new THREE.InstancedBufferAttribute(new Float32Array(many * 4), 4); this.b = new THREE.InstancedBufferAttribute(new Float32Array(many * 4), 4); for (const x of [this.a, this.b]) x.setUsage(THREE.DynamicDrawUsage); g.setAttribute('iA', this.a); g.setAttribute('iB', this.b); g.instanceCount = many;
    this.mesh = new THREE.Mesh(g, paint('spots', `in vec2 position; in vec4 iA, iB; uniform vec4 uRect; out vec2 vQ; flat out vec3 vC; flat out vec2 vH; ${TURN} void main(){ vH = iA.zw; vec2 e = iA.zw + 1.7; vQ = position * e; vC = iB.rgb; vec2 p = turn(position * e, iB.w) + iA.xy; gl_Position = dot(vC, vC) == 0. ? vec4(2.) : vec4((p - uRect.xy) / uRect.zw * 2. - 1., 0., 1.); }`, 'in vec2 vQ; flat in vec3 vC; flat in vec2 vH; void main(){ vec2 d = abs(vQ) - vH + .3; float r = length(max(d, 0.)) + min(max(d.x, d.y), 0.); r = clamp(1. - max(r, 0.) / 2., 0., 1.); o = vec4(vC * r * r, 0.); }', { uRect: { value: new THREE.Vector4() } }, ADD)); this.mesh.frustumCulled = false; }
  /** half as long, half as wide, facing */
  set(i: number, x: number, z: number, l: number, w: number, yaw: number, r: number, g: number, b: number) { this.a.setXYZW(i, x, z, l, w); this.b.setXYZW(i, r, g, b, yaw); this.a.needsUpdate = this.b.needsUpdate = true; }
}

/** The six strings: rows of light set into the road. A pluck runs along them in both directions, the way it does on a real string. */
export class Strings {
  readonly mesh: THREE.Mesh; readonly spill: THREE.Mesh; readonly SPEED = 210; private slot = new Int8Array(6);
  readonly u = { uPluck: { value: Array.from({ length: 24 }, () => new THREE.Vector4(0, -100, 0, 0)) }, uBase: { value: 0 }, /** the part that runs over the body, before the stop line: 0..1 */ uBody: { value: 1 }, /** how far a string swings, in metres. Not in the street, where it would look like an accident */ uSwing: { value: 0 } };
  constructor(readonly plan: Plan) {
    const rows: number[] = [], { nutX, posts, board } = plan.d; for (let i = 0; i < 6; i++) for (let x = 3; x < posts[i][0]; x += x < board + 20 ? 1.6 : 1.45) rows.push(x, plan.string(i, x), i, x > nutX ? 1 : 0);
    const g = quad(); g.setAttribute('iA', new THREE.InstancedBufferAttribute(new Float32Array(rows), 4)); g.instanceCount = rows.length / 4;
    const POWER = /* glsl */ `uniform vec4 uPluck[24]; uniform float uBase, uBody, uSwing; vec3 power(vec4 a){ int s = int(a.z + .5); float hot = 0.; for (int k = 0; k < 4; k++) { vec4 q = uPluck[s * 4 + k]; float t = uTime - q.y; if (t < 0. || t > 4.) continue; float d = abs(a.x - q.x), e = (d - t * 210.) / (7. + t * 5.); hot += q.z * (exp(-e * e) * exp(-t * .75) * 1.5 + exp(-d * d / 90.) * exp(-t * 5.) * 2.2 + .10 * exp(-t * 1.5) * step(d, t * 210.)); }
      vec3 calm = mix(vec3(.62, .86, 1.), vec3(1., .80, .52), a.z / 7.); return calm * uBase * (a.x < 116. ? uBody : 1.) * (.75 + .25 * sin(uTime * 2. + a.x * .21 + a.z)) + mix(vec3(.55, .9, 1.), vec3(1.), min(hot, 1.)) * hot * 7.; }
      // a string that has been plucked swings between the bridge and the finger, in halves and thirds as well as whole
      float swing(vec4 a){ int s = int(a.z + .5); float w = 0.; for (int k = 0; k < 4; k++) { vec4 q = uPluck[s * 4 + k]; float t = uTime - q.y; if (t < 0. || t > 3.) continue; float L = (q.x < 95. ? 356. : q.x) - 3., u = (a.x - 3.) / L; if (u > 1.) continue; w += q.z * exp(-t * 2.3) * (sin(3.14159 * u) * sin(t * 41.) + .55 * sin(6.28318 * u) * sin(t * 67. + .5) + .35 * sin(9.42478 * u) * sin(t * 96. + 1.)); } return clamp(w, -1.6, 1.6) * uSwing; }`;
    this.mesh = new THREE.Mesh(g, paint('strings', `in vec2 position; in vec4 iA; uniform float uTime; ${LAMP_VERT} ${POWER} void main(){ vec3 c = power(iA); lamp(vec3(iA.x, .05, iA.y + swing(iA)), .085, c * 26., position, .9); }`, LAMP_FRAG, { ...SEEN, ...this.u }, GLOWS)); this.mesh.frustumCulled = false;
    this.spill = new THREE.Mesh(g, paint('string spill', `in vec2 position; in vec4 iA; uniform float uTime; uniform vec4 uRect; out vec2 vQ; out vec3 vC; ${POWER} void main(){ vQ = position; vC = power(iA) * .16; gl_Position = vec4((iA.xy + vec2(0., swing(iA)) + position * 3.4 - uRect.xy) / uRect.zw * 2. - 1., 0., 1.); }`, 'in vec2 vQ; in vec3 vC; void main(){ float r = 1. - dot(vQ, vQ); if (r <= 0.) discard; o = vec4(vC * r * r, 0.); }', { ...this.u, uRect: { value: new THREE.Vector4() } }, ADD)); this.spill.frustumCulled = false;
  }
  pluck(string: number, x: number, force = 1, at = G.uTime.value) { const k = this.slot[string] = (this.slot[string] + 1) % 4; this.u.uPluck.value[string * 4 + k].set(x, at, force, 0); }
  quiet() { for (const q of this.u.uPluck.value) q.set(0, -100, 0, 0); }
}

/** Pictures of the light on the ground, taken from straight above. Everything that shines is drawn into them, and everything that is lit reads them. */
export class Pools {
  private still: THREE.WebGLRenderTarget; private wide: THREE.WebGLRenderTarget; private close: THREE.WebGLRenderTarget; private scene = new THREE.Scene(); private cam = new THREE.Camera(); private fixed = new THREE.Scene(); private stale = true;
  constructor(plan: Plan, moving: THREE.Mesh[], fixed: THREE.Mesh[], k = 1) {
    const make = (w: number, h: number) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }), [x, z, w, h] = plan.d.near; this.still = make(1024, 416); this.wide = make(2048 * k | 0, 832 * k | 0); this.wide.texture.generateMipmaps = true; this.wide.texture.minFilter = THREE.LinearMipmapLinearFilter; this.close = make(640, 640);
    this.scene.add(...moving); this.fixed.add(...fixed); G.uStill.value = this.still.texture; G.uGlow.value = this.wide.texture; G.uClose.value = this.close.texture; G.uStillAt.value.set(x, z, w, h); G.uGlowAt.value.set(x, z, w, h); G.uCloseAt.value.set(0, 0, 44, 44);
  }
  private draw(r: THREE.WebGLRenderer, s: THREE.Scene, t: THREE.WebGLRenderTarget, rect: THREE.Vector4) { for (const o of s.children) ((o as THREE.Mesh).material as THREE.RawShaderMaterial).uniforms.uRect.value.copy(rect); r.setRenderTarget(t); r.setClearColor(0, 0); r.clear(); r.render(s, this.cam); }
  update(r: THREE.WebGLRenderer, cam: THREE.PerspectiveCamera) {
    const auto = r.autoClear; r.autoClear = false; if (this.stale) { this.draw(r, this.fixed, this.still, G.uStillAt.value); this.stale = false; } this.draw(r, this.scene, this.wide, G.uGlowAt.value);
    const e = cam.position, d = new THREE.Vector3(0, 0, -1).transformDirection(cam.matrixWorld), size = 44, ahead = size * .42; G.uCloseAt.value.set(e.x + d.x * ahead - size / 2, e.z + d.z * ahead - size / 2, size, size); if (e.y > 22) G.uCloseAt.value.set(1e5, 1e5, 44, 44); else this.draw(r, this.scene, this.close, G.uCloseAt.value); r.autoClear = auto;
  }
}
export { TURN };
