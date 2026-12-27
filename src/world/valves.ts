import * as THREE from 'three';
import type { Env } from '../gfx/env';
import type { World } from './world';

/** Inside the amp: a row of glowing bottles on a steel tray. 1 unit is a decimetre. */
export class Valves {
  readonly scene = new THREE.Scene(); readonly glows: THREE.PointLight[] = []; readonly hot: THREE.MeshBasicMaterial; readonly blue: THREE.ShaderMaterial;
  /** how hard the note is driving the valves */
  drive = 0;
  static readonly BIG = [-1.5, -.5, .5, 1.5].map((x) => new THREE.Vector3(x, .9, 0));
  constructor(w: World, env: THREE.Texture) {
    const { rig, rigMats } = w, s = this.scene; s.environment = env; s.environmentIntensity = .55; this.hot = rigMats.heater;
    const M = (x: number, y: number, z: number, r = 0) => new THREE.Matrix4().makeRotationY(r).setPosition(x, y, z), big = Valves.BIG.map((p, i) => M(p.x, p.y, p.z, .3 + i * .16)), small = [M(2.5, .74, .35, .4), M(3.0, .74, -.2, 1.2), M(3.5, .74, .35, .1)];
    const bed = rig.one('tray'); bed.scale.set(1.5, 1, 1.35); s.add(bed); const tr = rig.many('trafo', [M(-2.95, .62, -.15), M(-4.2, .62, -.15)]); s.add(tr);
    s.add(rig.many('valve', big), rig.many('valve_heater', big, false), rig.many('small', small), rig.many('small_heater', small, false));
    const fade = (n: string, at: THREE.Matrix4[], lo: number, hi: number) => { const g = rig.many(n, at, false); for (const c of g.children as THREE.InstancedMesh[]) { const m = new THREE.MeshStandardMaterial({ color: '#c9ccd2', metalness: 1, roughness: .13, transparent: true, side: THREE.DoubleSide });
      m.onBeforeCompile = (x) => { x.vertexShader = x.vertexShader.replace('#include <common>', '#include <common>\nvarying float vY;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvY = position.y;'); x.fragmentShader = x.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vY;').replace('#include <color_fragment>', `#include <color_fragment>\nfloat gA = smoothstep(${lo.toFixed(3)}, ${hi.toFixed(3)}, vY); diffuseColor.rgb = mix(vec3(.16, .07, .03), diffuseColor.rgb, gA); diffuseColor.a = smoothstep(0., .5, gA);`); }; c.material = m; } return g; };
    s.add(fade('valve_getter', big, .69, .75), fade('small_getter', small, .37, .4), rig.many('valve_glass', big, false), rig.many('small_glass', small, false));
    // the glass itself lights up blue where stray electrons hit it, but only when the valve works hard
    this.blue = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uK: { value: 0 } },
      vertexShader: 'varying vec3 vN, vV; varying float vY; void main(){ vec4 p = modelViewMatrix * instanceMatrix * vec4(position * vec3(.985, .985, .985), 1.); vN = normalMatrix * normal; vV = p.xyz; vY = position.y; gl_Position = projectionMatrix * p; }',
      fragmentShader: 'uniform float uK; varying vec3 vN, vV; varying float vY; void main(){ float f = 1. - abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(vec3(.1, .22, 1.) * pow(f, 1.6) * uK * smoothstep(.1, .24, vY) * smoothstep(.66, .5, vY), 1.); }' });
    const b = new THREE.InstancedMesh(rig.prims('valve_glass')[0][0], this.blue, 4); big.forEach((m, i) => b.setMatrixAt(i, m)); b.frustumCulled = false; s.add(b);
    // amp walls, close enough to feel boxed in
    const wall = new THREE.Mesh(new THREE.BoxGeometry(13, 5.2, 4.6), new THREE.MeshStandardMaterial({ color: '#17110d', roughness: .8, side: THREE.BackSide, envMapIntensity: .15 })); wall.position.set(-.5, 2.2, .3); s.add(wall);
    for (const p of [new THREE.Vector3(-1, 1.45, .05), new THREE.Vector3(1, 1.45, .05), new THREE.Vector3(3, 1.05, .1)]) { const l = new THREE.PointLight('#ff6a1c', 1, 9, 1.7); l.position.copy(p); s.add(l); this.glows.push(l); }
    const rim = new THREE.SpotLight('#ffe2c4', 5, 0, .9, 1, 0); rim.position.set(5, 5, -4); rim.target.position.set(0, 1.2, 0); s.add(rim, rim.target);
  }
  update(time: number) {
    const f = .94 + .06 * Math.sin(time * 11.3) * Math.sin(time * 7.1), k = (1 + this.drive * 1.5) * f; this.glows.forEach((l, i) => { l.intensity = (i < 2 ? 5.5 : 2) * k; }); this.hot.color.setRGB(5.5 * k, 1.35 * k * (1 + this.drive * .4), .2 * k * (1 + this.drive)); this.blue.uniforms.uK.value = this.drive * .75;
  }
}

