import * as THREE from 'three';
import type { Guitar } from './guitar';

/** Iron filings caught in the field between the two rows of the bridge pickup. */
export class Field {
  readonly mesh: THREE.InstancedMesh;
  readonly u = { uKink: { value: 9 }, uPull: { value: 0 }, uTime: { value: 0 }, uMag: { value: new THREE.Vector4(0, 0, 0, 0) }, uGrow: { value: 0 }, uPole: { value: [] as THREE.Vector4[] }, uPulse: { value: 0 } };

  constructor(guitar: Guitar, lines: number) {
    const poles: THREE.Vector4[] = []; for (const row of ['a', 'b']) for (let i = 0; i < 6; i++) { const p = guitar.part(`pole_bridge${row}_${i}`).p; poles.push(new THREE.Vector4(p[0], p[1], p[2] - .012, row === 'a' ? 1 : -1)); }
    this.u.uPole.value = poles;
    const field = (p: THREE.Vector3, out: THREE.Vector3) => { out.set(0, 0, 0); for (const q of poles) { const x = p.x - q.x, y = p.y - q.y, z = p.z - q.z, k = q.w / Math.pow(x * x + y * y + z * z + 1e-5, 1.5); out.x += x * k; out.y += y * k; out.z += z * k; } return out.normalize(); };
    let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const at: number[] = [], info: number[] = [], p = new THREE.Vector3(), b = new THREE.Vector3(), STEP = .0085;
    for (let l = 0; l < lines; l++) {
      const q = poles[Math.floor(rnd() * 12)], a = rnd() * 6.283, up = Math.pow(rnd(), .7), r = Math.sqrt(1 - up * up); p.set(q.x + Math.cos(a) * r * .024, q.y + Math.sin(a) * r * .024, q.z + .014 + up * .012); const line: number[] = []; let d = 0;
      const max = 5 + Math.floor(rnd() ** 1.6 * 34), own = rnd();
      for (let i = 0; i < max; i++) { field(p, b); if (q.w < 0) b.negate(); if (rnd() > .2) line.push(p.x + (rnd() - .5) * .0016, p.y + (rnd() - .5) * .0016, p.z + (rnd() - .5) * .0016, d); p.addScaledVector(b, STEP); d += STEP; if (p.z < .064 || p.length() > 1.6) break; }
      for (let i = 0; i < line.length; i += 4) { at.push(line[i], line[i + 1], line[i + 2]); info.push(line[i + 3], own, rnd()); }
    }
    const n = at.length / 3, g = new THREE.CylinderGeometry(.00062, .00022, .0092, 5, 1); g.setAttribute('at', new THREE.InstancedBufferAttribute(new Float32Array(at), 3)); g.setAttribute('info', new THREE.InstancedBufferAttribute(new Float32Array(info), 3));
    const m = new THREE.MeshStandardMaterial({ color: '#8f9298', metalness: 1, roughness: .32, envMapIntensity: 1.5 });
    m.onBeforeCompile = (s) => { Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
        attribute vec3 at, info; uniform float uKink, uPull, uTime, uGrow, uPulse; uniform vec4 uMag, uPole[12]; varying float vHot; mat3 gM;
        vec3 pull(vec3 p){ vec3 b = vec3(0.); for (int i = 0; i < 12; i++) { vec3 d = p - uPole[i].xyz; float r = dot(d, d) + 1e-5; b += d * uPole[i].w / (r * sqrt(r)); } return b; }`)
        .replace('#include <beginnormal_vertex>', `vec3 gB = pull(at); float gE = exp(-pow((at.x - uKink) / .09, 2.)); gB += length(gB) * vec3(.9 * gE * uPull, -1.6 * gE * uPull, .8 * gE * uPull) * smoothstep(.04, .12, at.z);
          if (uMag.w > 0.) { vec3 d = uMag.xyz - at; float r = dot(d, d) + .0006; gB += d * uMag.w / (r * sqrt(r)); }
          vec3 gY = normalize(gB + length(gB) * .05 * vec3(sin(uTime * 3. + info.y * 60.), cos(uTime * 2.6 + info.z * 60.), 0.)); vec3 gX = normalize(cross(gY, abs(gY.z) < .9 ? vec3(0., 0., 1.) : vec3(1., 0., 0.))); gM = mat3(gX, gY, cross(gX, gY));
          vec3 objectNormal = gM * normal; float gShow = smoothstep(info.x * 3.2, info.x * 3.2 + .3, uGrow * 2.2 - info.y * .4); vHot = exp(-pow((info.x - (1. - uPulse) * .42) / .035, 2.)) * step(.001, uPulse) * step(uPulse, .999);`)
        .replace('#include <begin_vertex>', 'vec3 transformed = at + gM * (position * vec3(1., .75 + .7 * info.z, 1.)) * gShow;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vHot;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(4.2, 1.5, .5) * vHot;'); };
    this.mesh = new THREE.InstancedMesh(g, m, n); this.mesh.frustumCulled = false; const id = new THREE.Matrix4(); for (let i = 0; i < n; i++) this.mesh.setMatrixAt(i, id);
  }
}
