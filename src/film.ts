import * as THREE from 'three';
import { lens, type Lens } from './gfx/pipeline';
import { Cable } from './world/cable';
import { Coil } from './world/coil';
import { Crowd } from './world/crowd';
import { Burst } from './world/dust';
import { Field } from './world/field';
import { BACK, SPEAKERS } from './world/stage';
import { Vacuum, Valves } from './world/valves';
import type { World } from './world/world';

/** Where each part of the journey starts, in screens of scrolling. */
export const AT = { open: 0, string: 1, field: 3, coil: 4.3, cable: 5.6, valves: 6.9, vacuum: 8, speaker: 9.1, air: 10.2, back: 11.5, end: 12.5 } as const;

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** 0 before a, 1 after b, eased between */
export const ease = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const lin = (a: number, b: number, x: number) => clamp((x - a) / (b - a));

// --- the clock. Every figure is worked out from the guitar itself.
const WAVE = 2 * .648 * 82.41;                        // metres a second along the low E: twice its length, times how often it swings
const PICK = 1.3, SOUND = 343, IN_CABLE = 2.0e8;
const reach = (x: number) => (PICK - x) * .1 / WAVE;  // when the corner in the string gets to x
export const T_FIELD = reach(.62), T_COIL = reach(.36), COIL = 4e-6, VALVE = 1e-8, PAPER = 2.5e-4, AIR = BACK * .1 / SOUND;
/** Seconds since the string was let go. */
export function clock(t: number, cable = 6) {
  const run = cable / IN_CABLE;
  if (t <= AT.string) return 0;
  if (t <= AT.field) return T_FIELD * lin(AT.string, AT.field, t);
  if (t <= AT.coil) return lerp(T_FIELD, T_COIL, lin(AT.field, AT.coil, t));
  if (t <= AT.cable) return T_COIL + COIL * lin(AT.coil, AT.cable, t);
  if (t <= AT.valves) return T_COIL + COIL + run * lin(AT.cable, AT.valves - .1, t);
  if (t <= AT.speaker) return T_COIL + COIL + run + VALVE * lin(AT.valves, AT.speaker, t);
  if (t <= AT.air) return T_COIL + COIL + run + VALVE + PAPER * lin(AT.speaker, AT.air, t);
  return T_COIL + COIL + run + VALVE + PAPER + AIR * lin(AT.air, AT.back, t);
}

