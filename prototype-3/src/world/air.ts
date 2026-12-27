// Whatever is up in the air: fireworks, petals, birds, steam. All of it is worked out on the graphics card from a handful of numbers.
import * as THREE from 'three';
import { paint, TURN } from '../gfx/shared';
import { SEEN } from '../gfx/pipeline';
import { dice, type Plan } from './plan';
import { GLOWS } from './traffic';

const quad = (n: number, corners = [-1, -1, 1, -1, 1, 1, -1, 1]) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(corners, 2)); g.setIndex([0, 1, 2, 0, 2, 3]); g.boundingSphere = new THREE.Sphere(); g.instanceCount = n; return g; };
const V4 = (n: number) => ({ value: Array.from({ length: n }, () => new THREE.Vector4(0, 0, 0, -1e3)) });

/** Fireworks. A shell is a place, a moment, a colour and a size; its sparks know the rest. A spark is a line from where it is to where it was a moment ago. */
export class Fireworks {
  readonly mesh: THREE.Mesh; /** the glow that a shell throws on the town */ readonly spill: THREE.Mesh; private next = 0; readonly u;
  constructor(readonly shells = 14, sparks = 170, life = 1, seed = 88) {
    this.u = { uAt: V4(shells), uHow: V4(shells) }; const n = shells * sparks, D = dice(seed), g = quad(n), a = new Float32Array(n * 4), r2 = Math.sqrt(life), f = (x: number) => x.toFixed(4); for (let i = 0; i < n; i++) { const y = D() * 2 - 1, t = D() * 6.2832, r = Math.sqrt(1 - y * y), k = D() < .22 ? .45 + .2 * D() : .84 + .16 * D(); a.set([r * Math.cos(t) * k, y * k, r * Math.sin(t) * k, (i / sparks | 0) + D() * .98], i * 4); } g.setAttribute('iA', new THREE.InstancedBufferAttribute(a, 4));
    const HUE = 'vec3 tint(float h){ return clamp(.5 + .75 * vec3(cos(h * 6.2832), cos(h * 6.2832 - 2.094), cos(h * 6.2832 + 2.094)), .02, 1.); }', HAVE = `uniform vec4 uAt[${shells}], uHow[${shells}];`;
    this.mesh = new THREE.Mesh(g, paint('fireworks', `in vec2 position; in vec4 iA; ${HAVE} uniform float uTime, uFog, uUpside; uniform sampler2D uSeen; uniform vec2 uClip, uSize; out vec2 vQ; out vec3 vC; flat out float vL; ${HUE}
      // thrown hard, stopped by the air, and then it only falls
      vec3 way(vec4 how, float t){ float far = how.y * (1. - exp(-t * ${f(3.6 / r2)})); return vec3(iA.x * far, iA.y * far * (how.z > .5 ? .10 : 1.) - ${f(2.6)} * t * t * how.y / 34., iA.z * far); }
      void main(){ int s = int(iA.w); float q = fract(iA.w), t = uTime - uAt[s].w, life = (1.3 + 1.2 * q) * ${f(life)}; vec4 how = uHow[s]; gl_Position = vec4(0., 0., 2., 1.); vC = vec3(0.); vQ = vec2(0.); vL = 0.; if (t < 0. || t > life || uUpside > .5) return;
        mat4 M = projectionMatrix * viewMatrix; vec4 A = M * vec4(uAt[s].xyz + way(how, t), 1.), B = M * vec4(uAt[s].xyz + way(how, max(t - ${f(.20 * r2)}, 0.)), 1.); if (A.w < 1. || B.w < 1.) return; vec2 at = A.xy / A.w * .5 + .5; float z = textureLod(uSeen, at, 0.).r * 2. - 1.; if (2. * uClip.x * uClip.y / (uClip.y + uClip.x - z * (uClip.y - uClip.x)) < A.w * .995 - .5) return;
        vec2 m = .5 * uSize, a = A.xy / A.w * m, b = B.xy / B.w * m, d = a - b; float l = length(d), own = how.y * .0062 * projectionMatrix[1][1] * m.y / A.w, w = max(own, .8), wide = w * 5.; d = l > .01 ? d / l : vec2(1., 0.); vec2 c = mix(b, a, position.x * .5 + .5) + (d * position.x + vec2(-d.y, d.x) * position.y) * wide; vL = l * .5 / w; vQ = vec2(position.x * (l * .5 + wide), position.y * wide) / w;
        vec3 k = mix(tint(how.x), vec3(1., .74, .40), how.w > .5 ? step(.5, q) : .08); k = mix(vec3(1.), k, smoothstep(0., ${f(.26 * life)}, t)); float left = 1. - t / life, tw = left < .5 ? .45 + .55 * sin(t * 53. + q * 90.) : 1.; vC = k * 15. * pow(left, 1.6) * tw * (.5 + .9 * q) * min(own / .8, 1.) * exp(-A.w * uFog * .8); gl_Position = vec4(c / m * A.w, 0., A.w); }`,
      'in vec2 vQ; in vec3 vC; flat in float vL; void main(){ float u = clamp((vQ.x + vL) / (2. * vL + .01), 0., 1.), d = length(vec2(max(abs(vQ.x) - vL, 0.), vQ.y)), h = max(1. - d / 5., 0.); o = vec4(vC * u * u * (smoothstep(1.15, .35, d) + h * h * h * .10), 1.); }', { ...SEEN, ...this.u }, { ...GLOWS, side: THREE.DoubleSide })); this.mesh.frustumCulled = false; this.mesh.visible = false;
    const h = quad(shells), ids = new Float32Array(shells).map((_, i) => i); h.setAttribute('iS', new THREE.InstancedBufferAttribute(ids, 1));
    this.spill = new THREE.Mesh(h, paint('fireworks on the town', `in vec2 position; in float iS; ${HAVE} uniform float uTime; uniform vec4 uRect; out vec2 vQ; out vec3 vC; ${HUE} void main(){ vec4 a = uAt[int(iS + .5)], b = uHow[int(iS + .5)]; float t = uTime - a.w; vQ = position; vC = t < 0. || t > 2. ? vec3(0.) : mix(vec3(1.), tint(b.x), smoothstep(0., .2, t)) * exp(-t * 3.) * 1.5; gl_Position = vC.r + vC.g + vC.b < .004 ? vec4(2.) : vec4((a.xz + position * b.y * 1.9 - uRect.xy) / uRect.zw * 2. - 1., 0., 1.); }`, 'in vec2 vQ; in vec3 vC; void main(){ float r = 1. - dot(vQ, vQ); if (r <= 0.) discard; o = vec4(vC * r * r, 0.); }', { ...this.u, uRect: { value: new THREE.Vector4() } }, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide })); this.spill.frustumCulled = false; this.life = 2.6 * life;
  }
  private life: number; private until = -1;
  /** @param hue 0..1 @param ring flat instead of round @param mixed half of it in gold */
  fire(x: number, y: number, z: number, at: number, size = 34, hue = 0, ring = false, mixed = false) { const k = this.next++ % this.shells; this.u.uAt.value[k].set(x, y, z, at); this.u.uHow.value[k].set(hue, size, ring ? 1 : 0, mixed ? 1 : 0); this.until = Math.max(this.until, at + this.life); }
  update(now: number) { this.mesh.visible = this.spill.visible = now < this.until; } reset() { for (const v of this.u.uAt.value) v.w = -1e3; this.until = -1; }
}

