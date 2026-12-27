import * as THREE from 'three';
import { BACK, HEAD_Y } from './stage';
import type { World } from './world';

/** Six metres of cable from the guitar to the amp, with the note visible inside it. */
export class Cable {
  readonly group = new THREE.Group(); curve!: THREE.CatmullRomCurve3; length = 60; private mesh?: THREE.Mesh; private mat: THREE.MeshStandardMaterial;
  readonly u = { uAt: { value: -1 }, uGlow: { value: 0 } }; readonly spark = new THREE.PointLight('#ff6a3a', 0, 14, 1.6);
  private plugs: THREE.Group[];
  constructor(private w: World) {
    this.mat = new THREE.MeshStandardMaterial({ color: '#0d0c0c', roughness: .42, envMapIntensity: 1.1 });
    this.mat.onBeforeCompile = (s) => { Object.assign(s.uniforms, this.u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vAlong;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAlong = uv.x;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vAlong; uniform float uAt, uGlow;').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float gD = (uAt - vAlong) * 60.; float gK = gD > 0. ? exp(-gD * .62) : exp(gD * 5.); totalEmissiveRadiance += (vec3(7., 2.3, .8) * gK * gK + vec3(3., .35, .08) * gK) * uGlow;`); };
    this.plugs = [w.rig.one('plug'), w.rig.one('plug')]; this.group.add(this.spark, ...this.plugs);
  }
  /** Lay it again after the guitar has been moved. */
  lay() {
    const m = this.w.held.matrix, jack = this.w.guitar.part('jack'), q = new THREE.Quaternion(...jack.q), out = new THREE.Vector3(0, 0, 1).applyQuaternion(q), p = new THREE.Vector3(...jack.p).addScaledVector(out, .05), wp = p.clone().applyMatrix4(m), wo = out.clone().transformDirection(m);
    const inX = -2.72, end = new THREE.Vector3(inX, HEAD_Y + .66, -BACK - .35 + .02), v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), side = wp.x;
    const pts = [wp.clone().addScaledVector(wo, .5), wp.clone().addScaledVector(wo, 1.6), v(side - 1.6, wp.y * .45, .1), v(side - 1.8, .9, .3), v(side - .4, .06, 1.4), v(side + 3.4, .06, 1.2), v(side + 4.6, .06, -2.4), v(side + 1.2, .06, -5.6), v(side - 1.4, .06, -10), v(side + .4, .06, -15), v(inX - .9, .07, -19.4), v(inX - .5, .5, -22.4), v(inX - .3, 4.5, -23.2), v(inX - .15, 11, -23.2), v(inX, 15.2, -22.9), end.clone().add(v(0, .02, 1.3)), end.clone().add(v(0, 0, .62))];
    this.curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal'); this.length = this.curve.getLength(); this.curve.arcLengthDivisions = 600; this.curve.updateArcLengths();
    this.mesh?.geometry.dispose(); if (this.mesh) this.group.remove(this.mesh); this.mesh = new THREE.Mesh(new THREE.TubeGeometry(this.curve, 700, .034, 12), this.mat); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; this.group.add(this.mesh);
    const x = new THREE.Vector3(1, 0, 0); this.plugs[0].position.copy(wp); this.plugs[0].quaternion.setFromUnitVectors(x, wo); this.plugs[1].position.copy(end); this.plugs[1].quaternion.setFromUnitVectors(x, v(0, 0, 1));
  }
  /** @param s 0 at the guitar, 1 at the amp */
  pulse(s: number, glow: number) { this.u.uAt.value = s; this.u.uGlow.value = glow; this.spark.intensity = glow * 26; if (glow > 0) { this.curve.getPointAt(Math.min(1, Math.max(0, s)), this.spark.position); this.spark.position.y += .16; } }
}