// --- the camera
type V = [number, number, number];
/** One place for the camera to be. `g` keys are in the guitar's own space, where the strings lie flat like a road. `fit` widens the view on narrow screens. */
interface Key { t: number; eye: V; at: V; up?: V; fov: number; blur: number; focus?: number; g?: boolean; fit?: number; cut?: boolean }
const Z: V = [0, 0, 1], C = SPEAKERS[0];
const KEYS: Key[] = [
  { t: 0, eye: [.4, 9.6, 17.5], at: [.1, 12.5, 0], fov: 38, blur: .012, fit: .42 },
  { t: .3, eye: [1.7, -.6, 5.2], at: [1.5, .1, .1], up: [0, .8, .6], fov: 34, blur: .02, g: true, fit: .6 },
  { t: .72, eye: [2.35, .5, .86], at: [1.32, .2, .2], up: [0, .35, .94], fov: 27, blur: .024, g: true, fit: .3 },
  { t: 1, eye: [2.55, .5, .3], at: [1.26, .24, .235], up: Z, fov: 22, blur: .022, g: true, fit: .3 },
  { t: 1.7, eye: [2.35, .56, .31], at: [1.12, .24, .215], up: Z, fov: 23, blur: .022, g: true, fit: .3 },
  { t: 2.4, eye: [1.75, .56, .27], at: [.86, .24, .16], up: Z, fov: 27, blur: .024, g: true, fit: .2 },
  { t: 3, eye: [.87, .44, .205], at: [.5, .17, .095], up: Z, fov: 38, blur: .024, g: true },
  { t: 3.55, eye: [.66, .47, .17], at: [.47, .19, .095], up: Z, fov: 38, blur: .026, g: true },
  { t: 4.02, eye: [.61, .36, .128], at: [.552, .256, .078], up: Z, fov: 38, blur: .03, g: true },
  { t: 4.3, eye: [.5555, .268, .0765], at: [.549, .254, .062], up: [-.4, 0, 1], fov: 46, blur: .05, focus: .02, g: true },
  // inside the speaker cabinet, then out with the wave and round the guitar
  { t: 9.1, eye: [C.x - 1.12, C.y - .42, C.z + .72], at: [C.x + .16, C.y + .1, C.z], fov: 46, blur: .022, focus: .9, cut: true },
  { t: 9.5, eye: [C.x - 1.05, C.y - .6, C.z + 1.12], at: [C.x + .1, C.y + .04, C.z], fov: 50, blur: .018 },
  { t: 9.85, eye: [C.x - .5, C.y - .5, C.z + 2.9], at: [C.x, C.y, C.z], fov: 50, blur: .014 },
  { t: 10.2, eye: [C.x + .6, C.y + .3, C.z + 6.4], at: [C.x + .3, C.y, C.z + 1], fov: 44, blur: .014 },
  { t: 10.33, eye: [C.x + 5.2, 13.6, C.z + 8.6], at: [C.x - 3, 13, C.z + 6.4], fov: 52, blur: .012, focus: 9 },
  { t: 10.46, eye: [C.x + 4.6, 13.8, C.z + 9.6], at: [2.5, 12.4, -9], fov: 48, blur: .014, focus: 12 },
  { t: 10.8, eye: [-1.4, 13.4, -13.5], at: [0, 11.6, 4], fov: 46, blur: .014, focus: 13 },
  { t: 11.2, eye: [7.6, 14.4, -5.2], at: [.6, 11.4, 1], fov: 46, blur: .012, focus: 8.4, fit: .5 },
  { t: 11.5, eye: [8.3, 13, 4.2], at: [.3, 11.2, 0], fov: 42, blur: .012, focus: 8, fit: .7 },
  { t: 11.85, eye: [2.6, -.9, 1.5], at: [1.9, .1, .1], up: [0, .85, .5], fov: 38, blur: .022, g: true, fit: .3 },
  { t: 12.5, eye: [-.6, 10.2, 15.5], at: [.1, 12.7, 0], fov: 41, blur: .011, fit: .42 },
];
export interface Shot { eye: THREE.Vector3; at: THREE.Vector3; up: THREE.Vector3; fov: number; blur: number; focus: number }
export const shot = (): Shot => ({ eye: new THREE.Vector3(), at: new THREE.Vector3(), up: new THREE.Vector3(0, 1, 0), fov: 34, blur: 0, focus: 1 });

const hermite = (p0: number, p1: number, m0: number, m1: number, u: number, h: number) => { const u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * p0 + (u3 - 2 * u2 + u) * h * m0 + (-2 * u3 + 3 * u2) * p1 + (u3 - u2) * h * m1; };

/** Plays the journey. Give it a place on the timeline and it sets up everything in the picture. */
export class Film {
  readonly lens: Lens = lens(); readonly cable: Cable; readonly field: Field; readonly coil: Coil; readonly valves: Valves; readonly vacuum: Vacuum; readonly crowd: Crowd; readonly grit: Burst;
  private keys: (Omit<Key, 'eye' | 'at' | 'up'> & { eye: THREE.Vector3; at: THREE.Vector3; up: THREE.Vector3; focus: number })[] = [];
  readonly now = shot(); /** eased pointer, -1..1 */ readonly pointer = new THREE.Vector2(); scene: THREE.Scene; aspect = 1.78; calm = false;
  /** has the string been let go? */ loose = true; /** 1 at the moment it is, then fading */ flash = 0;
  /** slides the whole picture sideways or up, to leave room for words */ readonly shift = new THREE.Vector2();
  /** where the visitor's magnet is, in guitar space; w is its strength */
  private magnet = new THREE.Vector4();

  constructor(readonly w: World, wave: Float32Array) {
    const hi = w.quality !== 'low', ember = w.look('ember'); this.scene = w.scene;
    this.cable = new Cable(w); this.field = new Field(w.guitar, hi ? 1100 : 500); this.coil = new Coil(wave, hi); this.coil.scene.environment = ember; this.coil.scene.environmentIntensity = .32; this.valves = new Valves(w, ember); this.vacuum = new Vacuum(ember, hi ? 26000 : 9000); this.crowd = new Crowd(hi ? 1500 : 600);
    this.grit = new Burst(hi ? 420 : 160, new THREE.Vector3(1.3, .25, .15), '#d8b9a0'); this.grit.mesh.scale.setScalar(4.5); w.scene.add(this.cable.group, this.grit.mesh); w.held.add(this.field.mesh); w.pipe.specks.add(this.crowd.points);
  }

