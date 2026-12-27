import * as THREE from 'three';

/** What the lens is doing. Distances are in decimetres, like everything in the scene. */
export interface Lens {
  focus: number;
  /** how large a far-away point gets, as a share of the picture's height */
  blur: number;
  bloom: number; streak: number; exposure: number; vignette: number; grain: number;
  /** colour of the light the film picks up in the dark */
  lift: THREE.Color;
  /** 0..1, how far the picture has drained to black, or burnt out to white when negative */
  black: number;
  /** colours pulling apart towards the edges */
  split: number;
  /** share of the frame the shutter stays open */
  shutter: number;
  /** how far the whole picture sags when someone leans on the tremolo arm */
  sag: number;
}
/** A ring of squeezed air on its way through the room. It bends whatever is behind it. */
export interface Shell { at: THREE.Vector3; radius: number; width: number; power: number }

export const lens = (): Lens => ({ focus: 10, blur: 0, bloom: .5, streak: .2, exposure: 1, vignette: .5, grain: .05, lift: new THREE.Color(0, 0, 0), black: 0, split: .4, shutter: .5, sag: 0 });

const VERT = 'in vec3 position; out vec2 v; void main(){ v = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }';
const HEAD = 'precision highp float; precision highp sampler2D; in vec2 v; out vec4 o;\n';
const DEPTH = /* glsl */ `
  uniform sampler2D tDepth; uniform vec2 uClip;
  float dist(vec2 p){ float z = textureLod(tDepth, p, 0.).r * 2. - 1.; return 2. * uClip.x * uClip.y / (uClip.y + uClip.x - z * (uClip.y - uClip.x)); }`;
const COC = /* glsl */ `
  // one broken pixel would spread through every blur after it
  vec3 clean(vec3 c){ return min(max(c, vec3(0.)), vec3(80.)); }
  uniform float uFocus, uBlur, uMaxR; uniform float uH;
  // signed radius in half-size pixels: below zero is in front of the focus
  float coc(float d){ return clamp(uBlur * uH * (1. - uFocus / d), -uMaxR, uMaxR); }`;

class Pass {
  readonly mat: THREE.RawShaderMaterial;
  constructor(frag: string, public u: Record<string, THREE.IUniform>, defines: Record<string, unknown> = {}, extra: Partial<THREE.ShaderMaterialParameters> = {}) {
    this.mat = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader: HEAD + frag, uniforms: u, defines, depthTest: false, depthWrite: false, ...extra });
  }
}
const u = <T>(value: T) => ({ value });

export class Pipeline {
  readonly renderer: THREE.WebGLRenderer;
  width = 1; height = 1;
  /** drawn after the lens, because every speck carries its own blur */
  readonly specks = new THREE.Scene();
  readonly shells: Shell[] = Array.from({ length: 3 }, () => ({ at: new THREE.Vector3(), radius: 0, width: 1, power: 0 }));
  private quad = new THREE.Mesh(new THREE.BufferGeometry()); private flat = new THREE.Scene(); private eye = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  main!: THREE.WebGLRenderTarget; private half!: THREE.WebGLRenderTarget; private near!: THREE.WebGLRenderTarget; private near2!: THREE.WebGLRenderTarget;
  private blurred!: THREE.WebGLRenderTarget; private comp!: THREE.WebGLRenderTarget; private ldr!: THREE.WebGLRenderTarget;
  private mips: THREE.WebGLRenderTarget[] = []; private streaks: THREE.WebGLRenderTarget[] = [];
  private prevVP = new THREE.Matrix4(); private vp = new THREE.Matrix4(); private ivp = new THREE.Matrix4(); private fresh = true;

