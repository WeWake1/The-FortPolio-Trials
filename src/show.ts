import * as THREE from 'three';
import { ease, type Film, type Shot } from './film';
import type { Fret } from './solo';
import { BACK, SOFT, softUniforms, SPEAKERS } from './world/stage';

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a: number, b: number, t: number) => a + (b - a) * t, C = SPEAKERS[0], NUT = 6.48, TRAIL = 14;
const mulberry = (a: number) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

/** Where the fingers were: hot spots on the neck that cool down. */
class Fingers {
  readonly points: THREE.Points; readonly u = { uH: { value: 720 }, uProj: { value: 1 }, ...softUniforms() }; private at = new Float32Array(TRAIL * 3); private life = new Float32Array(TRAIL); private i = 0;
  constructor() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.at, 3)); g.setAttribute('life', new THREE.BufferAttribute(this.life, 1));
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.u,
      vertexShader: 'attribute float life; uniform float uH, uProj; varying float vL, vOwn; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); vL = life; vOwn = -mv.z; gl_Position = projectionMatrix * mv; gl_PointSize = life > .004 ? min(420., (.34 + .3 * life) * 2. * uProj * uH / max(vOwn, .05)) : 0.; if (life <= .004) gl_Position.w = -1.; }',
      fragmentShader: `varying float vL, vOwn; ${SOFT} void main(){ float r = length(gl_PointCoord * 2. - 1.); float a = pow(max(0., 1. - r), 3.) * 1.1 + pow(max(0., 1. - r * 2.6), 2.) * 5.; gl_FragColor = vec4(mix(vec3(1., .12, .03), vec3(1., .62, .25), vL) * a * vL * smoothstep(0., .2, gap(vOwn, .2) + .02), 1.); }` }));
    this.points.frustumCulled = false; this.points.matrixAutoUpdate = false; this.points.visible = false;
  }
  put(x: number, y: number, z: number, k: number) { const i = this.i = (this.i + 1) % TRAIL; this.at.set([x, y, z], i * 3); this.life[i] = k; }
  update(dt: number, h: number, fov: number) { let any = false; for (let i = 0; i < TRAIL; i++) { this.life[i] *= Math.exp(-dt * 3.4); any ||= this.life[i] > .004; } const g = this.points.geometry; g.attributes.position.needsUpdate = g.attributes.life.needsUpdate = true; this.u.uH.value = h; this.u.uProj.value = .5 / Math.tan(fov * Math.PI / 360); this.points.visible = any; }
}

export interface Beat { /** beats since bar one */ beat: number; bar: number; /** 0..11 */ heat: number; loud: number }

/** Everything that happens once time is moving again: lamps, sign, cameras, and the guitar coming apart. */
export class Show {
  readonly fingers = new Fingers(); private view = -1; private from = { eye: new THREE.Vector3(), at: new THREE.Vector3() }; private hand = 3; private flick = 9; private s: Shot;
  private fly: { dir: THREE.Vector3; far: number; axis: THREE.Vector3; turn: number }[]; private apart = 0; private wash = new THREE.Color(); private order: Float32Array; private knob: number; private arm: number; private q = new THREE.Quaternion(); private q2 = new THREE.Quaternion(); private v = new THREE.Vector3();
  constructor(readonly film: Film) {
    const w = film.w, r = mulberry(1987); this.s = film.now; w.pipe.specks.add(this.fingers.points);
    this.fly = w.guitar.parts.map((p) => { const d = new THREE.Vector3(p.p[0] - .6, p.p[1], (p.p[2] + .05) * 3 + (r() - .4) * 1.4).add(new THREE.Vector3(r() - .5, r() - .5, r() - .5).multiplyScalar(1.1)).normalize(); return { dir: d, far: (p.family === 'body' ? 3.4 : p.family === 'neck' ? .8 : 4.6) * (.35 + r() * 1.25), axis: new THREE.Vector3(r() - .5, r() - .5, r() - .5).normalize(), turn: (r() - .5) * (p.family === 'neck' ? .5 : 5) }; });
    const xs = w.stage.bulbs.map((b) => w.stage.words[b.word].position.x + b.at.x), lo = Math.min(...xs), hi = Math.max(...xs); this.order = Float32Array.from(xs, (x) => (x - lo) / (hi - lo)); this.knob = w.guitar.index.get('knob_volume')!; this.arm = w.guitar.index.get('arm')!;
  }

