import * as THREE from 'three';

/** One lamp or lit panel that metal and lacquer can mirror: size, place, colour, and whether it fades across. */
export type Box = { w: number; h: number; at: [number, number, number]; c: string; k: number; ramp?: number };

/** Turns a handful of glowing panels in the dark into something for every surface to reflect. */
export class Env {
  private pmrem: THREE.PMREMGenerator; private made = new Map<string, THREE.Texture>();
  constructor(r: THREE.WebGLRenderer) { this.pmrem = new THREE.PMREMGenerator(r); }
  get(name: string, make: () => { sky: string; k?: number; boxes: Box[] }) {
    let t = this.made.get(name); if (t) return t;
    const { sky, k = 1, boxes } = make(), scene = new THREE.Scene(), trash: { dispose(): void }[] = [];
    const ball = new THREE.SphereGeometry(40, 32, 16), dark = new THREE.MeshBasicMaterial({ color: new THREE.Color(sky).multiplyScalar(k), side: THREE.BackSide }); scene.add(new THREE.Mesh(ball, dark)); trash.push(ball, dark);
    for (const b of boxes) {
      const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(b.c).multiplyScalar(b.k) } },
        vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader: `uniform vec3 c; varying vec2 vU; void main(){ vec2 e = smoothstep(0., .16, vU) * smoothstep(0., .16, 1. - vU); gl_FragColor = vec4(c * e.x * e.y ${b.ramp ? '* pow(vU.x, 1.8)' : ''}, 1.); }` });
      const g = new THREE.PlaneGeometry(b.w, b.h), o = new THREE.Mesh(g, m); o.position.set(...b.at); o.lookAt(0, 0, 0); scene.add(o); trash.push(g, m);
    }
    t = this.pmrem.fromScene(scene, .01, .1, 100).texture; for (const x of trash) x.dispose(); this.made.set(name, t); return t;
  }
}
