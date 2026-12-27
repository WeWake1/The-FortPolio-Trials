import * as THREE from 'three';
import { paint } from '../gfx/shared';

/** The far end of everything. Clouds catch the last of the sun from below; stars come out as it goes. */
export function makeSky() {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); const inv = { value: new THREE.Matrix4() };
  const m = new THREE.Mesh(g, paint('sky', 'in vec3 position; uniform mat4 uInv; out vec3 vD; void main(){ vec4 p = uInv * vec4(position.xy, 1., 1.); vD = p.xyz / p.w; gl_Position = vec4(position.xy, .9999999, 1.); }',
    /* glsl */ `in vec3 vD; void main(){ vec3 d = normalize(vD); if (uUpside > .5) d.y = abs(d.y); vec3 c = skyAt(d); float y = max(d.y, 0.);
      if (d.y > 0.) { vec2 q = d.xz / (y + .11); float t = uTime * .004; float a = fbm(q * vec2(.55, 1.5) + vec2(t, 3.)), b = fbm(q * vec2(1.3, 3.2) + vec2(t * 1.6, 9.) + a * 1.4), k = smoothstep(.47, .78, a * .62 + b * .46) * smoothstep(.0, .10, y) * (1. - .55 * smoothstep(.35, .9, y)), s = .5 + .5 * d.x / max(length(d.xz), 1e-3);
        vec3 lit_ = mix(mix(vec3(.020, .015, .026), vec3(.30, .16, .36), uDusk), mix(vec3(.060, .024, .030), vec3(2.1, .55, .30), uDusk), s * s * s) * (1. - .45 * smoothstep(0., .7, y)); c = mix(c, lit_, k * mix(.62, .82, uDusk));
        vec2 st = d.xz / (y + .35) * 95.; vec2 id = floor(st); float h = h21(id), r = length(fract(st) - .5 - (vec2(h21(id + 3.), h21(id + 7.)) - .5) * .6); c += step(.965, h) * smoothstep(.16, .0, r) * (.35 + .65 * h21(id + 11.)) * (.7 + .3 * sin(uTime * (1. + 3. * h) + h * 60.)) * smoothstep(.55, .0, uDusk) * smoothstep(.08, .4, y) * (1. - k) * .8; }
      o = vec4(c, 1.); }`, { uInv: inv }, { depthWrite: false }));
  m.frustumCulled = false; m.renderOrder = 9; const vp = new THREE.Matrix4();
  m.onBeforeRender = (_r, _s, cam) => { vp.copy(cam.matrixWorldInverse).setPosition(0, 0, 0); inv.value.multiplyMatrices(cam.projectionMatrix, vp).invert(); }; return m;
}
