import * as THREE from 'three';
import { G, paint } from '../gfx/shared';
import type { Plan } from './plan';

const image = (url: string, soft = true) => new THREE.TextureLoader().loadAsync(url).then((t) => { t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = soft; t.minFilter = soft ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 8; return t; });

/** Road, pavement and everything painted on them. */
export class Ground {
  readonly mesh: THREE.Mesh; readonly u;
  private constructor(plan: Plan, near: THREE.Texture, far: THREE.Texture, letters: THREE.Texture) {
    const d = plan.d;
    this.u = { uNear: { value: near }, uNearAt: { value: new THREE.Vector4(...d.near) }, uFar: { value: far }, uFarAt: { value: new THREE.Vector4(...d.far) }, uLetters: { value: letters }, uMirror: { value: null as THREE.Texture | null }, uMirrorM: { value: new THREE.Matrix4() },
      /** how much of a mirror the road is, 0..1 */
      uWet: { value: 1 }, uFret: { value: d.frets }, uNeck: { value: new THREE.Vector4(d.stop, d.nutX, d.bridge, d.nut) }, uScale: { value: d.scale }, uLake: { value: new THREE.Vector4(...d.lake) }, uHole: { value: new THREE.Vector4(0, 0, 0, 0) } };
    const g = new THREE.PlaneGeometry(14000, 14000); g.rotateX(-Math.PI / 2); g.translate(300, 0, 0);
    this.mesh = new THREE.Mesh(g, paint('ground', 'in vec3 position; out vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }', FRAG, this.u)); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5;
  }
  static async load(plan: Plan, base: string) {
    const c = document.createElement('canvas'); c.width = 768; c.height = 256; const x = c.getContext('2d')!; x.fillStyle = '#000'; x.fillRect(0, 0, 768, 256); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.font = "800 212px 'Baloo Tamma 2 Variable', sans-serif"; [...'EADGBE'].forEach((l, i) => { x.save(); x.translate(64 + i * 128, 206); x.scale(.92, 1); x.fillText(l, 0, 0); x.restore(); });
    const t = new THREE.CanvasTexture(c); t.flipY = false; t.anisotropy = 8; t.colorSpace = THREE.NoColorSpace; const [near, far] = await Promise.all([image(base + 'near.webp', false), image(base + 'far.webp')]); return new Ground(plan, near, far, t);
  }
}
const FRAG = /* glsl */ `in vec3 vP; uniform sampler2D uNear, uFar, uLetters, uMirror; uniform vec4 uNearAt, uFarAt, uNeck, uLake, uHole; uniform mat4 uMirrorM; uniform float uWet, uScale, uFret[22];
  float gap(float x){ return uNeck.z + (uNeck.w - uNeck.z) * clamp(x / uNeck.y, -.2, 1.12); }
  float band(float d, float half_, float f){ return smoothstep(half_ + f, half_ - f, abs(d)) * min(1., half_ * 2. / f); }
  void main(){
    vec2 w = vP.xz; if (uUpside > .5) discard; vec2 dx = dFdx(w), dy = dFdy(w); float fw = max(length(dx), length(dy)) * .75, d = length(vP - uEye), close = 1. - smoothstep(.004, .05, fw);
    vec2 a = (w - uNearAt.xy) / uNearAt.zw; bool inn = all(lessThan(abs(a - .5), vec2(.499))); vec3 nm = inn ? textureLod(uNear, a, 0.).rgb : vec3(1., 1., 0.); float edge = (nm.r * 255. - 128.) * .1; vec3 fm = texture(uFar, (w - uFarAt.xy) / uFarAt.zw).rgb; if (any(greaterThan(abs((w - uFarAt.xy) / uFarAt.zw - .5), vec2(.499)))) fm = vec3(step(.62, n2(w * .02)) * .4, n2(w * .013) * .3, 0.);
    float road = smoothstep(.05 + fw, -.05 - fw, edge), foot = (1. - road) * smoothstep(4.9 + fw, 4.7 - fw, edge), rest = 1. - road - foot, big = fbm(w * .17), mid = fbm(w * 1.3 + 9.);
    // tar: patched, worn by wheels, dark where it is wet
    vec3 tar = vec3(.050, .049, .054) * (.62 + .7 * mid); tar *= mix(1., .72, smoothstep(.45, .7, n2(w * vec2(.05, .4) + 3.))); float grit = h21(floor(w * 90.)); tar *= mix(1., .7 + .6 * grit, close); float patch_ = smoothstep(.72, .74, n2(floor(w * vec2(.22, .34)) * 7.3)); tar *= 1. - .3 * patch_;
    vec2 tile = abs(fract(w / .6) - .5); vec3 slab = vec3(.21, .19, .175) * (.75 + .4 * h21(floor(w / .6))) * (1. - .45 * close * smoothstep(.46, .49, max(tile.x, tile.y))) * (.6 + .6 * big);
    vec3 dirt = mix(vec3(.052, .046, .044), vec3(.034, .034, .038), fm.r) * (.7 + .6 * big); vec3 alb = tar * road + slab * foot + dirt * rest; float wet = road + foot * .35;
    // paint
    float s = gap(w.x), hw = (42. + 15. * (648. - w.x / uScale) / 466.16) * uScale * .5, on = road * step(uNeck.x - .6, w.x) * step(w.x, uNeck.y + 2.) * step(abs(w.y), hw + 1.), white = 0., gold = 0., wear = .55 + .45 * smoothstep(.25, .6, fbm(w * 2.7));
    if (on > 0.) {
      float x0 = w.x - uNeck.x, q = w.y / s, lane = abs(fract(q) - .5) * s; // 0 halfway between two strings
      white = max(white, band(x0 - .25, .22, fw)); if (x0 > .9 && x0 < 4.6) white = max(white, band(x0 - 2.75, 1.7, fw) * band((abs(fract(w.y / 1.1) - .5) - .0) * 1.1, .27, fw));
      if (x0 > 6. && abs(q) < 2.6) white = max(white, band(lane, .07, fw) * smoothstep(.1, 0., abs(fract(w.x / 9.) - .3) - .17)); white = max(white, band(abs(w.y) - hw + .8, .08, fw) * step(6., x0));
      float ly = (w.x - (uNeck.x + 10.1)) / 5.4, li = floor(q + 3.), lx = (q + 3. - li - .5) * s / 2.1 + .5; if (ly > 0. && ly < 1. && lx > 0. && lx < 1. && li >= 0. && li < 6.) white = max(white, textureGrad(uLetters, vec2((li + lx) / 6., 1. - ly), vec2(dx.y / 2.1 / 6., -dx.x / 5.4), vec2(dy.y / 2.1 / 6., -dy.x / 5.4)).r);
      for (int i = 0; i < 18; i++) { float f = w.x - uFret[i]; if (abs(f) < 1.) { float b = band(f, .38, fw), k = step(.5, fract(w.y / 1.3)); gold = max(gold, b * k); white = max(white, b * (1. - k) * .9); } }
    }
    alb = mix(alb, vec3(.62, .60, .56), white * wear * .92); alb = mix(alb, vec3(.66, .40, .035), gold * wear);
    // water lies in the low places
    float pud = road * smoothstep(.50, .60, fbm(w * .21 + 40.) + .10 * n2(w * 1.7)); wet *= mix(.52, 1., pud); float lake = fm.b; if (lake > .01) { alb = mix(alb, vec3(.006, .010, .016), lake); wet = mix(wet, 1., lake); }
    alb *= mix(1., .55, pud); if (uHole.z > 0.) { float h = length((w - uHole.xy) * vec2(1., 1.25)) + .16 * n2(w * 5.); float in_ = smoothstep(uHole.z, uHole.z - .12, h); alb = mix(alb, vec3(.018, .014, .012), in_); wet = mix(wet, .9, in_); alb = mix(alb, vec3(.10, .085, .07), smoothstep(uHole.z + .16, uHole.z, h) * (1. - in_)); }
    vec3 n = vec3(0., 1., 0.), v = (uEye - vP) / d; vec4 g = pool(w); g.rgb += still(w); float dark = 1. - .93 * min(g.a, 1.), shut = 1. - .62 * nm.b * (1. - road);
    // light in a wet street does not only lie there: it smears towards you, so lit tar looks far brighter than dry tar would
    vec3 c = alb * (skyOn(n) * dark * shut + g.rgb * dark * 1.35 + beam(vP, n) * dark) + g.rgb * dark * road * vec3(.040); c += fm.g * mix(fm.g, 1., .3) * vec3(1., .47, .15) * .24 * (.55 + .7 * mid) * uLamp * uTown * (1. - road) * (1. - foot);
    float fr = .028 + .85 * pow(1. - max(v.y, 0.), 4.5); vec3 r = reflect(-v, n), back = skyAt(r) * .5;
    if (uWet > 0.) { vec4 m = uMirrorM * vec4(vP, 1.); vec2 uv = m.xy / m.w, j = (vec2(n2(w * 7.), n2(w * 7. + 31.)) - .5) * mix(.020, .004, pud) * vec2(.6, 1.6); float len = mix(.085, .010, pud) * (.4 + .9 * mid) * min(1., 14. / d + .25), lod = mix(2.6, .4, pud); vec3 sum = vec3(0.); float tw = 0., jit = h21(gl_FragCoord.xy) - .5;
      for (int i = 0; i < 9; i++) { float k = (float(i) - 4. + jit) / 4., q = 1. - .72 * k * k; sum += min(textureLod(uMirror, uv + j + vec2(0., k * len), lod).rgb, vec3(14.)) * q; tw += q; } back = mix(back, sum / tw, uWet * step(0., uv.x) * step(uv.x, 1.)); }
    c += back * fr * wet * mix(1., .75, white) * (1. - .5 * min(g.a, 1.) * (1. - uWet)); o = vec4(air(c + mist(w), vP), 1.); }`;

