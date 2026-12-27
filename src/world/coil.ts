import * as THREE from 'three';
import { NOISE } from '../gfx/glsl';

/** Down the middle of the pickup's coil: thousands of turns of copper, with the note running round them. The tunnel's own width is the note's waveform. */
export class Coil {
  readonly scene = new THREE.Scene(); readonly path: THREE.CatmullRomCurve3; readonly glow = new THREE.PointLight('#ff7a30', 0, 6, 1.4);
  readonly u = { uHead: { value: 0 }, uWave: { value: null as THREE.DataTexture | null }, uTime: { value: 0 }, uPower: { value: 1 } };
  static readonly LENGTH = 46;

  constructor(wave: Float32Array, high: boolean) {
    const pts: THREE.Vector3[] = []; for (let i = 0; i <= 12; i++) { const a = i * .9; pts.push(new THREE.Vector3(Math.sin(a) * 1.5 * Math.min(1, i / 3), Math.cos(a * .8) * 1.1 * Math.min(1, i / 3), -i * Coil.LENGTH / 12)); } this.path = new THREE.CatmullRomCurve3(pts);
    const tex = new THREE.DataTexture(wave, wave.length, 1, THREE.RedFormat, THREE.FloatType); tex.wrapS = THREE.RepeatWrapping; tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.needsUpdate = true; this.u.uWave.value = tex;
    const g = new THREE.TubeGeometry(this.path, high ? 900 : 500, 1, 56, false), m = new THREE.MeshStandardMaterial({ color: '#d07a42', metalness: 1, roughness: .26, side: THREE.BackSide, envMapIntensity: 1.1 });
    m.onBeforeCompile = (s) => { Object.assign(s.uniforms, this.u);
      const TURNS = 'const float N = 640.; const float TAU = 6.2831853; float wave(float x){ return textureLod(uWave, vec2(x, .5), 0.).r; }';
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform sampler2D uWave; uniform float uHead; varying vec2 vS; varying vec3 vT, vO; ${TURNS}`).replace('#include <begin_vertex>', `vS = vec2(uv.x, uv.y); vO = normalMatrix * normal;
          vec3 gT = normalize(cross(normal, vec3(0., 1., 0.)) + 1e-4); vec3 transformed = position + normal * (-.02 + .2 * wave(uv.x * 5. - uHead * .6));`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform sampler2D uWave; uniform float uHead, uTime, uPower; varying vec2 vS; varying vec3 vO; ${TURNS} ${NOISE}
          float gC, gFine, gTurn, gGap;`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          float gL = vS.x * N - vS.y; gFine = 1. - smoothstep(.22, .8, fwidth(vS.x * N)); gTurn = floor(gL); gC = fract(gL) * 2. - 1.; gGap = smoothstep(1., .55, abs(gC));
          float gTone = h11(gTurn); diffuseColor.rgb *= mix(vec3(.62, .55, .5), vec3(1.12, 1., .92), gTone) * mix(.78, .08 + .92 * gGap, gFine); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.75, .32, .22), smoothstep(.55, .85, vn(vec3(vS.x * 90., vS.y * 9., 2.))) * .55);`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(.5, .2 + .16 * h11(gTurn + 9.), gFine);')
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          { vec3 gAx = normalize(dFdx(vViewPosition) * dFdy(vS.x) - dFdy(vViewPosition) * dFdx(vS.x)); vec3 gLong = normalize(cross(gAx, normal)); normal = normalize(normal * sqrt(max(.05, 1. - gC * gC * .9 * gFine)) + gLong * gC * .92 * gFine * (dot(gLong, normalize(dFdx(vViewPosition) * dFdx(vS.x) + dFdy(vViewPosition) * dFdy(vS.x))) > 0. ? -1. : 1.)); }`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          float gS = vS.x * N - vS.y, gAt = uHead * N;                      // the note is a point on one very long wire
          float gD = gAt - gS; float gTail = gD > 0. ? exp(-gD * 1.5) + .16 * exp(-gD * .16) : exp(gD * 14.); float gW = wave((gAt - gS) * .021);
          float gSwell = gD > 0. ? exp(-gD * .03) * pow(max(0., gW), 1.5) : 0.; float gCore = mix(1., gGap, gFine);
          totalEmissiveRadiance += (vec3(8., 2.6, .7) * gTail + vec3(2.2, .34, .05) * gSwell * .7) * gCore * uPower;`); };
    this.scene.add(new THREE.Mesh(g, m), this.glow); this.scene.children[0].frustumCulled = false;
  }
}