  /** A note has just been played. */
  play(f: Fret, force: number) {
    const { strings: { u }, guitar } = this.film.w, frets = guitar.file.frets, x = (n: number) => n <= 0 ? NUT : frets[n - 1], s = f.string; for (let i = 0; i < 6; i++) if (i !== s) u.uAmp.value[i] *= .4;
    u.uFret.value[s] = f.fret ? NUT - x(f.fret) : 0; u.uAmp.value[s] = (.03 + .026 * force) * (1 - f.fret * .018); this.flick = 0; const at = f.fret ? x(f.fret) + (x(f.fret - 1) - x(f.fret)) * .4 : NUT, p = this.v.copy(u.uA.value[s]).lerp(u.uB.value[s], at / NUT); this.hand = at; this.fingers.put(p.x, p.y, p.z + .015, .7 + .5 * force);
  }
  /** The sign on its own, a little unsteady, waiting for something to happen. */
  sign(k: number, time: number) {
    if (k < .004) return; const cut = Math.floor(time * 11), dim = this.film.calm ? 1 : .9 + .1 * Math.sin(time * 2.1) - (Math.sin(cut * 12.9898) * 43758.5 % 1 > .93 ? .35 : 0); this.film.w.stage.bulbs.forEach((q, i) => { const bad = i % 37 === 5 && !this.film.calm ? (Math.sin(cut * 7.1 + i) > .2 ? 1 : .15) : 1; q.on = .2 * k * dim * bad; });
    const s = this.film.w.stage; s.wash.color.set('#ff5a24'); s.wash.position.set(0, 21, -17); s.wash.intensity = 60 + 70 * k * dim;
  }
  still() { const u = this.film.w.strings.u; u.uAmp.value.fill(0); u.uFret.value.fill(0); u.uHeat.value = 0; }

  /** Cameras on the stage. `k` is how far through the shot we are. */
  private aim(view: number, k: number, time: number) {
    const s = this.s, m = this.film.w.held.matrix, f = this.film, wide = (v: number, fit = .42) => f.widen(v, fit), local = (e: [number, number, number], a: [number, number, number], up: [number, number, number]) => { s.eye.set(...e).applyMatrix4(m); s.at.set(...a).applyMatrix4(m); s.up.set(...up).transformDirection(m); }, h = this.from.at.x += (this.hand - this.from.at.x) * .06;
    s.up.set(0, 1, 0);
    switch (view) {
      case 1: local([h - 1.25 + k * .3, -1.05, .92], [h + .05, .02, .05], [.05, .75, .66]); s.fov = wide(38, .3); s.blur = .02; break;
      case 2: s.eye.set(lerp(6.4, 4.4, k), 1.3, lerp(9.5, 8.2, k)); s.at.set(.2, 13.6, -5); s.up.set(-.12, 1, 0); s.fov = wide(56, .3); s.blur = .008; break;
      case 3: s.eye.set(lerp(-4.4, 1.5, k), 13.6, -12.4); s.at.set(.1, 11.3, 4); s.fov = wide(48, .3); s.blur = .013; break;
      case 4: local([-.75 + k * .25, -.92, .74], [1.15, .02, .05], [0, .6, .8]); s.fov = wide(38, .25); s.blur = .022; break;
      case 5: local([8.7, .62 - k * .4, .95], [4.4, 0, .1], [.2, .3, .94]); s.fov = wide(36, .2); s.blur = .02; break;
      case 6: { const a = lerp(-.75, .55, k); s.eye.set(Math.sin(a) * 11.5, 10.4 + k * 1.4, Math.cos(a) * 11.5); s.at.set(.1, 12.2, 0); s.fov = wide(44, .4); s.blur = .012; break; }
      case 7: s.eye.set(C.x + lerp(3.2, 1.6, k), C.y - 1.9, C.z + 4.4); s.at.set(C.x + .7, C.y - .5, C.z); s.up.set(.12, 1, 0); s.fov = wide(52, .2); s.blur = .012; break;
      default: s.eye.set(lerp(-1.6, 1.7, k), 9.7, lerp(16.4, 14.6, k)); s.at.set(.1, 12.9, 0); s.fov = wide(42); s.blur = .01;
    }
    s.focus = view === 3 ? 12.6 : view === 2 ? s.eye.distanceTo(this.v.set(0, 11, 0)) : s.eye.distanceTo(s.at); if (!this.film.calm) { s.eye.x += Math.sin(time * 1.3) * .012 * s.focus * .3; s.eye.y += Math.sin(time * 1.7 + 1) * .01 * s.focus * .3; }
  }

