import * as THREE from 'three';
import { NOISE } from './glsl';

/** Every surface is computed, there are no image files. `rest` is where a point sat in the finished guitar, so grain stays with the wood. */
export type MatName = 'paint' | 'wood' | 'maple' | 'jatoba' | 'plastic' | 'black' | 'chrome' | 'steel' | 'pearl' | 'decal' | 'gold';

const WOOD = /* glsl */ `
  uniform vec3 uPale, uDark; uniform vec4 uGrain; uniform vec2 uHeart; uniform float uPore;
  // p in millimetres; the trunk runs along x with its heart at uHeart
  vec3 woodAt(vec3 p, out float rough){
    vec2 q = p.yz - uHeart;
    q += (vec2(vn(p * vec3(.006, .02, .02)), vn(p * vec3(.006, .02, .02) + 9.)) - .5) * uGrain.z;
    float r = length(q) / uGrain.x + vn(p * vec3(.012, .05, .05)) * 1.1;
    float ring = fract(r); ring = smoothstep(0., .78, ring) * (1. - smoothstep(.86, 1., ring));
    float fine = vn(p * vec3(.10, 2.6, 2.6)) * .6 + vn(p * vec3(.35, 7., 7.)) * .4;
    float fade = 1. - smoothstep(.12, .7, length(fwidth(p)));
    float figure = vn(p * vec3(.02, .008, .03) + 4.);
    float t = ring * uGrain.y + (fine - .5) * uGrain.w * (.35 + .65 * fade) + (figure - .5) * .35;
    float pore = smoothstep(.80, .90, vn(p * vec3(.16, 4.4, 4.4) + 30.)) * uPore * (.25 + .75 * fade);
    rough = .1 * fine + .25 * pore;
    return mix(uPale, uDark, clamp(t, 0., 1.)) * (1. - pore * .62);
  }`;

export interface Patch { uniforms?: Record<string, THREE.IUniform>; vert?: string; vertHead?: string; head?: string; color?: string; rough?: string; normal?: string; emit?: string }

/** Add the rest position and a few lines of GLSL to a stock material. */
export function patch<T extends THREE.Material>(m: T, key: string, p: Patch, rest = true): T {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, p.uniforms);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\n${rest ? 'attribute vec3 rest;' : ''}\nvarying vec3 vRest;\n${p.vertHead ?? ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvRest = ${rest ? 'rest' : 'position'} * 100.;\n${p.vert ?? ''}`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vRest;\n${NOISE}\n${p.head ?? ''}\nfloat gRough = 0.;`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${p.color ?? ''}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${p.rough ?? ''}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${p.normal ?? ''}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${p.emit ?? ''}`);
  };
  m.customProgramCacheKey = () => key;
  return m;
}

/** Fine scratches and a little unevenness, so that metal and plastic hold up when the camera is a centimetre away. */
const WORN = (amount: number, dust: number) => `{
  float fine = 1. - smoothstep(.05, .5, length(fwidth(vRest)));
  float s = vn(vRest * vec3(1.1, 9., 9.) + 3.) * .5 + vn(vRest * vec3(34., 2.2, 6.)) * .5;
  roughnessFactor = clamp(roughnessFactor + (s - .45) * ${amount.toFixed(3)} * (.4 + .6 * fine) + smoothstep(.62, .9, vn(vRest * 3.1)) * ${dust.toFixed(3)} * fine, .03, 1.); }`;

function wood(key: string, pale: string, dark: string, grain: [number, number, number, number], heart: [number, number], pore: number, rough: number) {
  return patch(new THREE.MeshStandardMaterial({ roughness: rough, metalness: 0, envMapIntensity: .8 }), key, {
    uniforms: {
      uPale: { value: new THREE.Color(pale) }, uDark: { value: new THREE.Color(dark) },
      uGrain: { value: new THREE.Vector4(...grain) }, uHeart: { value: new THREE.Vector2(...heart) }, uPore: { value: pore },
    },
    head: WOOD,
    color: 'diffuseColor.rgb = woodAt(vRest, gRough);',
    rough: 'roughnessFactor = clamp(roughnessFactor + gRough, 0., 1.);',
  });
}

export function makeMaterials() {
  // candy apple: silver flake under red lacquer, which goes nearly black where you look along it
  const paint = patch(new THREE.MeshPhysicalMaterial({ color: '#b30a12', metalness: .66, roughness: .34, clearcoat: 1, clearcoatRoughness: .035, envMapIntensity: 1.2 }), 'paint', {
    uniforms: { uDeep: { value: new THREE.Color('#3f0206') } }, head: 'uniform vec3 uDeep;',
    color: 'float gNV = clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0., 1.); diffuseColor.rgb = mix(uDeep, diffuseColor.rgb, smoothstep(.05, .75, gNV));',
    normal: `{ vec3 fp = vRest * 5.5; float ff = 1. - smoothstep(.25, 1.1, length(fwidth(fp)));
      if (ff > 0.) normal = normalize(normal + (h33(floor(fp)) - .5) * .22 * ff); }`,
  });
  const plain = (key: string, m: THREE.MeshStandardMaterial, worn = '') => patch(m, key, { rough: worn });
  return {
    paint,
    wood: wood('wood', '#dcc199', '#a9824f', [9.5, .52, 9, .34], [46, -190], .35, .74),
    maple: wood('maple', '#e9cf9f', '#c79a5c', [7.5, .34, 8, .22], [70, -120], .12, .46),
    jatoba: wood('jatoba', '#7a3f28', '#3c1a10', [5.2, .55, 7, .55], [30, -90], 1, .46),
    plastic: plain('plastic', new THREE.MeshPhysicalMaterial({ color: '#d9d5c8', roughness: .3, clearcoat: .5, clearcoatRoughness: .16 }), WORN(.16, .22)),
    black: plain('black', new THREE.MeshStandardMaterial({ color: '#101113', roughness: .42 }), WORN(.2, .2)),
    chrome: plain('chrome', new THREE.MeshStandardMaterial({ color: '#e4e8ec', metalness: 1, roughness: .1, envMapIntensity: 1.35 }), WORN(.1, .16)),
    steel: plain('steel', new THREE.MeshStandardMaterial({ color: '#c9ccd0', metalness: 1, roughness: .24, envMapIntensity: 1.3 }), WORN(.24, .2)),
    pearl: plain('pearl', new THREE.MeshStandardMaterial({ color: '#efece2', roughness: .35 })),
    decal: plain('decal', new THREE.MeshStandardMaterial({ color: '#0d0e10', roughness: .5, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 })),
    gold: plain('gold', new THREE.MeshStandardMaterial({ color: '#9a7434', roughness: .55 })),
  };
}
export type Materials = ReturnType<typeof makeMaterials>;
