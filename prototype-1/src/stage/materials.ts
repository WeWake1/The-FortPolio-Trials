import * as THREE from 'three';

/**
 * Every surface is computed, there are no image files. Wood is a real 3D
 * pattern sampled at the place each piece had in the guitar, so grain runs
 * through a cut from one block into the next and end grain shows on the ends.
 */
export type MatName =
  | 'paint' | 'wood' | 'maple' | 'jatoba' | 'plastic' | 'black'
  | 'chrome' | 'steel' | 'pearl' | 'decal' | 'gold';

/** Ibanez's four official GRX40 finishes, each with the wall colour that sets it off. */
export const FINISHES = {
  MLB: { name: 'Metallic Light Blue', paint: '#2a84a3', deep: '#0f4358', wall: '#d9793a', night: '#8a3a10' },
  CA: { name: 'Candy Apple', paint: '#b01018', deep: '#4a0509', wall: '#5fa39b', night: '#12484a' },
  MGN: { name: 'Metallic Light Green', paint: '#3f9a7a', deep: '#154a39', wall: '#d98a94', night: '#7a2438' },
  BKN: { name: 'Black Night', paint: '#121318', deep: '#050507', wall: '#e0a52e', night: '#8a5a08' },
} as const;
export type FinishId = keyof typeof FINISHES;

const NOISE = /* glsl */ `
  varying vec3 vRest;
  float h31(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
  vec3 h33(vec3 p){ return vec3(h31(p), h31(p + 17.1), h31(p + 41.7)); }
  float vn(vec3 p){
    vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z);
  }`;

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

interface Patch { uniforms?: Record<string, THREE.IUniform>; head?: string; color?: string; rough?: string; normal?: string }

/** Add the rest-position attribute and a few lines of GLSL to a stock material. */
function patch<T extends THREE.Material>(m: T, key: string, p: Patch): T {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, p.uniforms);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 rest;\nvarying vec3 vRest;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest = rest * 100.;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\n${NOISE}\n${p.head ?? ''}\nfloat gRough = 0.;`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${p.color ?? ''}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${p.rough ?? ''}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${p.normal ?? ''}`);
  };
  m.customProgramCacheKey = () => key;
  return m;
}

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

export function makeMaterials(finish: FinishId) {
  const f = FINISHES[finish];
  const paintUniforms = { uDeep: { value: new THREE.Color(f.deep) } };
  const paint = patch(new THREE.MeshPhysicalMaterial({
    color: f.paint, metalness: .62, roughness: .38, clearcoat: 1, clearcoatRoughness: .045, envMapIntensity: 1.15,
  }), 'paint', {
    uniforms: paintUniforms,
    head: 'uniform vec3 uDeep;',
    // metallic paint goes deep where you look along it
    color: 'float gNV = clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0., 1.); diffuseColor.rgb = mix(uDeep, diffuseColor.rgb, smoothstep(.05, .75, gNV));',
    normal: `{ vec3 fp = vRest * 5.5; float ff = 1. - smoothstep(.25, 1.1, length(fwidth(fp)));
      if (ff > 0.) normal = normalize(normal + (h33(floor(fp)) - .5) * .22 * ff); }`,
  });
  const plain = (key: string, m: THREE.MeshStandardMaterial) => patch(m, key, {});
  return {
    paint,
    wood: wood('wood', '#dcc199', '#a9824f', [9.5, .52, 9, .34], [46, -190], .35, .74),
    maple: wood('maple', '#e9cf9f', '#c79a5c', [7.5, .34, 8, .22], [70, -120], .12, .46),
    jatoba: wood('jatoba', '#8a4a31', '#4b2216', [5.2, .55, 7, .55], [30, -90], 1, .5),
    plastic: plain('plastic', new THREE.MeshPhysicalMaterial({ color: '#dedbd0', roughness: .34, clearcoat: .5, clearcoatRoughness: .18 })),
    black: plain('black', new THREE.MeshStandardMaterial({ color: '#141517', roughness: .42 })),
    chrome: plain('chrome', new THREE.MeshStandardMaterial({ color: '#e4e8ec', metalness: 1, roughness: .09, envMapIntensity: 1.35 })),
    steel: plain('steel', new THREE.MeshStandardMaterial({ color: '#c9ccd0', metalness: 1, roughness: .24, envMapIntensity: 1.3 })),
    pearl: plain('pearl', new THREE.MeshStandardMaterial({ color: '#efece2', roughness: .35 })),
    decal: plain('decal', new THREE.MeshStandardMaterial({ color: '#0d0e10', roughness: .5, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 })),
    gold: plain('gold', new THREE.MeshStandardMaterial({ color: '#9a7434', roughness: .55 })),
    setFinish(id: FinishId) {
      paint.color.set(FINISHES[id].paint); paintUniforms.uDeep.value.set(FINISHES[id].deep);
    },
  };
}
export type Materials = ReturnType<typeof makeMaterials>;