  /** Lamps, amps, sign and crowd for one moment of the concert. */
  private light(b: Beat, time: number, blaze: number) {
    const w = this.film.w, { stage, rigMats: { u: r } } = w, lv = b.heat / 11, soft = this.film.calm ? .35 : 1, one = Math.exp(-3.6 * (b.beat - Math.floor(b.beat))) * soft, half = Math.exp(-2.4 * ((b.beat / 2) % 1)) * soft, cool = Math.floor(b.bar / 4) % 2 === 1;
    stage.lamps.forEach((x, i) => {
      if (i < 10) { const mine = (i + Math.floor(b.beat)) % 2 === 0 ? one : one * .25; x.power = lerp(.12, .42, lv) + mine * lerp(.15, .75, lv) + blaze * .7; x.spread = .045; const sweep = Math.sin(time * .55 + i * (cool ? .9 : .32)) * lerp(4, 13, lv); x.aim.set(x.at.x * .3 + sweep, 2, 6 + Math.cos(time * .4 + i) * 7); x.color.set(blaze > .3 ? '#ffd2a0' : i % 3 === 1 ? '#ffae70' : cool && i % 3 === 2 ? '#7fa6ff' : '#ff2210'); }
      else { x.power = clamp((b.heat - 4) / 3) * (.12 + .8 * half) + blaze * .8; x.spread = .05; x.aim.set(x.at.x * (1.3 + .35 * Math.sin(time * .5)), 40, 6 + 5 * Math.sin(time * .7 + i)); x.color.set(blaze > .3 ? '#fff0dc' : i % 2 ? '#ff5a22' : '#ffd9b4'); }
    });
    const run = (time * (.35 + lv)) % 1; stage.bulbs.forEach((q, i) => { const o = this.order[i], lit = blaze > 0 ? 1 : clamp((lv * 1.02 - o) * 30), chase = .5 + .5 * Math.cos((o * 5 - run) * 6.283); q.on = lit * (.3 + .3 * chase * lv + .34 * one * lv + blaze * .5) + .012; });
    stage.key.position.set(-9, 30, 20); stage.key.intensity = 2.7 + .5 * one * lv + blaze * 2; stage.back.intensity = 3.4 + 2.2 * half * lv + blaze * 2; stage.back.color.set(cool ? '#ff3a18' : '#ff1c10'); stage.side.intensity = 1.9 + lv; stage.wash.position.set(0, 13, -13); stage.wash.intensity = 60 + 90 * one * lv + 160 * blaze; stage.wash.color.set(this.wash.set('#ff2a14').lerp(new THREE.Color('#ffb070'), blaze * .7));
    r.uHeat.value = .6 + .4 * b.loud; r.uDrive.value = .22 + .4 * b.loud + .3 * blaze; r.uBeat.value = .22 * one * (.3 + lv); const kick = .07 * one * (.4 + lv) + .03 * Math.sin(time * 60) * b.loud; for (const c of stage.cones) c.position.z = C.z + kick;
    const cr = this.film.crowd; cr.points.visible = true; cr.u.uK.value = .35 + .55 * lv + .5 * blaze; cr.u.uBeat.value = one * (.5 + lv * 2.5); w.scene.environmentIntensity = .44 + .2 * blaze;
    // the volume knob really does turn
    const i = this.knob * 7, g = w.guitar; this.q.setFromAxisAngle(this.v.set(0, 0, 1), -4.7 * lv).multiply(this.q2.fromArray(g.home, i + 3)); if (!this.apart) this.q.toArray(g.cur, i + 3);
    return one;
  }