  private pre = new Pass(`${DEPTH}${COC} uniform sampler2D tColor; uniform vec2 uPx;
    void main(){
      vec4 a = vec4(0.); float nearest = 1e9, w = 0.;
      for (int i = 0; i < 4; i++){ vec2 p = v + (vec2(i & 1, i >> 1) - .5) * uPx; vec3 c = clean(textureLod(tColor, p, 0.).rgb); float d = dist(p), r = coc(d);
        float k = (abs(r) + .05) / (1. + max(c.r, max(c.g, c.b)) * .25); a.rgb += min(c, vec3(60.)) * k; w += k; if (d < nearest) { nearest = d; a.a = r; } }
      o = vec4(a.rgb / w, a.a); }`,
    { tColor: u(null), tDepth: u(null), uClip: u(new THREE.Vector2()), uPx: u(new THREE.Vector2()), uFocus: u(1), uBlur: u(0), uMaxR: u(20), uH: u(1) });
  private grow = new Pass(`uniform sampler2D t; uniform vec2 uPx; uniform int uMode;
    void main(){ float m = 0.;
      if (uMode == 0) { for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) m = max(m, -textureLod(t, v + (vec2(x, y) - 1.5) * uPx, 0.).a); }
      else if (uMode == 1) { for (int y = -3; y <= 3; y++) for (int x = -3; x <= 3; x++) { float s = textureLod(t, v + vec2(x, y) * uPx, 0.).r; if (length(vec2(x, y)) * 4. <= s + 4.) m = max(m, s); } }
      else { for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) m += textureLod(t, v + vec2(x, y) * uPx, 0.).r / 9.; }
      o = vec4(m, 0., 0., 1.); }`, { t: u(null), uPx: u(new THREE.Vector2()), uMode: u(0) });
  private gather: Pass;
  private compose = new Pass(`${DEPTH}${COC} uniform sampler2D tColor, tBlur, tNear; uniform mat4 uIvp, uPrev; uniform vec3 uEye; uniform float uShutter, uTime; uniform vec4 uShell[3]; uniform vec2 uShellW[3]; uniform mat4 uVp;
    vec3 look(vec2 p){
      float d = dist(p), r = max(abs(coc(d)), textureLod(tNear, p, 0.).r);
      vec3 s = clean(textureLod(tColor, p, 0.).rgb); float k = smoothstep(.35, 1.1, r);
      return k > 0. ? mix(s, textureLod(tBlur, p, 0.).rgb, k) : s; }
    void main(){
      vec2 p = v; float z = textureLod(tDepth, p, 0.).r;
      vec4 far = uIvp * vec4(p * 2. - 1., 1., 1.); vec3 ray = normalize(far.xyz / far.w - uEye); float d = dist(p) ;
      for (int i = 0; i < 3; i++) if (uShellW[i].y != 0.) {
        vec3 c = uShell[i].xyz - uEye; float along = dot(c, ray); if (along < 0. || along > d * 1.3) continue;
        vec3 q = ray * along - c; float m = length(q), e = (m - uShell[i].w) / uShellW[i].x;
        vec4 s = uVp * vec4(uEye + ray * along + q / max(m, 1e-4) * uShellW[i].x, 1.); vec2 dir = s.xy / s.w * .5 + .5 - v;
        p -= dir * (e * exp(-e * e) + .5 * exp(-(e + 1.6) * (e + 1.6))) * uShellW[i].y; }
      vec4 w = uIvp * vec4(p * 2. - 1., z * 2. - 1., 1.); w /= w.w; vec4 q = uPrev * w; vec2 was = q.xy / q.w * .5 + .5;
      vec2 vel = (p - was) * uShutter; float l = length(vel); if (l > .06) vel *= .06 / l;
      if (l * uH < 1. || q.w <= 0.) { o = vec4(look(p), 1.); return; }
      vec3 a = vec3(0.); float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + uTime) * 43758.5453);
      for (int i = 0; i < 10; i++) a += look(p + vel * ((float(i) + j) / 10. - .5)); o = vec4(a / 10., 1.); }`,
    { tColor: u(null), tDepth: u(null), tBlur: u(null), tNear: u(null), uClip: u(new THREE.Vector2()), uFocus: u(1), uBlur: u(0), uMaxR: u(20), uH: u(1), uIvp: u(this.ivp), uPrev: u(this.prevVP), uVp: u(this.vp), uEye: u(new THREE.Vector3()), uShutter: u(.5), uTime: u(0),
      uShell: u(Array.from({ length: 3 }, () => new THREE.Vector4())), uShellW: u(Array.from({ length: 3 }, () => new THREE.Vector2())) });
  private down = new Pass(`uniform sampler2D t; uniform vec2 uPx; uniform float uFirst;
    vec3 s(float x, float y){ vec3 c = textureLod(t, v + vec2(x, y) * uPx, 0.).rgb; return uFirst > 0. ? c / (1. + max(c.r, max(c.g, c.b)) * .12) : c; }
    void main(){ vec3 c = s(0., 0.) * .125 + (s(-2., -2.) + s(2., -2.) + s(-2., 2.) + s(2., 2.)) * .03125 + (s(-2., 0.) + s(2., 0.) + s(0., -2.) + s(0., 2.)) * .0625 + (s(-1., -1.) + s(1., -1.) + s(-1., 1.) + s(1., 1.)) * .125;
      if (uFirst > 0.) { float m = max(c.r, max(c.g, c.b)); c *= smoothstep(.55, 2.2, m) * .9 + .1 * smoothstep(0., .6, m); } o = vec4(min(c, vec3(40.)), 1.); }`,
    { t: u(null), uPx: u(new THREE.Vector2()), uFirst: u(0) });
  private up = new Pass(`uniform sampler2D t; uniform vec2 uPx; uniform float uK;
    void main(){ vec3 c = vec3(0.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) c += textureLod(t, v + vec2(x, y) * uPx, 0.).rgb * float((2 - abs(x)) * (2 - abs(y))) / 16.; o = vec4(c * uK, 1.); }`,
    { t: u(null), uPx: u(new THREE.Vector2()), uK: u(1) }, {}, { blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true });
  private smear = new Pass(`uniform sampler2D t; uniform float uPx, uFirst;
    void main(){ vec3 c = vec3(0.); for (int i = -4; i <= 4; i++) c += textureLod(t, v + vec2(float(i) * uPx, 0.), 0.).rgb * exp(-abs(float(i)) * .34); c *= .19; if (uFirst > 0.) c = max(c - .55, 0.); o = vec4(c, 1.); }`,
    { t: u(null), uPx: u(0), uFirst: u(0) });
  private finish = new Pass(`uniform sampler2D t, tBloom, tStreak; uniform float uBloom, uStreak, uExposure, uVignette, uGrain, uBlack, uSplit, uTime, uAspect, uSag; uniform vec3 uLift, uTint;
    float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
    vec3 film(vec3 x){ x *= .82; return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
    void main(){
      vec2 q = v; q.y += uSag * 4. * q.x * (1. - q.x); vec2 c = q - .5; float r2 = dot(c * vec2(uAspect, 1.), c * vec2(uAspect, 1.));
      vec2 e = c * r2 * uSplit * .012; vec3 a = vec3(textureLod(t, q - e, 0.).r, textureLod(t, q, 0.).g, textureLod(t, q + e, 0.).b);
      a += textureLod(tBloom, q, 0.).rgb * uBloom + textureLod(tStreak, q, 0.).rgb * uStreak * uTint;
      a = a * uExposure + uLift; a *= mix(1., 1. / (1. + r2 * 2.6) / (1. + r2 * 1.2), uVignette);
      a = uBlack >= 0. ? a * (1. - uBlack) : a * (1. - 14. * uBlack) + vec3(14., 12., 10.) * uBlack * uBlack * -uBlack;
      a = film(a); a = pow(a, vec3(1. / 2.2)); a = mix(a, a * a * (3. - 2. * a), .18);
      float n = hash(gl_FragCoord.xy + fract(uTime) * 311.) + hash(gl_FragCoord.xy * .71 + fract(uTime * 1.7) * 173.) - 1.; float l = dot(a, vec3(.3, .6, .1));
      a += n * uGrain * (.35 + .65 * sqrt(l)) * (1. - l * .6); o = vec4(a, dot(a, vec3(.299, .587, .114))); }`,
    { t: u(null), tBloom: u(null), tStreak: u(null), uBloom: u(0), uStreak: u(0), uExposure: u(1), uVignette: u(0), uGrain: u(0), uBlack: u(0), uSplit: u(0), uTime: u(0), uAspect: u(1), uSag: u(0), uLift: u(new THREE.Color()), uTint: u(new THREE.Color(1, .82, .7)) });
  /** smooths the last jagged edges; brightness travels in the alpha channel */
  private smooth = new Pass(`uniform sampler2D t; uniform vec2 uPx;
    void main(){
      vec4 m = textureLod(t, v, 0.); float n = textureLod(t, v + vec2(0., -1.) * uPx, 0.).a, s = textureLod(t, v + vec2(0., 1.) * uPx, 0.).a, e = textureLod(t, v + vec2(1., 0.) * uPx, 0.).a, w = textureLod(t, v + vec2(-1., 0.) * uPx, 0.).a;
      float lo = min(m.a, min(min(n, s), min(e, w))), hi = max(m.a, max(max(n, s), max(e, w))), range = hi - lo; if (range < max(.06, hi * .14)) { o = vec4(m.rgb, 1.); return; }
      float nw = textureLod(t, v + vec2(-1., -1.) * uPx, 0.).a, ne = textureLod(t, v + vec2(1., -1.) * uPx, 0.).a, sw = textureLod(t, v + vec2(-1., 1.) * uPx, 0.).a, se = textureLod(t, v + vec2(1., 1.) * uPx, 0.).a;
      vec2 d = vec2(-((nw + ne) - (sw + se)), (nw + sw) - (ne + se)); float k = max((nw + ne + sw + se) * .03125, .0078); d = clamp(d / (min(abs(d.x), abs(d.y)) + k), -8., 8.) * uPx;
      vec3 a = .5 * (textureLod(t, v + d * (1. / 3. - .5), 0.).rgb + textureLod(t, v + d * (2. / 3. - .5), 0.).rgb), b = a * .5 + .25 * (textureLod(t, v - d * .5, 0.).rgb + textureLod(t, v + d * .5, 0.).rgb);
      float l = dot(b, vec3(.299, .587, .114)); o = vec4(l < lo || l > hi ? a : b, 1.); }`, { t: u(null), uPx: u(new THREE.Vector2()) });