/** Petals, all the time, in a box that goes where the camera goes; and more of them when something shakes the trees. */
export class Petals {
  readonly mesh: THREE.Mesh; readonly u = { uMany: { value: 1 }, uGust: { value: 0 } };
  constructor(n = 420) {
    const D = dice(61), g = quad(n), a = new Float32Array(n * 4); for (let i = 0; i < n; i++) a.set([D(), D(), D(), D()], i * 4); g.setAttribute('iA', new THREE.InstancedBufferAttribute(a, 4));
    this.mesh = new THREE.Mesh(g, paint('petals', `in vec2 position; in vec4 iA; uniform float uTime, uMany, uGust; uniform vec3 uEye; out vec2 vQ; out vec3 vP; flat out vec3 vN; flat out float vS; ${TURN}
      void main(){ vec3 box = vec3(46., 9., 34.), at = vec3(uEye.x + 19., 0., uEye.z); float s = iA.w, fall = .42 + .5 * s; vec3 p = iA.xyz * box + vec3(uTime * (.5 + .4 * s) + 1.1 * uGust * s, -uTime * fall, uTime * (.22 * s - .1)) + vec3(sin(uTime * 1.3 + s * 40.), 0., cos(uTime * 1.1 + s * 31.)) * .5; p = mod(p - at + box * .5 * vec3(1., 0., 1.), box) + at - box * .5 * vec3(1., 0., 1.); p.y = max(p.y - .3, .03);
        float lie = step(p.y, .05), a = uTime * (2. + 3. * s) * (1. - lie) + s * 50.; vec2 c = position * vec2(.055, .04) * (.7 + .7 * fract(s * 7.)); vec3 u = vec3(cos(a), sin(a) * .8 * (1. - lie), sin(a * .7) * (1. - lie * .5)), w = normalize(cross(u, vec3(.3, 1., .2 + s))); u = normalize(u); vN = lie > .5 ? vec3(0., 1., 0.) : normalize(cross(w, u)); if (lie > .5) { u = vec3(cos(s * 40.), 0., sin(s * 40.)); w = vec3(-u.z, 0., u.x); } vP = p + u * c.x + w * c.y; vQ = position; vS = s; float close = distance(p, uEye); gl_Position = fract(s * 13.7) > uMany || close < 3. ? vec4(0., 0., 2., 1.) : projectionMatrix * viewMatrix * vec4(vP, 1.); }`,
      'in vec2 vQ; in vec3 vP; flat in vec3 vN; flat in float vS; void main(){ if (uUpside > .5 && vP.y < 0.) discard; if (dot(vQ, vQ) > .9 || (vQ.x > .62 && abs(vQ.y) < .2)) discard; vec3 c = mix(vec3(.95, .20, .42), vec3(1., .52, .68), fract(vS * 9.)); o = vec4(air(lit(c, .7, 0., 1., vN, vP) + c * .16 * (uDusk + uLamp * .3), vP), 1.); }', this.u, { side: THREE.DoubleSide })); this.mesh.frustumCulled = false;
  }
}