  /** After the window or the guitar's place has changed. */
  frame(aspect: number) {
    this.aspect = aspect; this.cable.lay(); const m = this.w.held.matrix;
    this.keys = KEYS.map((k) => { const eye = new THREE.Vector3(...k.eye), at = new THREE.Vector3(...k.at), up = new THREE.Vector3(...(k.up ?? [0, 1, 0])); if (k.g) { eye.applyMatrix4(m); at.applyMatrix4(m); up.transformDirection(m); } return { ...k, eye, at, up, focus: k.focus ?? eye.distanceTo(at) }; });
    this.grit.mesh.position.copy(C).add(new THREE.Vector3(-1.3 * 4.5, -.25 * 4.5, .45 - .15 * 4.5));
  }

  /** The camera's place on the main stage, on a smooth curve through the keys. */
  private place(t: number, out: Shot) {
    const K = this.keys; let i = K.findIndex((k) => k.t > t); if (i < 0) i = K.length; i = clamp(i - 1, 0, K.length - 2); if (K[i + 1].cut) i--;
    const a = K[i], b = K[i + 1], h = b.t - a.t, u = clamp((t - a.t) / h), pa = a.cut || i === 0 ? null : K[i - 1], nb = i + 2 >= K.length || K[i + 2].cut ? null : K[i + 2];
    const go = (f: (k: (typeof K)[0]) => number, log = false) => { const g = log ? (k: (typeof K)[0]) => Math.log(f(k)) : f, p = g(a), q = g(b), s = (q - p) / h, m0 = pa ? this.tilt((p - g(pa)) / (a.t - pa.t), s) : 0, m1 = nb ? this.tilt(s, (g(nb) - q) / (nb.t - b.t)) : 0, r = hermite(p, q, m0, m1, u, h); return log ? Math.exp(r) : r; };
    // coming in from far away has to slow down by proportion, so the distance to the subject is eased as a ratio
    out.at.set(go((k) => k.at.x), go((k) => k.at.y), go((k) => k.at.z)); const far = go((k) => k.eye.distanceTo(k.at), true), d = new THREE.Vector3(go((k) => (k.eye.x - k.at.x) / k.eye.distanceTo(k.at)), go((k) => (k.eye.y - k.at.y) / k.eye.distanceTo(k.at)), go((k) => (k.eye.z - k.at.z) / k.eye.distanceTo(k.at))).normalize();
    out.eye.copy(out.at).addScaledVector(d, far); out.up.set(go((k) => k.up.x), go((k) => k.up.y), go((k) => k.up.z)).normalize(); out.fov = go((k) => this.widen(k.fov, k.fit ?? .12)); out.blur = go((k) => k.blur); out.focus = go((k) => k.focus, true);
  }
  /** a slope that never overshoots */
  private tilt(a: number, b: number) { return a * b <= 0 ? 0 : 2 * a * b / (a + b); }
  widen(fov: number, fit: number) { const k = Math.max(1, 1.62 / this.aspect); return 2 * Math.atan(Math.tan(fov * Math.PI / 360) * Math.pow(k, fit)) * 180 / Math.PI; }

