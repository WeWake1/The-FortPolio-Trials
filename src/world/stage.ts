import * as THREE from 'three';
import { NOISE } from '../gfx/glsl';
import type { Rig } from './rig';

/** How far behind the guitar the amps stand, in decimetres. */
export const BACK = 24;
export const HEAD_Y = 15.38;
/** the four speakers in the middle cabinet; the camera visits the first */
export const SPEAKERS = [[-1.76, 13.22], [1.76, 13.22], [-1.76, 9.78], [1.76, 9.78]].map(([x, y]) => new THREE.Vector3(x, y, -BACK - 1.17));
export interface Bulbs { [word: string]: { w: number; h: number; at: [number, number][] } }

const GLOW = { depth: { value: null as THREE.Texture | null }, clip: { value: new THREE.Vector2() }, size: { value: new THREE.Vector2(1, 1) } };
/** Light that hangs in the air fades out softly where it meets something solid. */
export const SOFT = /* glsl */ `uniform sampler2D uDepthT; uniform vec2 uClipT, uSizeT;
  float gap(float own, float soft){ float z = texture2D(uDepthT, gl_FragCoord.xy / uSizeT).r * 2. - 1.; float d = 2. * uClipT.x * uClipT.y / (uClipT.y + uClipT.x - z * (uClipT.y - uClipT.x)); return clamp((d - own) / soft, 0., 1.); }`;
export const softUniforms = () => ({ uDepthT: GLOW.depth, uClipT: GLOW.clip, uSizeT: GLOW.size });
export const bindDepth = (t: THREE.Texture | null, near: number, far: number, w: number, h: number) => { GLOW.depth.value = t; GLOW.clip.value.set(near, far); GLOW.size.value.set(w, h); };

export interface Lamp { at: THREE.Vector3; aim: THREE.Vector3; color: THREE.Color; power: number; spread: number; head: number }

/** Lamps, their beams, the amps, the sign and the floor. */
export class Stage {
  readonly group = new THREE.Group();
  /** beams and halos, drawn after the lens */
  readonly air = new THREE.Group();
  readonly lamps: Lamp[] = [];
  readonly bulbs: { word: number; at: THREE.Vector2; on: number }[] = [];
  readonly floorU = { uMirror: { value: null as THREE.Texture | null }, uMirrorM: { value: new THREE.Matrix4() }, uWet: { value: 1 } };
  readonly beamU = { uTime: { value: 0 }, uHaze: { value: 1 }, ...softUniforms() };
  readonly floor: THREE.Mesh; readonly key = new THREE.SpotLight('#ffe9d6', 0, 0, .3, .85, 0); readonly back = new THREE.SpotLight('#ff1c10', 0, 0, .8, .9, 0); readonly side = new THREE.SpotLight('#cfe0ff', 0, 0, .8, .9, 0); readonly wash = new THREE.PointLight('#ff2a14', 0, 60, 1.2);
  readonly cloth: THREE.Group; readonly cones: THREE.Group[] = [];
  readonly words: THREE.Group[] = []; readonly amps = new THREE.Group(); private bulbMesh!: THREE.InstancedMesh; private haloMesh!: THREE.InstancedMesh; private lampMesh!: THREE.Group; private lensMesh!: THREE.InstancedMesh; private beamMesh!: THREE.InstancedMesh;
  private bulbInfo: Bulbs;