  constructor(readonly canvas: HTMLCanvasElement, readonly quality: 'high' | 'medium' | 'low') {
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, depth: false, alpha: false });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping; r.info.autoReset = false; r.setPixelRatio(1);
    this.gather = new Pass(`uniform sampler2D t, tNear; uniform vec2 uPx;
      void main(){
        vec4 m = textureLod(t, v, 0.); float mine = abs(m.a), front = textureLod(tNear, v, 0.).r, R = max(mine, front); if (R < .4) { o = vec4(m.rgb, 1.); return; }
        float gap = R * 1.77 / sqrt(float(N)), lod = max(0., log2(gap) - .35); vec3 a = m.rgb; float w = 1.;
        for (int i = 0; i < N; i++) {
          float f = (float(i) + .5) / float(N), r = sqrt(f) * R, g = float(i) * 2.39996323; vec2 q = v + vec2(cos(g) * .84, sin(g) * 1.06) * r * uPx; vec4 s = textureLod(t, q, lod);
          float k = s.a < 0. ? -s.a : (s.a > m.a ? min(s.a, max(mine, -m.a) * 1.6 + .5) : s.a);
          float b = smoothstep(r - gap * .7 - .5, r + gap * .7 + .5, k) * mix(.72, 1.18, f); a += s.rgb * b; w += b; }
        o = vec4(a / w, 1.); }`, { t: u(null), tNear: u(null), uPx: u(new THREE.Vector2()) }, { N: quality === 'high' ? 90 : quality === 'medium' ? 56 : 30 });
    (this.quad.geometry as THREE.BufferGeometry).setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    this.quad.frustumCulled = false; this.flat.add(this.quad);
  }

  /** width and height in real pixels */
  resize(w: number, h: number) {
    w = Math.max(8, Math.round(w)); h = Math.max(8, Math.round(h)); if (w === this.width && h === this.height && this.main) return;
    this.width = w; this.height = h; this.renderer.setSize(w, h, false);
    for (const t of [this.main, this.half, this.near, this.near2, this.blurred, this.comp, this.ldr, ...this.mips, ...this.streaks]) t?.dispose();
    const make = (w: number, h: number, o: THREE.RenderTargetOptions = {}) => new THREE.WebGLRenderTarget(Math.max(1, w | 0), Math.max(1, h | 0), { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, ...o });
    const depth = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); depth.minFilter = depth.magFilter = THREE.NearestFilter;
    this.main = make(w, h, { depthBuffer: true, samples: this.quality === 'low' ? 0 : 4, depthTexture: depth });
    this.half = make(w / 2, h / 2, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); this.near = make(w / 8, h / 8); this.near2 = make(w / 8, h / 8);
    this.blurred = make(w / 2, h / 2); this.comp = make(w, h); this.ldr = make(w, h, { type: THREE.UnsignedByteType });
    this.mips = []; for (let i = 1, a = w / 2, b = h / 2; i < 8 && b > 4; i++, a /= 2, b /= 2) this.mips.push(make(a, b));
    this.streaks = [make(w / 8, h / 8), make(w / 8, h / 8)]; this.fresh = true;
  }

  private run(p: Pass, to: THREE.WebGLRenderTarget | null, clear = false) {
    this.quad.material = p.mat; this.renderer.setRenderTarget(to); this.renderer.autoClear = clear; this.renderer.render(this.flat, this.eye); this.renderer.autoClear = true;
  }

  /** Have the graphics card build every program at once, side by side, instead of one by one as they are first needed. */
  prepare(scenes: THREE.Scene[], camera: THREE.Camera) {
    const r = this.renderer, set = (l: Pass[]) => { const s = new THREE.Scene(); for (const p of l) { const m = new THREE.Mesh(this.quad.geometry, p.mat); s.add(m); } return s; }, low = this.quality === 'low';
    r.setRenderTarget(this.main); const jobs = [...scenes, this.specks, set([this.pre, this.grow, this.gather, this.compose, this.down, this.up, this.smear, ...(low ? [] : [this.finish])])].map((s) => r.compileAsync(s, camera));
    r.setRenderTarget(null); jobs.push(r.compileAsync(set([low ? this.finish : this.smooth]), this.eye)); return Promise.all(jobs);
  }

  /** The next frame has nothing to do with the last one, so do not blur between them. */
  cut() { this.fresh = true; }

  render(scene: THREE.Scene, camera: THREE.PerspectiveCamera, l: Lens, time: number) {
    const r = this.renderer, { width: w, height: h } = this, clip = [camera.near, camera.far] as const;
    r.info.reset(); camera.updateMatrixWorld(); this.vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); this.ivp.copy(this.vp).invert();
    if (this.fresh) { this.prevVP.copy(this.vp); this.fresh = false; }
    r.setRenderTarget(this.main); r.render(scene, camera);
    const maxR = Math.min(h * .055, 46), H = h / 2, blurry = l.blur > .0005;
    for (const p of [this.pre, this.compose]) { p.u.uClip.value.set(...clip); p.u.uFocus.value = l.focus; p.u.uBlur.value = blurry ? l.blur : 0; p.u.uMaxR.value = maxR; p.u.uH.value = H; p.u.tColor.value = this.main.texture; p.u.tDepth.value = this.main.depthTexture; }
    if (blurry) {
      this.pre.u.uPx.value.set(1 / w, 1 / h); this.run(this.pre, this.half);
      const g = this.grow.u; g.t.value = this.half.texture; g.uMode.value = 0; g.uPx.value.set(2 / w, 2 / h); this.run(this.grow, this.near);
      g.uPx.value.set(8 / w, 8 / h); g.t.value = this.near.texture; g.uMode.value = 1; this.run(this.grow, this.near2);
      g.t.value = this.near2.texture; g.uMode.value = 2; this.run(this.grow, this.near);
      this.gather.u.t.value = this.half.texture; this.gather.u.tNear.value = this.near.texture; this.gather.u.uPx.value.set(2 / w, 2 / h); this.run(this.gather, this.blurred);
    } else { r.setRenderTarget(this.near); r.clearColor(); }
    const c = this.compose.u; c.tBlur.value = this.blurred.texture; c.tNear.value = this.near.texture; c.uEye.value.copy(camera.position); c.uShutter.value = l.shutter; c.uTime.value = time % 7;
    this.shells.forEach((s, i) => { c.uShell.value[i].set(s.at.x, s.at.y, s.at.z, s.radius); c.uShellW.value[i].set(s.width, s.power); });
    this.run(this.compose, this.comp);
    if (this.specks.children.some((o) => o.visible)) { r.autoClear = false; r.render(this.specks, camera); r.autoClear = true; }
    let from = this.comp;
    this.mips.forEach((m, i) => { this.down.u.t.value = from.texture; this.down.u.uPx.value.set(1 / from.width, 1 / from.height); this.down.u.uFirst.value = i ? 0 : 1; this.run(this.down, m); from = m; });
    // streaks come from the small bright picture, before the glow is added back up
    const [a, b] = this.streaks; this.smear.u.t.value = this.mips[2].texture; this.smear.u.uFirst.value = 1; this.smear.u.uPx.value = 8 / w; this.run(this.smear, a);
    this.smear.u.uFirst.value = 0; this.smear.u.t.value = a.texture; this.smear.u.uPx.value = 32 / w; this.run(this.smear, b); this.smear.u.t.value = b.texture; this.smear.u.uPx.value = 120 / w; this.run(this.smear, a);
    for (let i = this.mips.length - 1; i > 0; i--) { const m = this.mips[i]; this.up.u.t.value = m.texture; this.up.u.uPx.value.set(1 / m.width, 1 / m.height); this.up.u.uK.value = .92; this.run(this.up, this.mips[i - 1]); }
    const f = this.finish.u; f.t.value = this.comp.texture; f.tBloom.value = this.mips[0].texture; f.tStreak.value = a.texture; f.uBloom.value = l.bloom * .22; f.uStreak.value = l.streak; f.uExposure.value = l.exposure;
    f.uVignette.value = l.vignette; f.uGrain.value = l.grain; f.uBlack.value = l.black; f.uSplit.value = l.split; f.uTime.value = time % 13; f.uAspect.value = w / h; f.uSag.value = l.sag; f.uLift.value.copy(l.lift);
    if (this.quality === 'low') this.run(this.finish, null);
    else { this.run(this.finish, this.ldr); this.smooth.u.t.value = this.ldr.texture; this.smooth.u.uPx.value.set(1 / w, 1 / h); this.run(this.smooth, null); }
    this.prevVP.copy(this.vp);
  }
}
