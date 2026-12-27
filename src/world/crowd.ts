import * as THREE from 'three';
import { SOFT, softUniforms } from './stage';

/** Out in the dark, a few hundred people are holding up their phones. */
export class Crowd {
  readonly points: THREE.Points; readonly u = { uTime: { value: 0 }, uK: { value: 0 }, uFocus: { value: 10 }, uBlur: { value: 0 }, uH: { value: 720 }, uProj: { value: 1 }, uBeat: { value: 0 }, ...softUniforms() };
  constructor(n: number) {
    const p = new Float32Array(n * 3), s = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const r = 32 + Math.pow(Math.random(), .8) * 130, a = (Math.random() - .5) * 2.4; p[i * 3] = Math.sin(a) * r; p[i * 3 + 2] = Math.cos(a) * r; p[i * 3 + 1] = -7 + Math.max(0, r - 45) * .16 + Math.random() * 3; s[i * 2] = Math.random(); s[i * 2 + 1] = Math.random(); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('seed', new THREE.BufferAttribute(s, 2));
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.u,
      vertexShader: `attribute vec2 seed; uniform float uTime, uFocus, uBlur, uH, uProj, uBeat; varying float vA, vOwn, vR; varying vec3 vC;
        void main(){ vec3 w = position; float a = uTime * (1.1 + .25 * seed.x) + seed.y * 1.4 + w.x * .02; w.x += sin(a) * .7; w.y += abs(cos(a)) * .3 + uBeat * .4 * seed.x; vec4 mv = viewMatrix * vec4(w, 1.); float z = -mv.z; vOwn = z; gl_Position = projectionMatrix * mv; if (z < 1.) gl_Position.w = -1.;
          float c = min(abs(uBlur * uH * (1. - uFocus / max(z, .01))), uH * .05), own = .055 * uProj * uH / max(z, .01), r = max(c, own) + .8; vR = r; vA = (own * own) / (r * r) * (.35 + 1.4 * seed.x * seed.x); vC = mix(vec3(1., .82, .62), vec3(.72, .86, 1.2), step(.4, seed.y)); gl_PointSize = r * 2.; }`,
      fragmentShader: `uniform float uK; varying float vA, vOwn, vR; varying vec3 vC; ${SOFT} void main(){ float r = length(gl_PointCoord * 2. - 1.); float d = smoothstep(1., 1. - 1.6 / vR, r) * (.75 + .45 * r * r); gl_FragColor = vec4(vC * d * vA * uK * 60. * step(.5, gap(vOwn, .5) + .001), 1.); }` }));
    this.points.frustumCulled = false; this.points.visible = false;
  }
}