  constructor(readonly rig: Rig, bulbs: Bulbs, shadow = 2048) {
    this.bulbInfo = bulbs;
    const M = (x: number, y: number, z: number) => new THREE.Matrix4().makeTranslation(x, y, z), cabs: THREE.Matrix4[] = [], heads: THREE.Matrix4[] = []; const open = M(0, 7.75, -BACK);
    for (let i = -3; i <= 3; i++) { const x = i * 8.1, z = -BACK - Math.abs(i) * .5; cabs.push(M(x, .2, z), M(x, 7.75, z)); heads.push(M(x, HEAD_Y, z - .35)); }
    this.amps.add(rig.many('cab', cabs.filter((_, i) => i !== 7)), rig.many('cab_cloth', cabs.filter((_, i) => i !== 7), false), rig.many('head', heads), rig.many('head_cloth', heads, false), rig.many('head_logo', heads, false), rig.many('head_jewel', heads, false)); this.group.add(this.amps);
    // the cabinet in the middle has real speakers in it, because the camera goes in
    this.cloth = rig.one('cab_cloth', false); this.cloth.applyMatrix4(open); const box = rig.one('cab'); box.traverse((o) => { const m = o as THREE.Mesh; if (m.material === rig.mats.tolex) m.material = rig.mats.tolexOpen; }); box.applyMatrix4(open); this.group.add(box); const board = rig.one('cab_board'); board.applyMatrix4(open); this.group.add(this.cloth, board);
    const seats = SPEAKERS.map((p) => M(p.x, p.y, p.z)); this.group.add(rig.many('speaker_frame', seats)); for (const p of SPEAKERS) { const c = rig.one('speaker_cone'); c.position.copy(p); this.cones.push(c); this.group.add(c); }
    const bays: THREE.Matrix4[] = []; for (let i = -4; i < 4; i++) bays.push(M(i * 10, 37, -BACK + 2)); this.group.add(rig.many('truss', bays, false));
    this.floor = this.makeFloor(); this.group.add(this.floor);
    for (const l of [this.key, this.back, this.side]) this.group.add(l, l.target);
    this.group.add(this.wash); const k = this.key; k.castShadow = true; k.shadow.mapSize.set(shadow, shadow); k.shadow.camera.near = 6; k.shadow.camera.far = 60; k.shadow.bias = -.0004; k.shadow.normalBias = .012; k.shadow.radius = 5;
    this.makeLamps(); this.makeSign();
  }