  /** @param lean how far the tremolo arm is pushed, in semitones */
  concert(b: Beat, time: number, dt: number, lean: number, view?: number) {
    const f = this.film, w = f.w, l = f.lens; f.set(12.5, time, 0); f.scene = w.scene; w.wet = true; w.strings.u.uFilm.value = 0; w.strings.u.uShake.value = 0; const one = this.light(b, time, 0), order = b.heat < 3 ? [0, 1, 6, 4] : [0, 1, 2, 4, 6, 5, 3, 1, 2, 7], n = Math.floor(b.bar / 2), v = view ?? order[((n % order.length) + order.length) % order.length], cut = v !== this.view;
    if (cut) { this.view = v; this.from.at.x = this.hand; w.pipe.cut(); } this.aim(v, (b.bar % 2 + b.beat / 4 % 1) / 2, time); w.stage.cloth.visible = v !== 7;
    this.flick += dt; const bu = w.burst; bu.mesh.visible = this.flick < 1; bu.u.uGo.value = .02 + this.flick * .8; bu.u.uK.value = 1.5 * (1 - this.flick); w.strings.u.uHeat.value = clamp((b.heat - 2) / 6);
    const shell = w.pipe.shells[0], ring = b.beat % 8; shell.at.set(0, 12, -BACK); shell.radius = .1 + ring * 13; shell.width = 1.6; shell.power = f.calm ? 0 : b.heat > 3 ? .03 * Math.exp(-ring * .7) * (b.heat / 11) : 0;
    if (!f.calm) { const shake = one * b.heat / 11 * .012 * this.s.focus; this.s.eye.x += Math.sin(time * 71) * shake * .5; this.s.eye.y += Math.sin(time * 83 + 2) * shake; }
    this.lean(lean); l.sag = lean * -.0035; l.bloom = .5 + .16 * b.heat / 11; l.streak = .2 + .18 * b.heat / 11 + .15 * one * b.heat / 11; l.vignette = .5; l.exposure = 1.06; this.finish(dt, v === 7 ? .1 : v === 0 || v === 2 || v === 3 || v === 6 ? .3 : .03); this.push();
  }

  /** The moment time lets go. @param t seconds since it landed @param b the band, if it has started */
  land(b: Beat, t: number, time: number, dt: number) {
    const f = this.film, w = f.w, l = f.lens, blaze = Math.exp(-t * .55); f.set(12.5, time, 0); f.scene = w.scene; w.wet = true; w.strings.u.uFilm.value = 0; w.strings.u.uShake.value = 0; this.light({ ...b, heat: 11, beat: 0 }, time, blaze); w.stage.bulbs.forEach((q, i) => { q.on *= ease(0, .12, t - Math.abs(this.order[i] - .5) * .5) * lerp(.35, 1, ease(4.2, 1.5, t)); });
    if (this.view !== 0) { this.view = 0; w.pipe.cut(); } this.aim(0, clamp(t / 6), time); const kick = f.calm ? 0 : Math.exp(-t * 5); this.s.fov *= 1 + kick * .12; this.s.eye.y += Math.sin(t * 60) * kick * .25; this.s.eye.x += Math.sin(t * 47) * kick * .2;
    const s0 = w.pipe.shells[0]; s0.at.set(0, 12, -BACK); s0.radius = .1 + t * 46; s0.width = 2.2; s0.power = f.calm ? 0 : .06 * Math.exp(-t * 1.6); l.black = -.85 * Math.exp(-t * (f.calm ? 5 : 9)) * (f.calm ? .4 : 1); l.bloom = .6 + .5 * blaze; l.streak = .3 + .4 * blaze; l.exposure = 1.05; this.finish(dt, .3); this.push();
  }

  /** Louder than ten. The guitar flies into its 363 parts, hangs there, and comes back together. @param t seconds since it blew @param back when it closes */
  blast(b: Beat, t: number, back: number, time: number, dt: number) {
    const f = this.film, w = f.w, l = f.lens; f.set(12.5, time, 0); f.scene = w.scene; w.wet = true; w.strings.u.uFilm.value = 0; const shut = ease(back - .42, back, t); this.spread(((1 - Math.exp(-t * 5.5)) * .86 + .05 * t) * (1 - shut * shut)); this.light({ ...b, beat: .6 }, time * .12, .25 * Math.exp(-t * 2)); if (this.view !== 9) { this.view = 9; w.pipe.cut(); }
    const a = lerp(-.7, .5, ease(0, back, t)) , r = lerp(13.5, 10.4, ease(0, back, t)) * Math.max(1, .82 / Math.sqrt(f.aspect)); this.s.eye.set(Math.sin(a) * r, lerp(9, 13.4, ease(0, back, t)), Math.cos(a) * r); this.s.at.set(.2, 11.4, 0); this.s.up.set(Math.sin(a) * .16, 1, 0).normalize(); this.s.fov = f.widen(46, .35); this.s.focus = this.s.eye.distanceTo(this.s.at); this.s.blur = .016; const s0 = w.pipe.shells[1]; s0.at.set(0, 11, 0); s0.radius = .2 + 9 * (1 - Math.exp(-t * 2.2)); s0.width = .9; s0.power = f.calm ? 0 : .07 * Math.exp(-t * 1.4);
    w.strings.u.uHeat.value = 1; w.strings.u.uShake.value = .05 * Math.exp(-t * .8); l.black = -.8 * Math.exp(-t * 12) * (f.calm ? .3 : 1); l.bloom = .75; l.streak = .4; l.exposure = 1.1; w.dust.u.uK.value = .7; this.finish(dt, .2); this.push(); if (t >= back) { s0.power = 0; this.spread(0); }
  }

