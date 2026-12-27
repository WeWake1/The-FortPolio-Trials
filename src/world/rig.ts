import * as THREE from 'three';
import { patch } from '../gfx/materials';

const std = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(o);

/** Surfaces for the amps, speaker, valves, lamps and sign. */
export function rigMaterials() {
  const u = {
    /** 0..1: how hard the amps are working, seen through the grilles */
    uHeat: { value: .25 }, uDrive: { value: 0 }, uBeat: { value: 0 }, uTime: { value: 0 },
  };
  // black vinyl with a leather grain
  const vinyl = (key: string, color = '') => patch(std({ color: '#0c0c0d', roughness: .56, envMapIntensity: .9 }), key, { color,
    normal: `{ float ff = 1. - smoothstep(.25, 1.4, length(fwidth(vRest))); if (ff > 0.) { vec3 q = vRest * .62; float a = vn(q), e = .12;
      normal = normalize(normal - ff * 1.5 * (normalMatrix2 * vec3(vn(q + vec3(e, 0., 0.)) - a, vn(q + vec3(0., e, 0.)) - a, vn(q + vec3(0., 0., e)) - a))); } }`,
    head: 'const mat3 normalMatrix2 = mat3(1.);', rough: 'roughnessFactor = clamp(roughnessFactor + (vn(vRest * .62) - .5) * .3, .2, 1.);',
  }, false);
  const tolex = vinyl('tolex');
  /** the cabinet the camera goes into has holes where its speakers are */
  const tolexOpen = vinyl('tolex-open', 'for (int i = 0; i < 4; i++) if (length(vRest.xy * .01 - vec2(i % 2 == 0 ? -1.76 : 1.76, i < 2 ? 5.47 : 2.03)) < 1.4) discard;');
  /** woven grille. Whatever glows inside comes through the holes. */
  const cloth = (key: string, inside: string) => {
    const m = patch(std({ color: '#161617', roughness: .9, envMapIntensity: .35 }), key, {
      uniforms: u, head: `uniform float uHeat, uDrive, uBeat, uTime; vec3 inside(vec2 p){ ${inside} }`,
      color: `vec2 gW = vRest.xy * .38; float gFar = smoothstep(.35, 1.1, length(fwidth(gW))); vec2 gC = abs(fract(gW) - .5); float gOver = step(.5, fract((floor(gW.x) + floor(gW.y)) * .5));
        float gThread = mix(smoothstep(.5, .2, gC.x), smoothstep(.5, .2, gC.y), gOver); float gHole = smoothstep(.36, .5, gC.x) * smoothstep(.36, .5, gC.y);
        diffuseColor.rgb *= mix(.35 + .9 * gThread, .95, gFar); diffuseColor.rgb += .02 * step(.86, h21(floor(gW * vec2(.5, 1.)))) * (1. - gFar);`,
      emit: 'totalEmissiveRadiance += inside(vRest.xy * .01) * mix(.12 + 3.2 * gHole, .34, gFar);',
    }, false);
    return m;
  };
  const cabCloth = cloth('cloth-cab', `
    vec3 c = vec3(0.); for (int i = 0; i < 4; i++) { vec2 s = vec2(i % 2 == 0 ? -1.76 : 1.76, i < 2 ? 5.47 : 2.03); float r = length(p - s) / 1.38;
      float rim = smoothstep(.72, .98, r) * (1. - smoothstep(1., 1.03, r)), cone = (1. - smoothstep(.1, 1., r)) * .3, cap = smoothstep(.34, .32, r) * .5, rings = .85 + .15 * sin(r * 60.);
      c += vec3(1., .07, .03) * (rim * 1.5 + cone * rings + cap * .3) * (1. - smoothstep(1., 1.02, r)); }
    return c * (uDrive * 2.6 + uBeat * 5.);`);
  const headCloth = cloth('cloth-head', `
    vec3 c = vec3(0.); for (int i = 0; i < 7; i++) { float x = i < 4 ? -1.9 + float(i) * .62 : .95 + float(i - 4) * .5; vec2 q = (p - vec2(x, i < 4 ? .62 : .5)) / vec2(.1, i < 4 ? .34 : .2);
      float flick = .93 + .07 * sin(uTime * (9. + float(i) * 2.3) + float(i) * 4.); c += mix(vec3(1., .2, .02), vec3(1., .5, .16), uDrive) * exp(-dot(q, q) * .55) * (i < 4 ? 1. : .5) * flick; c += vec3(1., .16, .02) * exp(-dot(q, q) * .05) * .07; }
    return c * (uHeat * 2.2 + uDrive * 3. + uBeat * 3.);`);
  const metalGrain = 'roughnessFactor = clamp(roughnessFactor + (vn(vRest * vec3(.12, 14., 14.)) - .5) * .22, .05, 1.);';
  return {
    u, tolex, tolexOpen, cabCloth, headCloth,
    piping: std({ color: '#cfc6ad', roughness: .5 }),
    brass: patch(std({ color: '#b98a3e', metalness: 1, roughness: .34, envMapIntensity: 1.2 }), 'brass', { rough: metalGrain }, false),
    alloy: patch(std({ color: '#b9bcc1', metalness: 1, roughness: .3, envMapIntensity: 1.2 }), 'alloy', { rough: metalGrain }, false),
    silver: std({ color: '#d5d7db', metalness: 1, roughness: .2 }),
    copper: std({ color: '#c8713a', metalness: 1, roughness: .3 }),
    black: std({ color: '#0b0b0c', roughness: .4 }),
    rubber: std({ color: '#0a0a0a', roughness: .72 }),
    white: std({ color: '#e9e4d6', roughness: .42 }),
    plate: patch(std({ color: '#5a5b5e', metalness: .55, roughness: .62 }), 'plate', { rough: 'roughnessFactor = clamp(roughnessFactor + (vn(vRest * 2.6) - .5) * .3, .1, 1.);' }, false),
    mica: std({ color: '#a8946c', roughness: .35, transparent: true, opacity: .72 }),
    jewel: std({ color: '#5a0400', roughness: .12, emissive: '#ff1a06', emissiveIntensity: 3 }),
    heater: new THREE.MeshBasicMaterial({ color: new THREE.Color(5.5, 1.35, .2) }),
    signwall: std({ color: '#6d0a0a', roughness: .5, side: THREE.DoubleSide, envMapIntensity: .5 }),
    signback: std({ color: '#1b0606', roughness: .7, side: THREE.DoubleSide, envMapIntensity: .3 }),
    // pressed paper: rings to keep it stiff, fibres running every way
    paper: patch(std({ color: '#2b2826', roughness: .7, envMapIntensity: .4 }), 'paper', {
      color: 'float gPr = length(vRest.xy), gRing = smoothstep(46., 50., gPr) * (1. - smoothstep(116., 122., gPr)); diffuseColor.rgb *= .72 + .5 * vn(vRest * vec3(.5, 2.4, .5)) * (.6 + .4 * vn(vRest * 3.)); diffuseColor.rgb *= 1. - .35 * gRing * smoothstep(.2, 1., cos(gPr * .72));',
      normal: `{ vec2 d = vRest.xy / max(gPr, .001); float fine = 1. - smoothstep(.6, 3., length(fwidth(vRest))); normal = normalize(normal + mat3(viewMatrix) * vec3(d * gRing * .42 * sin(gPr * .72), 0.));
        vec3 q = vRest * vec3(1.1, 1.1, 1.1); float a = vn(q), e = .2; normal = normalize(normal - fine * .5 * (mat3(viewMatrix) * vec3(vn(q + vec3(e, 0., 0.)) - a, vn(q + vec3(0., e, 0.)) - a, 0.))); }`,
      rough: 'roughnessFactor = clamp(roughnessFactor + (vn(vRest * 1.7) - .5) * .3, .3, 1.);',
    }, false),
    lens: new THREE.MeshBasicMaterial({ color: '#000000' }),
    glass: std({ color: '#000000', roughness: .03, envMapIntensity: 1.5, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
  };
}
export type RigMaterials = ReturnType<typeof rigMaterials>;

/** Hands out pieces of the gear by name, already wearing the right materials. */
export class Rig {
  constructor(private src: THREE.Group, readonly mats: RigMaterials) { src.updateMatrixWorld(true); }
  prims(name: string): [THREE.BufferGeometry, THREE.Material][] {
    const o = this.src.getObjectByName(name); if (!o) throw new Error(`the rig has nothing called ${name}`);
    const out: [THREE.BufferGeometry, THREE.Material][] = [];
    o.traverse((c) => { const m = c as THREE.Mesh; if (!m.isMesh) return; const key = (m.material as THREE.Material).name;
      const g = m.geometry.clone(); if (!(g.attributes.position.array instanceof Float32Array)) { for (const n of ['position', 'normal']) { const a = g.attributes[n], f = new Float32Array(a.count * 3); for (let i = 0; i < a.count; i++) { f[i * 3] = a.getX(i); f[i * 3 + 1] = a.getY(i); f[i * 3 + 2] = a.getZ(i); } g.setAttribute(n, new THREE.BufferAttribute(f, 3)); } }
      g.applyMatrix4(m.matrixWorld); out.push([g, key === 'cloth' ? (name.startsWith('cab') ? this.mats.cabCloth : this.mats.headCloth) : (this.mats as unknown as Record<string, THREE.Material>)[key]]); });
    return out;
  }
  one(name: string, shadow = true) { const g = new THREE.Group(); g.name = name; for (const [geo, mat] of this.prims(name)) { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = shadow; g.add(m); } return g; }
  many(name: string, at: THREE.Matrix4[], shadow = true) {
    const g = new THREE.Group(); g.name = name;
    for (const [geo, mat] of this.prims(name)) { const m = new THREE.InstancedMesh(geo, mat, at.length); at.forEach((x, i) => m.setMatrixAt(i, x)); m.frustumCulled = false; m.castShadow = m.receiveShadow = shadow; g.add(m); }
    return g;
  }
}