  /** Black lacquer, scuffed by boots. What it mirrors is drawn separately. */
  private makeFloor() {
    const m = new THREE.MeshStandardMaterial({ color: '#0a0909', roughness: .5, metalness: 0, envMapIntensity: .05 });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.floorU);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec4 vM; uniform mat4 uMirrorM;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.)).xyz; vM = uMirrorM * vec4(vW, 1.);');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; varying vec4 vM; uniform sampler2D uMirror; uniform float uWet;\n${NOISE}`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          float gPlank = vW.x / 1.2, gFw = fwidth(gPlank), gSeam = smoothstep(.02 + gFw, 0., min(fract(gPlank), 1. - fract(gPlank))) * (1. - smoothstep(.1, .5, gFw));
          float gScuff = fbm(vec3(vW.xz * vec2(1.6, .5), 1.)) * .7 + vn(vec3(vW.xz * vec2(11., 2.2), 4.)) * .3; diffuseColor.rgb *= .5 + gScuff; diffuseColor.rgb *= 1. - .7 * gSeam;`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(.3 + gScuff * .5, 0., 1.);')
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          vec2 gUv = vM.xy / vM.w; float gNV = clamp(dot(normalize(vViewPosition), normalize(vNormal)), 0., 1.); float gF = .035 + .75 * pow(1. - gNV, 4.); vec3 gRefl = vec3(0.);
          float gR = (.004 + .02 * gScuff); gUv += (vec2(vn(vec3(vW.xz * 3., 9.)), vn(vec3(vW.xz * 3., 19.))) - .5) * .006;
          for (int i = 0; i < 7; i++) { float k = (float(i) - 3.) / 3.; gRefl += textureLod(uMirror, gUv + vec2(k * gR * .35, k * gR * 1.7), 1.2 + 2.4 * gScuff).rgb * (1. - .5 * k * k); }
          totalEmissiveRadiance += gRefl / 5.6 * gF * uWet * (1. - .6 * gSeam);`);
    };
    const f = new THREE.Mesh(new THREE.PlaneGeometry(260, 124), m); f.rotation.x = -Math.PI / 2; f.position.z = -36; f.receiveShadow = true; return f;
  }

  private makeLamps() {
    const add = (x: number, y: number, z: number, head: number) => this.lamps.push({ at: new THREE.Vector3(x, y, z), aim: new THREE.Vector3(x * .3, 0, 4), color: new THREE.Color('#ff2a16'), power: 0, spread: .05, head });
    for (let i = 0; i < 10; i++) add((i - 4.5) * 7, 33.4, -BACK + 2, -1);
    for (let i = 0; i < 6; i++) add((i - 2.5) * 8.1, 1.5, -BACK + 5.4, 1);                          // on the floor between the cabs
    const at = this.lamps.map(() => new THREE.Matrix4()); this.lampMesh = this.rig.many('lamp', at, false); this.group.add(this.lampMesh);
    const lens = this.rig.prims('lamp_lens')[0][0]; const m = new THREE.InstancedMesh(lens, new THREE.MeshBasicMaterial({ color: '#ffffff' }), this.lamps.length); m.frustumCulled = false; this.lensMesh = m; this.group.add(m);
    // a beam is a cone that is brightest when you look through its middle
    const cone = new THREE.CylinderGeometry(1, 1, 1, 40, 12, true); cone.translate(0, -.5, 0);
    const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: this.beamU,
      vertexShader: `attribute vec4 beam; varying vec3 vC, vN, vP; varying float vD, vOwn; varying vec4 vB;
        void main(){ float d = -position.y, r0 = .8, r1 = beam.a; float r = mix(r0, r1, d); vec3 p = vec3(position.x * r, position.y, position.z * r); vB = beam; vD = d; vC = instanceColor;
          vec4 w = modelMatrix * instanceMatrix * vec4(p, 1.); vec3 nn = normalize(mat3(instanceMatrix) * vec3(position.x, 0., position.z)); vN = nn; vP = w.xyz; vec4 mv = viewMatrix * w; vOwn = -mv.z; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform float uTime, uHaze; varying vec3 vC, vN, vP; varying float vD, vOwn; varying vec4 vB; ${NOISE} ${SOFT}
        void main(){ vec3 V = normalize(cameraPosition - vP); float f = pow(abs(dot(normalize(vN), V)), 2.4); float smoke = .45 + 1.1 * fbm(vec3(vP * .16 + vec3(uTime * .06, -uTime * .035, uTime * .03)));
          float a = f * smoke * (1. / (1. + vD * vD * 22.) + .04) * smoothstep(1., .5, vD) * uHaze * gap(vOwn, 2.5) * smoothstep(3., 17., vOwn); gl_FragColor = vec4(vC * a * .16, 1.); }` });
    const b = new THREE.InstancedMesh(cone, mat, this.lamps.length); b.frustumCulled = false; b.setColorAt(0, new THREE.Color()); cone.setAttribute('beam', new THREE.InstancedBufferAttribute(new Float32Array(this.lamps.length * 4), 4)); this.beamMesh = b; this.air.add(b);
  }

  private makeSign() {
    const words = Object.keys(this.bulbInfo);
    words.forEach((w, k) => { const g = this.rig.one(`sign_${w}`, false); this.words.push(g); this.group.add(g); for (const [x, y] of this.bulbInfo[w].at) this.bulbs.push({ word: k, at: new THREE.Vector2(x, y), on: 0 }); });
    const n = this.bulbs.length; this.bulbMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(.15, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffffff' }), n); this.bulbMesh.frustumCulled = false; this.group.add(this.bulbMesh);
    this.haloMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: softUniforms(),
      vertexShader: 'varying vec2 vU; varying vec3 vC; varying float vOwn; void main(){ vU = position.xy * 2.; vC = instanceColor; vec4 c = modelViewMatrix * instanceMatrix * vec4(0., 0., 0., 1.); c.xy += position.xy * 5.2; vOwn = -c.z; gl_Position = projectionMatrix * c; }',
      fragmentShader: `varying vec2 vU; varying vec3 vC; varying float vOwn; ${SOFT} void main(){ float r = length(vU); float a = max(0., 1. - r); gl_FragColor = vec4(vC * (a * a * .05 + pow(a, 9.) * .3) * gap(vOwn, 1.), 1.); }` }), n);
    this.haloMesh.frustumCulled = false; this.haloMesh.setColorAt(0, new THREE.Color()); this.air.add(this.haloMesh); this.layoutSign(false);
  }

  /** Side by side on a wide screen, one above the other on a tall one. */
  layoutSign(tall: boolean) {
    const [a, b] = Object.values(this.bulbInfo), y = 25.4, z = -BACK - 1.2, gapX = 3.4, total = a.w + b.w + gapX;
    if (tall) { this.words[0].position.set(0, y + 4.4, z); this.words[1].position.set(0, y - 2.6, z + .3); } else { this.words[0].position.set(-total / 2 + a.w / 2, y + .2, z); this.words[1].position.set(total / 2 - b.w / 2, y - .05, z); }
    const m = new THREE.Matrix4(); this.bulbs.forEach((q, i) => { const p = this.words[q.word].position; m.makeTranslation(p.x + q.at.x, p.y + q.at.y, p.z + .1); this.bulbMesh.setMatrixAt(i, m); this.haloMesh.setMatrixAt(i, m); });
    this.bulbMesh.instanceMatrix.needsUpdate = this.haloMesh.instanceMatrix.needsUpdate = true;
  }

  private q = new THREE.Quaternion(); private m = new THREE.Matrix4(); private v = new THREE.Vector3(); private s = new THREE.Vector3(); private c = new THREE.Color(); private z = new THREE.Vector3(0, 0, -1); private d = new THREE.Vector3(0, -1, 0);
  /** Push lamps and bulbs to the graphics card. */
  update(time: number) {
    this.beamU.uTime.value = time; const beam = this.beamMesh.geometry.attributes.beam as THREE.InstancedBufferAttribute, L = 62;
    this.lamps.forEach((l, i) => {
      this.v.copy(l.aim).sub(l.at).normalize(); this.q.setFromUnitVectors(this.z, this.v); this.m.compose(l.at, this.q, this.s.set(1, 1, 1));
      for (const o of this.lampMesh.children) (o as THREE.InstancedMesh).setMatrixAt(i, this.m); this.lensMesh.setMatrixAt(i, this.m); this.lensMesh.setColorAt(i, this.c.copy(l.color).multiplyScalar(l.power * 5).addScalar(l.power * 2 + .002));
      this.q.setFromUnitVectors(this.d, this.v); this.m.compose(this.v.multiplyScalar(.8).add(l.at), this.q, this.s.set(1, L, 1)); this.beamMesh.setMatrixAt(i, this.m); this.beamMesh.setColorAt(i, this.c.copy(l.color).multiplyScalar(l.power * 6)); beam.setXYZW(i, 0, 0, 0, L * l.spread);
    });
    for (const o of [...this.lampMesh.children as THREE.InstancedMesh[], this.lensMesh, this.beamMesh]) { o.instanceMatrix.needsUpdate = true; if (o.instanceColor) o.instanceColor.needsUpdate = true; } beam.needsUpdate = true;
    this.beamMesh.visible = this.lamps.some((l) => l.power > .001); let any = false;
    this.bulbs.forEach((b, i) => { const k = b.on; any ||= k > .01; this.c.setRGB(.02 + 9 * k, .013 + 5.4 * k, .009 + 2.3 * k); this.bulbMesh.setColorAt(i, this.c); this.haloMesh.setColorAt(i, this.c.setRGB(9 * k, 4.6 * k, 1.7 * k)); });
    this.bulbMesh.instanceColor!.needsUpdate = this.haloMesh.instanceColor!.needsUpdate = true; this.haloMesh.visible = any;
  }
}