/** Crows on the wires, until somebody honks. */
export class Birds {
  readonly mesh: THREE.Mesh; readonly u = { uOff: { value: 1e9 } };
  constructor(plan: Plan, n = 46) {
    const D = dice(17), g = new THREE.InstancedBufferGeometry(), a = new Float32Array(n * 4), b = new Float32Array(n * 4), h = plan.neckHalf(121) + .9; // body, tail, and two wings of two feathers each; the third number says how far out on the wing a corner is
    const P = [0, .02, .16, 0, 0, .035, -.16, 0, 0, .02, 0, 0, /* right */ .05, 0, .03, 0, -.10, 0, .03, 0, .02, 0, .30, 1, -.12, 0, .22, 1, -.10, 0, .56, 2, /* left */ .05, 0, -.03, 0, -.10, 0, -.03, 0, .02, 0, -.30, 1, -.12, 0, -.22, 1, -.10, 0, -.56, 2]; const pos: number[] = [], out: number[] = []; for (let i = 0; i < P.length; i += 4) { pos.push(P[i], P[i + 1], P[i + 2]); out.push(P[i + 3]); }
    // the body is a small spindle
    const base = pos.length / 3, ring = 6, rows: [number, number, number][] = [[.21, .0, .0], [.13, .055, .02], [-.02, .07, .01], [-.17, .035, 0], [-.34, .045, -.01]]; for (const [x, r, y] of rows) for (let j = 0; j < ring; j++) { const t = j / ring * 6.2832; pos.push(x, y + Math.cos(t) * r * (x < -.3 ? .15 : 1), Math.sin(t) * r); out.push(0); } const ix = [3, 4, 5, 4, 6, 5, 5, 6, 7, 8, 10, 9, 9, 10, 11, 10, 12, 11]; for (let i = 0; i + 1 < rows.length; i++) for (let j = 0; j < ring; j++) { const p = base + i * ring + j, q = base + i * ring + (j + 1) % ring; ix.push(p, q, p + ring, q, q + ring, p + ring); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('wing', new THREE.Float32BufferAttribute(out, 1)); g.setIndex(ix);
    for (let i = 0; i < n; i++) { const on = D() < .72, x = on ? 121 : 124 + D() * 27, z = on ? (D() * 2 - 1) * (h - 1) : (D() < .5 ? -1 : 1) * (h + 3 + D() * .5); a.set([x, on ? 8.44 : 8.86, z, D()], i * 4); b.set([(D() - .5) * 1.6, 1.4 + D() * 2.2, (D() - .5) * 1.8, D()], i * 4); } g.setAttribute('iA', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('iB', new THREE.InstancedBufferAttribute(b, 4)); g.instanceCount = n; g.boundingSphere = new THREE.Sphere();
    this.mesh = new THREE.Mesh(g, paint('birds', `in vec3 position; in float wing; in vec4 iA, iB; uniform float uTime, uOff; out vec3 vP; ${TURN}
      void main(){ float t = max(uTime - uOff - iB.w * .5 - abs(iA.z) * .012, 0.), go = smoothstep(0., .25, t); vec3 v = vec3(-4.2 + iB.x * 3.2, iB.y * 1.35, iB.z * 5.5 + sign(iA.z) * 1.6), d = v * (t + .45 * (exp(-t * 2.2) - 1.)) + vec3(sin(t * 1.7 + iA.w * 9.), .25 * sin(t * 2.3 + iA.w * 4.), cos(t * 1.3 + iA.w * 7.)) * .5 * go * min(t, 2.);
        float flap = sin((uTime + iA.w * 3.) * (17. + 5. * iB.w)) * go, yaw = mix(iA.w * 1.2 + (iA.w > .5 ? 2.6 : -.4), atan(v.z, v.x), go); vec3 p = position; if (wing > .5) { float s = sign(p.z); if (go < .01) p = vec3(p.x * .8 - .10, .05 - abs(p.z) * .10, s * .06); else { p.z *= 1. - .16 * abs(flap); p.y += abs(p.z) * flap * (wing > 1.5 ? 1.35 : .95); } } else if (go < .5) { float c = .30 * sin(uTime * .9 + iA.w * 60.) * step(.12, p.x); p.y += c * .06; } p.xy = turn(p.xy, .30 * go + (go < .5 ? .5 : 0.)); p.xz = turn(p.xz, yaw); vP = iA.xyz + d + p * (1.05 + .3 * iA.w); gl_Position = t > 9. ? vec4(0., 0., 2., 1.) : projectionMatrix * viewMatrix * vec4(vP, 1.); }`,
      'in vec3 vP; void main(){ if (uUpside > .5 && vP.y < 0.) discard; o = vec4(air(vec3(.012, .010, .018) + skyOn(vec3(0., 1., 0.)) * .02, vP), 1.); }', this.u, { side: THREE.DoubleSide })); this.mesh.frustumCulled = false;
  }
  /** off they go */
  fright(now: number) { if (this.u.uOff.value > now) this.u.uOff.value = now; } back() { this.u.uOff.value = 1e9; }
}

/** Steam and smoke: soft balls that grow, rise and thin out. */
export class Puffs {
  readonly mesh: THREE.Mesh; private a: THREE.InstancedBufferAttribute; private b: THREE.InstancedBufferAttribute; private c: THREE.InstancedBufferAttribute; private k = 0; private until = -1;
  constructor(readonly n = 90) {
    const g = quad(n), make = (s: number, fill = 0) => { const x = new THREE.InstancedBufferAttribute(new Float32Array(n * s).fill(fill), s); x.setUsage(THREE.DynamicDrawUsage); return x; }; this.a = make(4, -1e3); this.b = make(4); this.c = make(4); g.setAttribute('iA', this.a); g.setAttribute('iB', this.b); g.setAttribute('iC', this.c);
    this.mesh = new THREE.Mesh(g, paint('puffs', `in vec2 position; in vec4 iA, iB, iC; uniform float uTime; out vec2 vQ; out vec3 vP; out float vK; flat out float vS;
      void main(){ float t = uTime - iA.w, u = t / iC.y; gl_Position = vec4(0., 0., 2., 1.); vQ = position; vK = 0.; vP = vec3(0.); vS = iC.w; if (t < 0. || u > 1.) return; vec3 p = iA.xyz + iB.xyz * (1. - exp(-t * 2.6)) / 2.6 + vec3(.25 * t, iC.z * t, 0.); float r = iB.w * (.35 + 1.9 * sqrt(u)); vec4 q = viewMatrix * vec4(p, 1.); q.xy += position * r; vK = (1. - u) * (1. - u) * smoothstep(0., .08, u) * iC.x; vP = p; gl_Position = projectionMatrix * q; }`,
      `in vec2 vQ; in vec3 vP; in float vK; flat in float vS; void main(){ if (uUpside > .5 && vP.y < 0.) discard; float n = fbm(vQ * 1.9 + vS * 40. + vec2(0., -uTime * .5)), d = length(vQ) + (n - .5) * 1.15, r = max(1. - d * 1.25, 0.); if (r <= 0. || dot(vQ, vQ) > 1.) discard; float a = vK * (1. - exp(-r * 2.6)) * (.35 + .9 * n) * smoothstep(1., .8, length(vQ)); vec3 g = pool(vP.xz).rgb * .5 + still(vP.xz) * .6; g = mix(vec3(dot(g, vec3(.4, .5, .1))), g, .55); vec3 c = vec3(.74, .72, .76) * (skyOn(normalize(vec3(vQ.x, vQ.y + .5, -.5))) * (.6 + .8 * n) + g); o = vec4(air(c, vP) * a, a); }`, {}, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, transparent: true, depthWrite: false })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 9; this.mesh.visible = false;
  }
  /** @param v how fast it comes out, metres a second @param r how large @param k how thick @param life seconds */
  blow(x: number, y: number, z: number, now: number, v: [number, number, number], r = .3, k = .5, life = 1.6, rise = .35) { const i = this.k++ % this.n; this.a.setXYZW(i, x, y, z, now); this.b.setXYZW(i, v[0], v[1], v[2], r); this.c.setXYZW(i, k, life, rise, Math.random()); this.a.needsUpdate = this.b.needsUpdate = this.c.needsUpdate = true; this.until = Math.max(this.until, now + life); }
  update(now: number) { this.mesh.visible = now < this.until; }
}
