import * as THREE from 'three';
import { NOISE } from '../gfx/glsl';
import type { PartsFile } from './guitar';

const SIDES = 14;
/** wire wound round the three thick strings, in millimetres */
const WRAP = [.3, .22, .15, 0, 0, 0];
export const OPEN = [82.41, 110, 146.83, 196, 246.94, 329.63];

const MOVE = /* glsl */ `
  attribute vec4 wire; attribute float turn;                    // x along, radius, string, wrap radius; angle round it
  uniform vec3 uA[6], uB[6]; uniform float uAmp[6], uPhase[6], uFret[6], uPush[6];
  uniform float uT, uPull, uPick, uSpeed, uPixel; uniform int uFilm; uniform vec3 uEyeL, uWay; uniform float uShake;
  varying vec4 vWire; varying float vTurn; varying vec3 vAxis, vOut;
  const float LEN = 6.48;
  // a string let go at uPick: the corner splits in two and each half runs for its own end
  float tent(float x){ x = mod(x + LEN, 2. * LEN) - LEN; float s = sign(x); x = abs(x); return s * (x < uPick ? x / uPick : (LEN - x) / (LEN - uPick)); }
  float kink(float x){ float c = uSpeed * uT, a = 0.; for (int i = -2; i <= 2; i++) { float d = float(i) * .011; a += tent(x - c + d) + tent(x + c + d); } return a * .1 * uPull; }
  vec3 wireAt(float x, int i){
    vec3 p = mix(uA[i], uB[i], x / LEN);
    if (uFilm > 0) { if (i == 0) p += uWay * kink(x); }
    float f = uFret[i], n = LEN - x;                             // the sounding part runs from the bridge to the pressed fret
    if (f > 0.) { float k = min(n / f, 1.); p.z -= .012 * k * smoothstep(LEN, 0., x) * step(x, LEN - f + .001); p.y += uPush[i] * (n < f ? n / f : (LEN - n) / (LEN - f)); }
    float w = clamp(x / (LEN - f), 0., 1.);
    if (uAmp[i] > 0. && x < LEN - f) p += vec3(0., .9, .43) * uAmp[i] * (sin(3.14159 * w) * cos(uPhase[i]) + .3 * sin(6.28318 * w) * cos(uPhase[i] * 1.97) + .14 * sin(9.42478 * w) * cos(uPhase[i] * 2.93));
    if (uShake > 0.) p += vec3(0., .8, .6) * uShake * sin(3.14159 * w) * cos(uPhase[i] + 5. * w);
    return p;
  }`;

/** The part of the strings that sounds. All of their movement happens on the graphics card. */
export class Strings {
  readonly group = new THREE.Group();
  readonly u = {
    uA: { value: [] as THREE.Vector3[] }, uB: { value: [] as THREE.Vector3[] },
    uAmp: { value: new Array(6).fill(0) }, uPhase: { value: new Array(6).fill(0) }, uFret: { value: new Array(6).fill(0) }, uPush: { value: new Array(6).fill(0) },
    uT: { value: 0 }, uPull: { value: 0 }, /** which way it was pulled */ uWay: { value: new THREE.Vector3(0, -.3, .95) }, uPick: { value: 1.3 }, uSpeed: { value: 2 * 6.48 * OPEN[0] }, uPixel: { value: .001 }, uFilm: { value: 0 }, uEyeL: { value: new THREE.Vector3() }, uShake: { value: 0 }, uHeat: { value: 0 },
  };
  readonly mesh: THREE.Mesh; readonly ghost: THREE.Mesh;