/** Draws the room upside down for the floor to show. */
export class Mirror {
  readonly target: THREE.WebGLRenderTarget; private cam = new THREE.PerspectiveCamera(); private bias = new THREE.Matrix4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1);
  constructor(private stage: Stage, private share = .5) { this.target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); stage.floorU.uMirror.value = this.target.texture; }
  resize(w: number, h: number) { this.target.setSize(Math.max(4, w * this.share | 0), Math.max(4, h * this.share | 0)); }
  private view = new THREE.Vector3(); private look = new THREE.Vector3(); private up = new THREE.Vector3(); private plane = new THREE.Plane(); private clip = new THREE.Vector4(); private qv = new THREE.Vector4();
  render(r: THREE.WebGLRenderer, scene: THREE.Scene, cam: THREE.PerspectiveCamera) {
    const c = this.cam; cam.updateMatrixWorld(); this.view.setFromMatrixPosition(cam.matrixWorld); this.look.set(0, 0, -1).transformDirection(cam.matrixWorld).add(this.view); this.up.set(0, 1, 0).transformDirection(cam.matrixWorld);
    c.position.set(this.view.x, -this.view.y, this.view.z); c.up.set(this.up.x, -this.up.y, this.up.z).negate(); c.up.set(-this.up.x, this.up.y, -this.up.z); c.lookAt(this.look.x, -this.look.y, this.look.z);
    c.near = cam.near; c.far = cam.far; c.updateMatrixWorld(); c.projectionMatrix.copy(cam.projectionMatrix);
    this.stage.floorU.uMirrorM.value.copy(this.bias).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    // cut away everything below the floor
    this.plane.set(new THREE.Vector3(0, 1, 0), 0).applyMatrix4(c.matrixWorldInverse); this.clip.set(this.plane.normal.x, this.plane.normal.y, this.plane.normal.z, this.plane.constant); const p = c.projectionMatrix.elements, q = this.qv;
    q.set((Math.sign(this.clip.x) + p[8]) / p[0], (Math.sign(this.clip.y) + p[9]) / p[5], -1, (1 + p[10]) / p[14]); this.clip.multiplyScalar(2 / this.clip.dot(q)); p[2] = this.clip.x; p[6] = this.clip.y; p[10] = this.clip.z + 1; p[14] = this.clip.w;
    c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); this.stage.floor.visible = false; const auto = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; r.setRenderTarget(this.target); r.render(scene, c); r.shadowMap.autoUpdate = auto; this.stage.floor.visible = true;
  }
}