/** Inside the bottle. 1 unit is a millimetre. Electrons leave the hot cathode in the middle, slip between the grid wires, and hit the anode. */
export class Vacuum {
  readonly scene = new THREE.Scene(); readonly u = { uFlow: { value: 0 }, uTime: { value: 0 }, uProj: { value: 1 }, uH: { value: 720 }, uFocus: { value: 4 }, uBlur: { value: .02 }, uGate: { value: 1 } }; readonly heat = new THREE.PointLight('#ff6a20', 60, 40, 1.8); private grid!: THREE.MeshStandardMaterial;
  constructor(env: THREE.Texture, n: number) {
    const s = this.scene; s.environment = env; s.environmentIntensity = .5;
    const cath = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 60, 64, 1, true), this.cathode()); s.add(cath);
    const wire = (r: number, pitch: number, thick: number, turns: number, mat: THREE.Material) => { class Helix extends THREE.Curve<THREE.Vector3> { constructor() { super(); } override getPoint(t: number, o = new THREE.Vector3()) { const a = t * turns * Math.PI * 2; return o.set(Math.cos(a) * r, (t - .5) * turns * pitch, Math.sin(a) * r * .92); } } return new THREE.Mesh(new THREE.TubeGeometry(new Helix(), turns * 48, thick, 8), mat); };
    this.grid = new THREE.MeshStandardMaterial({ color: '#d9c08a', metalness: 1, roughness: .22, envMapIntensity: 1.2, emissive: '#ff5a18', emissiveIntensity: 0 }); const g2 = new THREE.MeshStandardMaterial({ color: '#a7a9ad', metalness: 1, roughness: .3 });
    s.add(wire(2.75, .92, .055, 44, this.grid), wire(4.5, 1.5, .08, 28, g2)); for (const [r, m] of [[2.75, this.grid], [4.5, g2]] as const) for (const q of [-1, 1]) { const rod = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, 60, 20), m); rod.position.set(q * (r + .26), 0, 0); s.add(rod); }
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(9.4, 9.4, 60, 96, 60, true), this.anode()); s.add(shell, this.heat);
    // electrons
    const a = new Float32Array(n * 3), b = new Float32Array(n * 2); for (let i = 0; i < n; i++) { a[i * 3] = Math.random() * 6.2832; a[i * 3 + 1] = (Math.random() - .5) * 34; a[i * 3 + 2] = Math.random(); b[i * 2] = Math.random(); b[i * 2 + 1] = Math.random(); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('seed', new THREE.BufferAttribute(b, 2));
    const p = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.u,
      vertexShader: `attribute vec2 seed; uniform float uFlow, uTime, uProj, uH, uFocus, uBlur, uGate; varying float vA; varying vec3 vC;
        void main(){ float life = fract(position.z + uFlow * (.6 + .5 * seed.x)); float gate = .5 + .5 * sin((position.z + uFlow * (.6 + .5 * seed.x) - life) * 0. + life * 9. - uFlow * 25.);
          // most of them crowd round the cathode; the grid decides how many get away
          float leave = step(seed.y, .12 + .88 * uGate), r = 1.55 + (leave > 0. ? pow(life, 1.45) * 7.8 : .95 * sin(life * 3.14159)); float t = position.x + .25 * sin(life * 6. + seed.x * 40.) * (1. - life);
          // paths bend round the grid wires
          float y = position.y + sin(uTime * .5 + seed.x * 30.) * .1; float w = (y / .92 - t / 6.2832), f = fract(w) - .5; y += exp(-pow((r - 2.75) / .5, 2.)) * sign(f) * (.5 - abs(f)) * .55;
          vec4 mv = viewMatrix * vec4(cos(t) * r, y, sin(t) * r * .95, 1.); float z = -mv.z; gl_Position = projectionMatrix * mv; float c = min(abs(uBlur * uH * (1. - uFocus / max(z, .01))), uH * .05), own = .032 * uProj * uH / max(z, .01), R = max(c, own) + .8;
          vA = (own * own) / (R * R) * (.35 + 1.1 * gate * uGate) * smoothstep(0., .05, life) * smoothstep(1., .9, life) * smoothstep(.2, 1.2, z); vC = mix(vec3(1., .36, .08), vec3(.45, .75, 1.35), smoothstep(.1, .7, life)); gl_PointSize = R * 2.; if (vA < .0006) gl_Position.w = -1.; }`,
      fragmentShader: 'varying float vA; varying vec3 vC; void main(){ float r = length(gl_PointCoord * 2. - 1.); gl_FragColor = vec4(vC * smoothstep(1., .55, r) * vA * 2.6, 1.); }' })); p.frustumCulled = false; s.add(p);
  }
  private cathode() { return new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: 'varying vec3 vP, vN, vV; void main(){ vP = position; vec4 p = modelViewMatrix * vec4(position, 1.); vN = normalMatrix * normal; vV = p.xyz; gl_Position = projectionMatrix * p; }',
    fragmentShader: `uniform float uTime, uGate; varying vec3 vP, vN, vV; float h(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); } float n(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y), mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
      void main(){ float g = n(vP * 7.) * .6 + n(vP * 19.) * .4; float e = abs(dot(normalize(vN), normalize(vV))); vec3 c = mix(vec3(.75, .07, .004), vec3(2.6, .72, .1), g * (.35 + .65 * e)); gl_FragColor = vec4(c * (.8 + .45 * uGate), 1.); }` }); }
  private anode() { const m = new THREE.MeshStandardMaterial({ color: '#4b4c50', metalness: .6, roughness: .55, side: THREE.BackSide, envMapIntensity: .6 }); m.onBeforeCompile = (s) => { Object.assign(s.uniforms, this.u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vP; uniform float uFlow, uGate;').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      float gA = atan(vP.z, vP.x) * 9., gR = smoothstep(.42, .5, abs(fract(vP.y / 5.) - .5)); vec2 gQ = vec2(gA, vP.y) * 1.3; float gS = 0.; for (int i = 0; i < 3; i++) { vec2 c = floor(gQ + float(i) * 17.3), f = fract(gQ + float(i) * 17.3) - .5; float r = fract(sin(dot(c, vec2(12.9, 78.2)) + float(i)) * 43758.5); float life = fract(uFlow * 2.2 + r * 7.); gS += exp(-dot(f, f) * 90. * (.4 + life * 3.)) * (1. - life) * step(.35, r); }
      totalEmissiveRadiance += (vec3(.35, .6, 1.3) * gS * (.25 + 1.6 * uGate) + vec3(.5, .07, .01) * uGate * .35) ; diffuseColor.rgb *= 1. - .4 * gR;`); }; return m; }
  update(time: number, flow: number, gate: number, height: number, fov: number, focus: number, blur: number) { const u = this.u; u.uTime.value = time; u.uFlow.value = flow; u.uGate.value = gate; u.uH.value = height; u.uProj.value = .5 / Math.tan(fov * Math.PI / 360); u.uFocus.value = focus; u.uBlur.value = blur; this.grid.emissiveIntensity = .15 + gate * .5; this.heat.intensity = 34 + gate * 40; }
}
export type { Env };