  constructor(file: PartsFile, steel: THREE.Material) {
    const wire: number[] = [], turn: number[] = [], idx: number[] = [];
    file.strings.forEach((s, i) => {
      const at = (x: number) => s.rest.reduce((a, b) => Math.abs(b[0] - x) < Math.abs(a[0] - x) ? b : a);
      this.u.uA.value.push(new THREE.Vector3(...at(0))); this.u.uB.value.push(new THREE.Vector3(...at(6.48)));
      const r = s.gauge_mm * .005, w = WRAP[i] * .005, xs: number[] = [];
      // real ridges where the camera goes, painted ones along the neck
      if (i < 2) { const step = WRAP[i] * .01 / 6; for (let x = 0; x < 2.3; x += step) xs.push(x); }
      for (let x = xs.length ? 2.3 : 0; x < 6.48; x += .035) xs.push(x); xs.push(6.48);
      for (const x of xs) for (let k = 0; k < SIDES; k++) { wire.push(x, r, i, w); turn.push(k / SIDES * Math.PI * 2); }
      const base = (wire.length / 4) - xs.length * SIDES;
      for (let j = 0; j < xs.length - 1; j++) for (let k = 0; k < SIDES; k++) { const a = base + j * SIDES + k, b = base + j * SIDES + (k + 1) % SIDES; idx.push(a, b, b + SIDES, a, b + SIDES, a + SIDES); }
      this.group.add(this.tail(s.rest, r, steel));
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(wire.length / 4 * 3), 3)); g.setAttribute('wire', new THREE.Float32BufferAttribute(wire, 4)); g.setAttribute('turn', new THREE.Float32BufferAttribute(turn, 1)); g.setIndex(idx);
    const mat = new THREE.MeshStandardMaterial({ color: '#c3c0bb', metalness: 1, roughness: .2, envMapIntensity: 1.4 });
    const bend = (s: THREE.WebGLProgramParametersWithUniforms, lit: boolean) => {
      Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${MOVE}`);
      const place = `int gI = int(wire.z + .5); vec3 gP = wireAt(wire.x, gI), gN = wireAt(wire.x + .004, gI); vec3 gT = normalize(gN - gP);
        vec3 gU = normalize(cross(vec3(0., 0., 1.), gT)), gV = cross(gT, gU); vec3 gR = gU * cos(turn) + gV * sin(turn);
        float gF = fract(wire.w > 0. ? wire.x / (wire.w * 2.) - turn / 6.28318 : 0.) * 2. - 1.; float gH = wire.w > 0. && wire.x < 2.31 ? sqrt(max(0., 1. - gF * gF)) : 1.;
        // never thinner than a pixel, or the wires shimmer
        float gRad = max(wire.y - wire.w * (1. - gH), length(gP - uEyeL) * uPixel * .62);`;
      if (lit) s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', `${place} vec3 objectNormal = gR; vWire = wire; vTurn = turn; vAxis = normalMatrix * gT; vOut = normalMatrix * gR;`).replace('#include <begin_vertex>', 'vec3 transformed = gP + gR * gRad;');
      else s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `${place} vec3 transformed = gP + gR * gRad;`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vWire; varying float vTurn; varying vec3 vAxis, vOut; uniform float uHeat;\n${NOISE}`);
      if (lit) s.fragmentShader = s.fragmentShader
        .replace('#include <color_fragment>', `#include <color_fragment>
          float gC = 0., gFine = 0.; if (vWire.w > 0.) { float a = vWire.x / (vWire.w * 2.); gFine = 1. - smoothstep(.18, .55, fwidth(a)); gC = fract(a - vTurn / 6.28318) * 2. - 1.;
            diffuseColor.rgb *= mix(.8, mix(.12, 1., smoothstep(0., .75, 1. - gC * gC)), gFine);
            float rust = smoothstep(.55, .8, vn(vec3(vWire.x * 30., cos(vTurn) * 2., sin(vTurn) * 2.))); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.75, .56, .42), rust * .5); }`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif (vWire.w > 0.) roughnessFactor = mix(.42, .16 + .22 * vn(vec3(vWire.x * 90., vTurn * 3., 1.)), gFine);')
        .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif (vWire.w > 0.) normal = normalize(normalize(vOut) * sqrt(max(.02, 1. - gC * gC * gFine)) + normalize(vAxis) * gC * gFine);');
    };
    mat.onBeforeCompile = (s) => bend(s, true); mat.customProgramCacheKey = () => 'wire';
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.castShadow = true;
    const shade = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); shade.onBeforeCompile = (s) => bend(s, false); shade.customProgramCacheKey = () => 'wire-shade'; this.mesh.customDepthMaterial = shade;
    this.ghost = this.blur(); this.group.add(this.mesh, this.ghost); this.group.matrixAutoUpdate = false;
  }

  /** over the saddle, past the nut and round the tuning post */
  private tail(rest: [number, number, number][], r: number, mat: THREE.Material) {
    const out = new THREE.Group(), pts = rest.map((p) => new THREE.Vector3(...p));
    for (const part of [pts.filter((p) => p.x <= .001), pts.filter((p) => p.x >= 6.479)]) {
      const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(part, false, 'centripetal'), part.length * 6, r, 8); g.setAttribute('rest', g.attributes.position.clone());
      const m = new THREE.Mesh(g, mat); m.frustumCulled = false; out.add(m);
    }
    return out;
  }

  /** What the eye sees of a string moving too fast to follow: a glassy lens, brightest at its edges where the wire turns back. */
  private blur() {
    const at: number[] = [], idx: number[] = [], N = 48;
    for (let i = 0; i < 6; i++) for (let j = 0; j <= N; j++) { for (const e of [-1, 1]) at.push(j / N, e, i); if (j < N) { const a = (i * (N + 1) + j) * 2; idx.push(a, a + 1, a + 3, a, a + 3, a + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setIndex(idx);
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: this.u,
      vertexShader: `uniform vec3 uA[6], uB[6]; uniform float uAmp[6], uFret[6], uPush[6]; varying vec2 vS; varying float vA;
        void main(){ int i = int(position.z + .5); float L = 6.48 - uFret[i], x = position.x * L; vec3 p = mix(uA[i], uB[i], x / 6.48); p.y += uPush[i] * position.x;
          float a = uAmp[i] * (sin(3.14159 * position.x) + .22 * abs(sin(6.28318 * position.x))); p += vec3(0., .9, .43) * position.y * a; vS = position.xy; vA = a; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,
      fragmentShader: `uniform float uHeat; varying vec2 vS; varying float vA; void main(){ float e = 1. / sqrt(max(.03, 1.03 - vS.y * vS.y)); gl_FragColor = vec4(mix(vec3(.5, .47, .44), vec3(1.6, .5, .18), uHeat) * e * .16 * smoothstep(0., .012, vA) * min(1., .05 / max(vA, .01) + .35), 1.); }` });
    const o = new THREE.Mesh(g, m); o.frustumCulled = false; return o;
  }

  get ringing() { return this.u.uAmp.value.some((a: number) => a > 0); }

  /** @param eye the camera in the guitar's own space */
  update(dt: number, eye: THREE.Vector3, pixel: number) {
    this.u.uEyeL.value.copy(eye); this.u.uPixel.value = pixel;
    const { uAmp, uPhase } = this.u;
    for (let i = 0; i < 6; i++) { uAmp.value[i] *= Math.exp(-dt * (1.4 + i * .2)); if (uAmp.value[i] < 3e-4) uAmp.value[i] = 0; uPhase.value[i] = (uPhase.value[i] + dt * (61 + i * 13)) % 6283.18; }
    this.ghost.visible = this.ringing;
  }
}
