import * as THREE from 'three';

export const SAMPLES = 72;
const SIDES = 6;

/** Six wires that can be bent into any path and still ring when plucked. */
export class Strings {
  readonly mesh: THREE.Mesh;
  /** current centre lines, 6 x SAMPLES x 3 */
  readonly path = new Float32Array(6 * SAMPLES * 3);
  /** ring amplitude in dm, decays by itself */
  readonly amp = new Float32Array(6);
  readonly phase = new Float32Array(6);
  /** the sounding part of each wire, 0..1 along it */
  readonly lo = new Float32Array(6); readonly hi = new Float32Array(6).fill(1);
  private pos: Float32Array; private nor: Float32Array; private geo = new THREE.BufferGeometry();
  private cos = new Float32Array(SIDES); private sin = new Float32Array(SIDES);
  readonly eye = new THREE.Vector3();
  pixel = .0015;

  constructor(readonly gauge: number[], mat: THREE.Material) {
    const n = 6 * SAMPLES * SIDES;
    this.pos = new Float32Array(n * 3); this.nor = new Float32Array(n * 3);
    const idx: number[] = [];
    for (let s = 0; s < 6; s++) for (let i = 0; i < SAMPLES - 1; i++) for (let k = 0; k < SIDES; k++) {
      const a = (s * SAMPLES + i) * SIDES + k, b = (s * SAMPLES + i) * SIDES + (k + 1) % SIDES;
      idx.push(a, b, b + SIDES, a, b + SIDES, a + SIDES);
    }
    for (let k = 0; k < SIDES; k++) { this.cos[k] = Math.cos(k / SIDES * Math.PI * 2); this.sin[k] = Math.sin(k / SIDES * Math.PI * 2); }
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('normal', new THREE.BufferAttribute(this.nor, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('rest', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    this.geo.setIndex(idx);
    this.mesh = new THREE.Mesh(this.geo, mat);
    this.mesh.frustumCulled = false; this.mesh.castShadow = true;
  }

  get ringing() { return this.amp.some((a) => a > 0); }

  update(dt: number, time: number) {
    const { path, pos, nor, eye } = this;
    for (let s = 0; s < 6; s++) {
      this.amp[s] *= Math.exp(-dt * (1.5 + s * .16));
      if (this.amp[s] < 2e-4) this.amp[s] = 0;
      const a = this.amp[s], w = 46 + s * 9, lo = this.lo[s], hi = this.hi[s];
      let tx = 0, ty = 0, tz = 0, nx = 0, ny = 0, nz = 1;
      for (let i = 0; i < SAMPLES; i++) {
        const o = (s * SAMPLES + i) * 3, p = (s * SAMPLES + Math.max(0, i - 1)) * 3, n = (s * SAMPLES + Math.min(SAMPLES - 1, i + 1)) * 3;
        tx = path[n] - path[p]; ty = path[n + 1] - path[p + 1]; tz = path[n + 2] - path[p + 2];
        const l = Math.hypot(tx, ty, tz) || 1; tx /= l; ty /= l; tz /= l;
        // carry the frame along so the tube never twists
        let d = nx * tx + ny * ty + nz * tz; nx -= tx * d; ny -= ty * d; nz -= tz * d;
        let m = Math.hypot(nx, ny, nz);
        if (m < .05) {
          // start again from whichever axis the wire is least aligned with
          nx = ny = nz = 0;
          if (Math.abs(tx) < .7) nx = 1; else ny = 1;
          d = nx * tx + ny * ty; nx -= tx * d; ny -= ty * d; nz -= tz * d; m = Math.hypot(nx, ny, nz);
        }
        nx /= m; ny /= m; nz /= m;
        const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx;
        const u = (i / (SAMPLES - 1) - lo) / (hi - lo);
        const e = a && u > 0 && u < 1
          ? a * (Math.sin(Math.PI * u) * Math.cos(time * w + this.phase[s]) + .32 * Math.sin(2 * Math.PI * u) * Math.cos(time * w * 1.93) + .16 * Math.sin(3 * Math.PI * u) * Math.cos(time * w * 2.9)) : 0;
        let x = path[o], y = path[o + 1], z = path[o + 2];
        if (e) {
          // swing across the line of sight, so that it can be seen from anywhere
          const vx = x - eye.x, vy = y - eye.y, vz = z - eye.z, sx = vy * tz - vz * ty, sy = vz * tx - vx * tz, sz = vx * ty - vy * tx, k = e / (Math.hypot(sx, sy, sz) || 1);
          x += sx * k; y += sy * k; z += sz * k;
        }
        // never thinner than a pixel, or the wires shimmer
        const r = Math.max(this.gauge[s] * .006, Math.hypot(x - eye.x, y - eye.y, z - eye.z) * this.pixel * .62);
        for (let k = 0; k < SIDES; k++) {
          const c = this.cos[k], q = this.sin[k], j = ((s * SAMPLES + i) * SIDES + k) * 3;
          const ax = nx * c + bx * q, ay = ny * c + by * q, az = nz * c + bz * q;
          nor[j] = ax; nor[j + 1] = ay; nor[j + 2] = az;
          pos[j] = x + ax * r; pos[j + 1] = y + ay * r; pos[j + 2] = z + az * r;
        }
      }
    }
    this.geo.attributes.position.needsUpdate = true; this.geo.attributes.normal.needsUpdate = true;
  }
}
