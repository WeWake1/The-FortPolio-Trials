import * as THREE from 'three';

const NOISE2 = /* glsl */ `
  float rh(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float rn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(rh(i), rh(i + vec2(1,0)), f.x), mix(rh(i + vec2(0,1)), rh(i + vec2(1,1)), f.x), f.y); }`;

export interface WallText { tex: THREE.Texture; rect: THREE.Vector4 }

/** One seamless room for every scene. Names are sprayed on its back wall. */
export class Room {
  readonly mesh: THREE.Mesh;
  readonly u = {
    uA: { value: null as THREE.Texture | null }, uB: { value: null as THREE.Texture | null },
    uRectA: { value: new THREE.Vector4(0, 0, 1, 1) }, uRectB: { value: new THREE.Vector4(0, 0, 1, 1) },
    uMix: { value: 0 }, uInk: { value: new THREE.Color('#dfe9ea') }, uInkOn: { value: 1 },
  };
  readonly mat: THREE.MeshStandardMaterial;

  constructor() {
    // a rounded box with a coved floor: whichever way you look there is wall, and no seam
    const R = 2.6, SIDE = 54, FRONT = 52, TOP = 40, RC = 15, COVE = 16, ring: [number, number, number, number][] = [];
    const corner = (cx: number, cz: number, from: number) => { for (let i = 0; i <= 14; i++) { const a = from + i / 14 * Math.PI / 2; ring.push([cx + RC * Math.cos(a), cz + RC * Math.sin(a), Math.cos(a), Math.sin(a)]); } };
    corner(SIDE - RC, FRONT - RC, 0); corner(-SIDE + RC, FRONT - RC, Math.PI / 2); corner(-SIDE + RC, RC, Math.PI); corner(SIDE - RC, RC, Math.PI * 1.5);
    const prof: [number, number, number, number][] = [];                      // inset from the wall, height, normal out/up
    for (let i = 0; i <= COVE; i++) { const a = i / COVE * Math.PI / 2; prof.push([R - R * Math.sin(a), R - R * Math.cos(a), Math.sin(a), Math.cos(a)]); }
    prof.push([0, TOP, 1, 0]);
    const pos: number[] = [0, 0, FRONT / 2], nor: number[] = [0, 1, 0], idx: number[] = [], n = ring.length, m = prof.length;
    for (const [x, z, nx, nz] of ring) for (const [d, y, out, up] of prof) { pos.push(x - nx * d, y, z - nz * d); nor.push(-nx * out, up, -nz * out); }
    for (let i = 0; i < n; i++) {
      const p = 1 + i * m, q = 1 + ((i + 1) % n) * m;
      idx.push(0, q, p);
      for (let j = 0; j < m - 1; j++) idx.push(p + j, q + j, q + j + 1, p + j, q + j + 1, p + j + 1);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
    this.mat = new THREE.MeshStandardMaterial({ color: '#17262c', roughness: .93, metalness: 0, envMapIntensity: .5, side: THREE.DoubleSide });
    this.mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRoom;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRoom = position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vRoom; uniform sampler2D uA, uB; uniform vec4 uRectA, uRectB; uniform float uMix, uInkOn; uniform vec3 uInk; ${NOISE2}
        float ink(sampler2D t, vec4 r, vec2 p, float keep){
          vec2 uv = (p - r.xy) / r.zw; if (uv.x < 0. || uv.y < 0. || uv.x > 1. || uv.y > 1.) return 0.;
          float a = texture2D(t, uv).a;
          float wear = rn(p * 9.) * .5 + rn(p * 31.) * .32 + rn(p * 2.1) * .34;       // paint never covers evenly
          float gone = smoothstep(keep * 1.25 - .12, keep * 1.25, rn(p * 3.2) * .55 + rn(p * 14.) * .45);
          return a * (1. - gone) * (.80 + .20 * smoothstep(.25, .75, wear));
        }`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          float plaster = rn(vRoom.xy * 1.3 + vRoom.z) * .6 + rn(vRoom.xz * 5.) * .4;
          diffuseColor.rgb *= .955 + .09 * plaster;
          if (vRoom.y > .15 && vRoom.z < 2.7 && uInkOn > 0.) {
            float k = max(ink(uA, uRectA, vRoom.xy, 1. - uMix), ink(uB, uRectB, vRoom.xy, uMix)) * uInkOn;
            diffuseColor.rgb = mix(diffuseColor.rgb, uInk, k);
          }`);
    };
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.receiveShadow = true; this.mesh.frustumCulled = false;
  }
}

/** Draw words as a texture in the stencil face. */
export function stencil(lines: string[], gapEm = 0, family = '"Saira Stencil One"'): { tex: THREE.CanvasTexture; aspect: number; mid: number } {
  const size = 300, pad = 12, c = document.createElement('canvas'), x = c.getContext('2d')!;
  x.font = `${size}px ${family}`;
  const widths = lines.map((l) => l.split('|').reduce((a, w, i) => a + x.measureText(w).width + (i ? gapEm * size : 0), 0));
  const lh = size * .82, cap = size * .72;
  c.width = Math.ceil(Math.max(...widths)) + pad * 2; c.height = Math.ceil(cap + lh * (lines.length - 1)) + pad * 2;
  x.font = `${size}px ${family}`; x.fillStyle = '#fff'; x.textBaseline = 'alphabetic';
  lines.forEach((l, i) => { let px = pad; for (const w of l.split('|')) { x.fillText(w, px, pad + cap + lh * i); px += x.measureText(w).width + gapEm * size; } });
  const tex = new THREE.CanvasTexture(c); tex.anisotropy = 8; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
  x.font = `${size}px ${family}`;
  return { tex, aspect: c.width / c.height, mid: (pad + x.measureText(lines[0].split('|')[0]).width + gapEm * size / 2) / c.width };
}
