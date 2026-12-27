import * as THREE from 'three';
import { NOISE } from '../gfx/glsl';
import { SOFT, softUniforms } from './stage';

/** Specks in the air. Each is drawn as the disc a real lens would make of it, so near and far ones swell into bokeh. */
export class Dust {
  readonly points: THREE.Points;
  readonly u = {
    uTime: { value: 0 }, uBox: { value: 2 }, uMid: { value: new THREE.Vector3() }, uFocus: { value: 1 }, uBlur: { value: 0 }, uH: { value: 720 }, uSize: { value: .004 }, uK: { value: 1 }, uTint: { value: new THREE.Color('#ffd9c0') },
    /** a front of squeezed air pushing the specks: centre and radius, then width and push */
    uWave: { value: new THREE.Vector4() }, uWaveK: { value: new THREE.Vector2(1, 0) }, uDrift: { value: 1 }, uProj: { value: 1 }, ...softUniforms(),
  };
  constructor(n: number) {
    const p = new Float32Array(n * 3), s = new Float32Array(n * 2); for (let i = 0; i < n; i++) { p[i * 3] = Math.random(); p[i * 3 + 1] = Math.random(); p[i * 3 + 2] = Math.random(); s[i * 2] = Math.random(); s[i * 2 + 1] = Math.random(); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('seed', new THREE.BufferAttribute(s, 2));
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.u,
      vertexShader: `attribute vec2 seed; uniform float uTime, uBox, uFocus, uBlur, uH, uSize, uDrift, uProj; uniform vec3 uMid; uniform vec4 uWave; uniform vec2 uWaveK; varying float vA, vOwn, vR, vHot; ${NOISE}
        void main(){ vec3 w = position * uBox; w += (vec3(sin(uTime * .21 + seed.x * 40.), sin(uTime * .17 + seed.y * 40.) - uTime * .05, cos(uTime * .19 + seed.x * 23.)) * .05) * uBox * uDrift;
          w = uMid + mod(w - uMid + .5 * uBox, uBox) - .5 * uBox; vHot = 0.;
          if (uWaveK.y != 0.) { vec3 d = w - uWave.xyz; float r = length(d), e = (r - uWave.w) / uWaveK.x; w += d / max(r, .001) * exp(-e * e) * uWaveK.y; vHot = exp(-(e - .3) * (e - .3) * 2.); }
          vec4 mv = viewMatrix * vec4(w, 1.); float z = -mv.z; vOwn = z; gl_Position = projectionMatrix * mv;
          float c = min(abs(uBlur * uH * (1. - uFocus / max(z, .0001))), uH * .06), own = uSize * (.4 + seed.y * seed.y * 2.4) * uProj * uH / max(z, .0001), r = max(c, own) + .7; vR = r;
          vec3 e = abs(w - uMid) / (.5 * uBox); float edge = 1. - smoothstep(.75, 1., max(e.x, max(e.y, e.z)));
          float tw = .55 + .45 * sin(uTime * (.6 + seed.x * 1.7) + seed.y * 60.); vA = edge * tw * tw * (own * own) / (r * r) * smoothstep(uBox * .02, uBox * .2, z) * (1. + vHot * 3.); if (vA < .0004) gl_Position.w = -1.; gl_PointSize = r * 2.; }`,
      fragmentShader: `uniform float uK; uniform vec3 uTint; varying float vA, vOwn, vR, vHot; ${SOFT}
        void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = length(p * vec2(1.06, .96)); float disc = smoothstep(1., .82 - 1.6 / vR, r) * (.7 + .4 * r * r); float z = texture2D(uDepthT, gl_FragCoord.xy / uSizeT).r * 2. - 1.; float d = 2. * uClipT.x * uClipT.y / (uClipT.y + uClipT.x - z * (uClipT.y - uClipT.x)); if (d < vOwn) discard;
          gl_FragColor = vec4(uTint * disc * vA * uK, 1.); }` }));
    this.points.frustumCulled = false;
  }
}

/** Flakes knocked off the string at the moment it is let go. They hang where time caught them. */
export class Burst {
  readonly mesh: THREE.InstancedMesh; readonly u = { uGo: { value: 0 }, uK: { value: 1 } };
  constructor(n: number, at: THREE.Vector3, color = '#c9b7a0') {
    const g = new THREE.TetrahedronGeometry(1, 0), a = new Float32Array(n * 4), v = new Float32Array(n * 4); this.mesh = new THREE.InstancedMesh(g, undefined, n);
    const m = new THREE.Matrix4(); for (let i = 0; i < n; i++) {
      const t = Math.random() * 6.283, out = .25 + Math.random() ** 2 * 1.7, x = (Math.random() - .5) * .5; m.makeTranslation(at.x + x * .5, at.y, at.z); this.mesh.setMatrixAt(i, m);
      a.set([Math.random() * 6.3, Math.random() * 6.3, .35 + Math.random() ** 3 * 2.2, Math.random()], i * 4); v.set([x + (Math.random() - .5) * .5, Math.cos(t) * out - .5, Math.sin(t) * out * .8 + .35, 0], i * 4);
    }
    g.setAttribute('turnA', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('vel', new THREE.InstancedBufferAttribute(v, 4));
    const mat = new THREE.MeshStandardMaterial({ color, metalness: .75, roughness: .34, envMapIntensity: 1.6, flatShading: true });
    mat.onBeforeCompile = (s) => { Object.assign(s.uniforms, this.u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 turnA, vel; uniform float uGo, uK; mat3 rot(float a, float b){ float c = cos(a), s = sin(a), d = cos(b), e = sin(b); return mat3(c, s, 0., -s, c, 0., 0., 0., 1.) * mat3(1., 0., 0., 0., d, e, 0., -e, d); }')
      .replace('#include <begin_vertex>', `float gT = 1. - exp(-uGo * 2.2); mat3 gM = rot(turnA.x + gT * 5. * (turnA.w - .5), turnA.y + gT * 7. * (turnA.w - .4)); vec3 transformed = gM * position * vec3(1., .6, .28) * .0021 * turnA.z * smoothstep(0., .02, uGo) * uK + vel.xyz * gT * .34;`); };
    this.mesh.material = mat; this.mesh.frustumCulled = false;
  }
}