/** Draws the street upside down for the puddles to show. */
export class Mirror {
  readonly target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); private cam = new THREE.PerspectiveCamera(); private bias = new THREE.Matrix4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1);
  private view = new THREE.Vector3(); private look = new THREE.Vector3(); private up = new THREE.Vector3();
  constructor(private ground: Ground, private share = .5) { ground.u.uMirror.value = this.target.texture; }
  resize(w: number, h: number) { this.target.setSize(Math.max(4, w * this.share | 0), Math.max(4, h * this.share | 0)); }
  render(r: THREE.WebGLRenderer, scene: THREE.Scene, specks: THREE.Scene, cam: THREE.PerspectiveCamera, size: THREE.Vector2) {
    const c = this.cam; cam.updateMatrixWorld(); this.view.setFromMatrixPosition(cam.matrixWorld); this.look.set(0, 0, -1).transformDirection(cam.matrixWorld).add(this.view); this.up.set(0, 1, 0).transformDirection(cam.matrixWorld);
    c.position.set(this.view.x, -this.view.y, this.view.z); c.up.set(-this.up.x, this.up.y, -this.up.z); c.lookAt(this.look.x, -this.look.y, this.look.z); c.near = cam.near; c.far = cam.far; c.fov = cam.fov; c.updateMatrixWorld(); c.projectionMatrix.copy(cam.projectionMatrix); c.projectionMatrixInverse.copy(cam.projectionMatrixInverse);
    this.ground.u.uMirrorM.value.copy(this.bias).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    G.uUpside.value = 1; this.ground.mesh.visible = false; const keep = size.clone(); size.set(this.target.width, this.target.height); r.setRenderTarget(this.target); r.render(scene, c); r.autoClear = false; r.render(specks, c); r.autoClear = true; size.copy(keep); this.ground.mesh.visible = true; G.uUpside.value = 0;
  }
}