  /** Take whatever camera has been worked out, add a little of the visitor's hand, and hand it to the renderer. */
  shoot(s: Shot, near: number, sway: number) {
    const c = this.w.camera, f = s.eye.distanceTo(s.at), z = s.at.clone().sub(s.eye).normalize(), x = z.clone().cross(s.up).normalize(), y = x.clone().cross(z);
    c.position.copy(s.eye).addScaledVector(x, this.pointer.x * f * .07 * sway).addScaledVector(y, this.pointer.y * f * .05 * sway); c.up.copy(s.up); c.lookAt(s.at); c.fov = s.fov; c.near = near; c.aspect = this.aspect; c.updateProjectionMatrix(); c.projectionMatrix.elements[8] = -this.shift.x; c.projectionMatrix.elements[9] = -this.shift.y; c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); this.lens.focus = s.focus; this.lens.blur = s.blur;
  }

  /** @param t place on the timeline  @param time seconds, for things that never stop moving  @param pull how far back the string is drawn before it is let go */
  set(t: number, time: number, pull: number) {
    const { w, lens: l, now: s } = this, { stage, strings: { u: su }, dust, rigMats } = w, on = (a: number, b: number) => t >= a && t < b, sec = clock(t, this.cable.length * .1);
    const coil = on(AT.coil, AT.cable), valves = on(AT.valves, AT.vacuum), vacuum = on(AT.vacuum, AT.speaker), main = !coil && !valves && !vacuum; let near = .05;
    this.scene = coil ? this.coil.scene : valves ? this.valves.scene : vacuum ? this.vacuum.scene : w.scene;
    Object.assign(l, { exposure: 1, bloom: .5, streak: .22, vignette: .55, grain: .05, black: 0, split: .5, shutter: .5, sag: 0 }); l.lift.setRGB(0, 0, 0);
    stage.air.visible = main; dust.points.visible = main || valves; this.crowd.points.visible = main && t > 10.2; w.wet = main && (t < .75 || t > AT.cable);
    // strings
    su.uFilm.value = (t > .01 || !this.loose) && t < 11.3 ? 1 : 0; su.uT.value = Math.min(sec, T_COIL * 1.6); su.uPull.value = lerp(.2, .1, ease(2.3, 3.1, t)) * (this.loose ? lerp(1.5, 1, ease(.3, .8, t)) : pull * 1.5); su.uWay.value.set(0, lerp(-.86, -.3, ease(.36, .9, t)), lerp(.5, .95, ease(.36, .9, t))); su.uShake.value = t > 11.3 ? .02 * ease(11.45, 11.75, t) : 0; su.uHeat.value = 0;
    w.burst.u.uGo.value = t > .2 && t < AT.coil ? .05 + ease(.35, 1, t) * .22 + (t - 1) * .16 * +(t > 1) : 0; w.burst.u.uK.value = 1.2; w.burst.mesh.visible = this.loose && t > .2 && t < AT.coil;
    // filings
    const f = this.field; f.mesh.visible = on(2.3, AT.coil); f.u.uGrow.value = ease(2.45, 3.4, t) * 1.4; f.u.uKink.value = PICK - sec * WAVE * 10; f.u.uPull.value = 1; f.u.uTime.value = time; f.u.uPulse.value = lin(3.62, 4.12, t); f.u.uMag.value.copy(this.magnet);
    // the lamps on the guitar
    const close = ease(.25, .8, t) * (1 - ease(11.2, 11.9, t)), h = w.held.matrix.elements, aim = (o: THREE.SpotLight, x: number, y: number, z: number, k: number) => { o.position.set(x, y, z); o.target.position.set(h[12] + 1, h[13] + .6, h[14]); o.intensity = k; };
    aim(stage.key, -9, 30, 20, lerp(2.7, .34, close)); const behind = ease(10.2, 10.5, t) * (1 - ease(11.2, 11.6, t)); aim(stage.back, 16, 20, -14, lerp(3.2, 5.2, close) * (1 - .72 * behind)); aim(stage.side, -22, 12, -6, lerp(1.7, 4.2, close)); stage.wash.position.set(0, 13, -13); stage.wash.intensity = lerp(70, 0, close);
    w.scene.environmentIntensity = lerp(.4, .6, close); rigMats.u.uHeat.value = .5; rigMats.u.uDrive.value = 0; rigMats.u.uBeat.value = 0; for (const x of stage.lamps) x.power = 0; for (const b of stage.bulbs) b.on = 0; w.pipe.shells[0].power = 0; dust.u.uWaveK.value.y = 0; stage.beamU.uHaze.value = 1;
    dust.u.uTint.value.set('#ffd9c0'); stage.cloth.visible = !on(AT.speaker, 10.5); this.grit.mesh.visible = on(AT.speaker, 10.5); for (const c of stage.cones) c.position.z = C.z; stage.lamps.slice(10).forEach((x) => { x.power = main && t < 1 ? .05 : 0; });

    if (main && !on(AT.cable, AT.valves)) {
      this.place(t, s); const d = s.eye.distanceTo(s.at); near = clamp(d * .06, .0015, .5);
      dust.u.uMid.value.copy(s.at); dust.u.uBox.value = clamp(d * 3.4, .5, 46); dust.u.uSize.value = clamp(d * .0042, .0011, .028); dust.u.uK.value = lerp(.3, .4, close); dust.u.uDrift.value = t < .3 ? 1 : .35;
      if (t < AT.coil) l.black = ease(4.18, 4.3, t);
      if (this.flash > .01) { l.streak += .5 * this.flash; l.exposure = 1 + 1.1 * this.flash; }
    }
    if (on(AT.speaker, AT.end + 1)) {
      const push = ease(9.25, 9.9, t), out = lin(AT.air, AT.back, t), wave = out * (BACK + 1), after = ease(11.4, 11.6, t);
      stage.cones[0].position.z = C.z + .085 * push; for (const c of stage.cones.slice(1)) c.position.z = C.z + .085 * push; this.grit.u.uGo.value = ease(9.3, 10.2, t) * .8;
      l.black = 1 - ease(AT.speaker, 9.22, t); const from = ease(9.8, 10.25, t); stage.wash.position.set(C.x + .76 + from, C.y + 1.08 + from * .5, C.z + .97 + 6 * from); stage.wash.intensity = lerp(lerp(5, 90, from), 120, out); stage.wash.color.set('#ff6a34').lerp(new THREE.Color('#ff3a20'), from);
      if (t < 10.3) { const s2 = stage.side; s2.position.set(-12, 11, C.z + 2); s2.target.position.set(C.x, C.y, C.z); s2.intensity = 8 * (1 - from); stage.key.intensity *= from; }
      rigMats.u.uDrive.value = .35 * push * (1 - after * .5); rigMats.u.uHeat.value = .8;
      // the wave itself: a shell of squeezed air that bends the picture and shoves the dust along
      const sh = w.pipe.shells[0]; sh.at.copy(C); sh.radius = Math.max(.1, wave); sh.width = .5 + out * 1.1; sh.power = .05 * ease(10.2, 10.35, t) * (1 - ease(11.35, 11.6, t)); dust.u.uWave.value.set(C.x, C.y, C.z, wave); dust.u.uWaveK.value.set(1.6, 1.3 * ease(10.2, 10.35, t) * (1 - ease(11.4, 11.7, t)));
      dust.u.uK.value = .55; if (t > 9.9) { dust.u.uSize.value = .03; dust.u.uBox.value = 34; dust.u.uMid.value.set(0, 12, lerp(-16, 2, out)); }
      this.crowd.u.uK.value = ease(10.3, 10.7, t) * .8; const lift = ease(10.3, 11, t); stage.lamps.forEach((x, i) => { x.power = i < 10 ? .3 * lift : .1 * lift; x.color.set(i % 3 === 1 ? '#ffb27a' : '#ff2412'); x.aim.set(x.at.x * .35, 0, 6); x.spread = .05; });
      for (const b of stage.bulbs) b.on = .02 * lift; near = t < 9.7 ? .02 : .1;
    }
    if (on(AT.cable, AT.valves)) {
      const c = this.cable, k = lin(AT.cable, AT.valves - .06, t), a = lerp(.012, 1, k), back = lerp(.7, 2.1, ease(0, .2, k)) * (1 - .5 * ease(.88, 1, k)); c.pulse(a, 1.15);
      const at = (x: number) => { if (x >= 0) return c.curve.getPointAt(Math.min(1, x)); const p = c.curve.getPointAt(0); return p.addScaledVector(c.curve.getTangentAt(0), x * c.length); };
      const p = at(a), behind = at(a - back / c.length), ahead = at(Math.min(1, a + 2.6 / c.length)), dir = ahead.clone().sub(behind).normalize(), up = new THREE.Vector3(0, 1, 0), side = dir.clone().cross(Math.abs(dir.y) > .8 ? new THREE.Vector3(0, 0, 1) : up).normalize();
      s.eye.copy(behind).addScaledVector(side, .34 * Math.cos(k * 9)).add(new THREE.Vector3(0, lerp(.5, .62, k) * (1 - Math.abs(dir.y) * .9), Math.abs(dir.y) * 1.25)); s.eye.y = Math.max(.16, s.eye.y); s.at.copy(p).lerp(ahead, .7); s.up.set(Math.sin(k * 14) * .16, 1, Math.abs(dir.y) > .6 ? .25 : 0).normalize(); s.fov = this.widen(66 - 8 * k, .2); s.blur = .012; s.focus = s.eye.distanceTo(p); near = .03;
      l.shutter = 1.4; l.black = Math.max(1 - ease(AT.cable, AT.cable + .06, t), ease(AT.valves - .07, AT.valves, t)); dust.u.uMid.value.copy(s.eye); dust.u.uBox.value = 9; dust.u.uSize.value = .006; dust.u.uK.value = .5; stage.wash.position.set(0, 13, -13); stage.wash.intensity = 90; rigMats.u.uHeat.value = .8; for (const x of stage.lamps.slice(0, 10)) { x.power = .1; x.color.set('#ff2412'); }
    } else this.cable.pulse(-1, 0);
    if (coil) {
      const c = this.coil, k = lin(AT.coil, AT.cable, t), a = .02 + .8 * k, head = a + .055 + .05 * ease(.7, 1, k) + .012 * Math.sin(k * 20); c.u.uHead.value = head; c.u.uTime.value = time; c.path.getPointAt(Math.min(.99, head), c.glow.position); c.glow.intensity = 5;
      const d = c.path.getTangentAt(a); s.eye.copy(c.path.getPointAt(a)); s.at.copy(c.path.getPointAt(Math.min(1, a + .035))); s.up.set(Math.sin(k * 5), Math.cos(k * 5), 0).addScaledVector(d, -d.y * Math.cos(k * 5)).normalize(); s.fov = this.widen(74, .15); s.blur = .014; s.focus = 1.3; near = .02;
      l.black = 1 - ease(AT.coil, AT.coil + .12, t); if (k > .9) l.black = -ease(.92, 1, k); l.shutter = 1.2; l.streak = .12;
    }
    if (valves) {
      const k = lin(AT.valves, AT.vacuum, t), e = ease(0, 1, k), v = this.valves, b = Valves.BIG[1]; v.drive = ease(.25, .7, k) * .9; v.update(time); s.eye.set(lerp(-3.3, b.x + .16, e), lerp(.86, 1.27, ease(.1, .9, k)), lerp(1.7, .36, ease(.25, 1, k))); s.at.set(lerp(-.7, b.x, ease(.2, .9, k)), lerp(1.42, 1.27, k), lerp(.1, 0, k)); s.up.set(0, 1, 0); s.fov = this.widen(40, .3); s.focus = lerp(s.eye.distanceTo(Valves.BIG[0]), s.eye.distanceTo(b) - .06, ease(.2, .6, k)); s.blur = lerp(.022, .014, k); near = .02;
      l.black = 1 - ease(0, .1, k); if (k > .93) l.black = -ease(.94, 1, k) * .9; dust.u.uMid.value.copy(s.at); dust.u.uBox.value = 5; dust.u.uSize.value = .0035; dust.u.uK.value = .25; l.streak = .3;
    }
    if (vacuum) {
      const k = lin(AT.vacuum, AT.speaker, t), v = this.vacuum, turn = lerp(-.5, 1.7, k), r = lerp(8.4, 4.9, ease(0, .55, k)) - 1.2 * ease(.6, 1, k); s.eye.set(Math.sin(turn) * r, lerp(-6, 5.5, k), Math.cos(turn) * r); s.at.set(.2, s.eye.y + lerp(2.6, .4, k), 0); s.up.set(.12, 1, 0).normalize(); s.fov = this.widen(54, .2); s.focus = Math.max(1.2, r - 2.7); s.blur = .018; near = .05;
      const gate = clamp(lerp(.08, .95, ease(.18, .62, k)) + this.pointer.y * .25), flow = k * 5 + time * .035; v.update(time, flow, gate, w.pipe.height, s.fov, s.focus, s.blur); l.black = k < .1 ? -(1 - ease(0, .1, k)) * .9 : ease(.93, 1, k); l.bloom = .55; l.exposure = .85;
    }
    this.shoot(s, near, this.calm ? 0 : valves || vacuum || coil ? .8 : 1); Object.assign(this.crowd.u.uFocus, { value: l.focus }); this.crowd.u.uBlur.value = l.blur; this.crowd.u.uH.value = w.pipe.height; this.crowd.u.uProj.value = .5 / Math.tan(w.camera.fov * Math.PI / 360); this.crowd.u.uTime.value = time;
  }

  /** The pointer is a magnet: find where it touches the air just above the pickup. */
  hold(x: number, y: number, strong: boolean) {
    if (!strong) { this.magnet.w *= .9; return; }
    const c = this.w.camera, o = c.position.clone().applyMatrix4(this.w.toLocal), d = new THREE.Vector3(x, y, .5).unproject(c).applyMatrix4(this.w.toLocal).sub(o).normalize(), k = (.105 - o.z) / d.z; if (k > 0 && k < 2) { o.addScaledVector(d, k); this.magnet.set(o.x, o.y, o.z, Math.min(1.2, this.magnet.w + .06)); }
  }
}