  /** After the last chord: the lights stay on. */
  after(t: number, time: number, dt: number) {
    const f = this.film, w = f.w, l = f.lens, k = ease(1.5, 6, t); f.set(12.5, time, 0); f.scene = w.scene; w.wet = true; w.strings.u.uFilm.value = 0; w.strings.u.uShake.value = 0; this.light({ beat: .7, bar: 0, heat: 7, loud: .25 * Math.exp(-t * .3) }, time * .4, Math.exp(-t * .5)); for (const x of w.stage.lamps) x.power *= lerp(1, .42, k);
    w.stage.bulbs.forEach((q, i) => { q.on = lerp(q.on, .34 + .1 * Math.sin(time * 1.6 - this.order[i] * 9), k); }); if (this.view !== 0) { this.view = 0; w.pipe.cut(); } this.aim(0, .5 + .5 * Math.sin(time * .07), time); const kick = f.calm ? 0 : Math.exp(-t * 5); this.s.fov *= 1 + kick * .1; this.s.eye.y += Math.sin(t * 60) * kick * .25; l.black = -.85 * Math.exp(-t * 9) * (f.calm ? .4 : 1); l.bloom = .6 + .4 * Math.exp(-t * .8); l.streak = .28; const s0 = w.pipe.shells[0]; s0.at.set(0, 12, -BACK); s0.radius = .1 + t * 46; s0.width = 2.2; s0.power = f.calm ? 0 : .06 * Math.exp(-t * 1.6); this.finish(dt, .3); this.push();
  }

  /** 0 whole, 1 all over the room */
  private spread(k: number) {
    const g = this.film.w.guitar, n = g.parts.length; this.apart = k; g.setWhole(k <= 0); if (k <= 0) { g.cur.set(g.home); return; }
    for (let i = 0; i < n; i++) { const p = this.fly[i], j = i * 7, d = p.far * k; for (let c = 0; c < 3; c++) g.cur[j + c] = g.home[j + c] + (c === 0 ? p.dir.x : c === 1 ? p.dir.y : p.dir.z) * d; this.q.setFromAxisAngle(p.axis, p.turn * k).multiply(this.q2.fromArray(g.home, j + 3)).toArray(g.cur, j + 3); }
  }
  private lean(semis: number) { const g = this.film.w.guitar, j = this.arm * 7; this.q.setFromAxisAngle(this.v.set(0, 1, 0), -semis * .012).multiply(this.q2.fromArray(g.home, j + 3)).toArray(g.cur, j + 3); g.cur[j + 2] = g.home[j + 2] + semis * .008; }
  private push() { this.film.w.guitar.flush(); }
  private finish(dt: number, near: number) { const f = this.film, w = f.w; f.shoot(this.s, near, f.calm ? 0 : .5); w.dust.u.uMid.value.copy(this.s.at); w.dust.u.uBox.value = clamp(this.s.focus * 3, 3, 40); w.dust.u.uSize.value = clamp(this.s.focus * .0024, .003, .026); this.fingers.points.matrix.copy(w.held.matrix); this.fingers.update(dt, w.pipe.height, w.camera.fov); const c = f.crowd.u; c.uFocus.value = f.lens.focus; c.uBlur.value = f.lens.blur; c.uH.value = w.pipe.height; c.uProj.value = .5 / Math.tan(w.camera.fov * Math.PI / 360); c.uTime.value = this.film.calm ? 0 : performance.now() / 1000; }
  /** Everything back as it was before the concert. */
  reset() { this.spread(0); this.still(); const g = this.film.w.guitar; g.cur.set(g.home); g.flush(); for (const s of this.film.w.pipe.shells) s.power = 0; this.fingers.points.visible = false; this.view = -1; this.film.w.stage.back.color.set('#ff1c10'); }
}
