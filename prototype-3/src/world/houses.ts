import * as THREE from 'three';
import { paint, TURN } from '../gfx/shared';
import type { Plan } from './plan';

/** A house that can be any size: each corner knows which end of the box it belongs to, and how far from that end it sits. */
class Frame {
  p: number[] = []; c: number[] = []; n: number[] = []; k: number[] = []; i: number[] = [];
  /** ends are -1, 0 or 1 (0 is the middle, or the ground); offsets are metres */
  face(q: [number[], number[]][], n: number[], kind: number) { const at = this.p.length / 3; for (const [c, o] of q) { this.c.push(...c); this.p.push(...o); this.n.push(...n); this.k.push(kind); } this.i.push(at, at + 1, at + 2, at, at + 2, at + 3); }
  box(lo: [number[], number[]], hi: [number[], number[]], kinds: { side: number; top: number }, faces = 'xXzZY') {
    const g = (x: number, y: number, z: number): [number[], number[]] => [[x ? hi[0][0] : lo[0][0], y ? hi[0][1] : lo[0][1], z ? hi[0][2] : lo[0][2]], [x ? hi[1][0] : lo[1][0], y ? hi[1][1] : lo[1][1], z ? hi[1][2] : lo[1][2]]];
    if (faces.includes('Z')) this.face([g(0, 0, 1), g(1, 0, 1), g(1, 1, 1), g(0, 1, 1)], [0, 0, 1], kinds.side); if (faces.includes('z')) this.face([g(1, 0, 0), g(0, 0, 0), g(0, 1, 0), g(1, 1, 0)], [0, 0, -1], kinds.side); if (faces.includes('X')) this.face([g(1, 0, 1), g(1, 0, 0), g(1, 1, 0), g(1, 1, 1)], [1, 0, 0], kinds.side); if (faces.includes('x')) this.face([g(0, 0, 0), g(0, 0, 1), g(0, 1, 1), g(0, 1, 0)], [-1, 0, 0], kinds.side); if (faces.includes('Y')) this.face([g(0, 1, 1), g(1, 1, 1), g(1, 1, 0), g(0, 1, 0)], [0, 1, 0], kinds.top);
  }
}
const FLOOR = 3.2;
export class Houses {
  readonly group = new THREE.Group(); readonly u = { /** 0..1, how much of the town is dancing */ uParty: { value: 0 }, /** 0..1 for eight bands, bass first: the towers are a graphic equaliser */ uBands: { value: new Float32Array(8) }, uPulse: { value: new THREE.Vector4(0, 0, -1e3, 0) } };
  constructor(plan: Plan, reach = 1e9) {
    const h = plan.rows('houses'), near: number[] = [], rest: number[] = []; for (let i = 0; i < h.n; i++) { const o = i * 7, x = h.a[o] / 20, z = h.a[o + 1] / 20, f = Math.hypot((x - 170) / 1.5, z), row = [x, z, h.a[o + 2] / 1e4, (i * .61803) % 1, h.a[o + 4] / 200, h.a[o + 5] * FLOOR + .5, h.a[o + 3] / 200, h.a[o + 6]]; if (f > reach) continue; (f < 300 ? near : rest).push(...row); }
    const F = new Frame(), B = -1, T = 1; // walls, a parapet with a ledge, a stair room and a water tank on the roof
    F.box([[B, 0, B], [0, 0, 0]], [[T, T, T], [0, 0, 0]], { side: 0, top: 1 }); const w = .22, u = .85; F.box([[B, T, B], [-.08, -.12, -.08]], [[T, T, B], [.08, u, w]], { side: 2, top: 2 }); F.box([[B, T, T], [-.08, -.12, -w]], [[T, T, T], [.08, u, .08]], { side: 2, top: 2 }); F.box([[B, T, B], [-.08, -.12, w]], [[B, T, T], [w, u, -w]], { side: 2, top: 2 }, 'xXY'); F.box([[T, T, B], [-w, -.12, w]], [[T, T, T], [.08, u, -w]], { side: 2, top: 2 }, 'xXY');
    F.box([[B, T, B], [.5, 0, .6]], [[B, T, B], [3.3, 2.4, 3.0]], { side: 2, top: 3 }); const ring = 9; for (let i = 0; i < ring; i++) { const a = i / ring * 6.2832, b = (i + 1) / ring * 6.2832, r = .72, q = (t: number, y: number): [number[], number[]] => [[B, T, B], [1.7 + r * Math.cos(t), y, 1.8 + r * Math.sin(t)]]; F.face([q(b, 2.4), q(a, 2.4), q(a, 3.75), q(b, 3.75)], [Math.cos((a + b) / 2), .15, Math.sin((a + b) / 2)], 4); F.face([[[B, T, B], [1.7, 3.95, 1.8]], q(b, 3.75), q(a, 3.75), [[B, T, B], [1.7, 3.95, 1.8]]], [0, 1, 0], 4); }
    const S = new Frame(); S.box([[B, 0, B], [0, 0, 0]], [[T, T, T], [0, .8, 0]], { side: 0, top: 1 }); const mat = paint('houses', VERT, FRAG, this.u);
    for (const [f, rows] of [[F, near], [S, rest]] as const) { if (!rows.length) continue; const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(f.p, 3)); g.setAttribute('end', new THREE.Float32BufferAttribute(f.c, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(f.n, 3)); g.setAttribute('kind', new THREE.Float32BufferAttribute(f.k, 1)); g.setIndex(f.i); const b = new THREE.InstancedInterleavedBuffer(new Float32Array(rows), 8, 1); g.setAttribute('iA', new THREE.InterleavedBufferAttribute(b, 4, 0)); g.setAttribute('iB', new THREE.InterleavedBufferAttribute(b, 4, 4)); g.instanceCount = rows.length / 8; const m = new THREE.Mesh(g, mat); m.frustumCulled = false; this.group.add(m); }
  }
}
const VERT = /* glsl */ `in vec3 position, end, normal; in float kind; in vec4 iA, iB; uniform vec3 uEye; uniform float uBands[8]; out vec3 vP, vL, vV; flat out vec3 vN, vF; flat out vec4 vS; flat out float vK, vBar; ${TURN}
  float h11(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
  void main(){ vec3 half_ = vec3(iB.x, iB.y, iB.z), p = end * half_ + position, e = uEye - vec3(iA.x, 0., iA.y); e.xz = turn(e.xz, -iA.z); vL = p; vV = p - e; vF = normal; vS = vec4(iA.w, iB); vK = kind; vBar = uBands[int(h11(iA.w * 531.) * 7.99)];
    p.xz = turn(p.xz, iA.z) + iA.xy; vec3 n = normal; n.xz = turn(n.xz, iA.z); vN = n; vP = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`;
const FRAG = /* glsl */ `in vec3 vP, vL, vV; flat in vec3 vN, vF; flat in vec4 vS; flat in float vK, vBar; uniform float uParty; uniform vec4 uPulse;
  vec3 hue3(float h){ return clamp(abs(fract(h + vec3(0., .667, .333)) * 6. - 3.) - 1., 0., 1.); }
  vec3 wall(float s){ float h = h11(s * 97.); return h < .16 ? vec3(.62, .52, .34) : h < .3 ? vec3(.60, .40, .34) : h < .42 ? vec3(.40, .52, .46) : h < .55 ? vec3(.62, .59, .53) : h < .66 ? vec3(.36, .44, .56) : h < .76 ? vec3(.58, .32, .22) : h < .88 ? vec3(.50, .47, .45) : vec3(.48, .38, .52); }
  vec3 bulb(float r){ return r < .5 ? vec3(1., .60, .26) : r < .78 ? vec3(.72, .92, 1.) : r < .9 ? vec3(1., .82, .55) : vec3(.55, 1., .72); }
  /** What is behind a pane: a box of a room with a lamp in it. p is where you look in (from the middle of the floor), d which way, z going inwards. */
  vec3 room(vec2 p, vec3 d, float half_, float deep, float s, bool shop){
    vec3 k = vec3(((d.x > 0. ? half_ : -half_) - p.x) / d.x, ((d.y > 0. ? 2.9 : .04) - p.y) / d.y, deep / d.z); float t = min(min(k.x, k.y), k.z); vec3 h = vec3(p, 0.) + d * t, paint = mix(vec3(.72, .68, .60), hue3(h11(s * 3.1)), .28), c = paint * .8;
    if (t == k.z) { if (shop) { vec2 g = vec2(h.x / .16, h.y / .40), id = floor(g), f = fract(g); float q = h21(id + s * 57.); c = mix(paint * .30, mix(hue3(q), vec3(1.), .25) * (.35 + .65 * h21(id + 3.)), step(.10, f.x) * step(f.y, .30 + .55 * h21(id + 9.)) * step(f.y, .88)); } else { vec2 q = h.xy - vec2((h11(s * 9.) - .5) * half_, 1.75); c = max(abs(q.x) * .8, abs(q.y)) < .30 ? hue3(h11(s * 21.)) * .5 + .1 : paint * .8; } }
    else if (t == k.y) c = d.y > 0. ? vec3(.8) + 7. * step(abs(h.x), min(.55, half_ * .6)) * step(abs(h.z - deep * .45), .09) : vec3(.20, .15, .12);
    vec3 l = h - vec3(0., 2.7, deep * .45); c *= .22 + 1.35 / (1. + dot(l, l) * .75);
    float a = (shop ? .95 : 1.5) / d.z; vec2 q = p + d.xy * a - vec2((h11(s * 41.) - .5) * half_ * 1.3, 0.); if (a < t && h11(s * 77.) < (shop ? .8 : .35)) { float body = max(abs(q.x) - .20 + .07 * smoothstep(.9, 1.45, q.y), q.y - 1.38), head = length((q - vec2(0., 1.56)) * vec2(1.15, 1.)) - .125; if (min(body, head) < 0.) c = head < body ? vec3(.10, .055, .035) : mix(hue3(h11(s * 13.)), vec3(.7), .35) * .30; }
    if (shop) { a = .42 / d.z; q = p + d.xy * a; if (a < t && q.y < .92 && abs(q.x) < half_ * .72) c = mix(hue3(h11(s * 61.)), vec3(.6), .4) * (q.y > .86 ? .9 : .22 + .10 * step(.5, fract(q.x * 2.))); } return c; }
  void main(){ float lamp_ = uLamp * uTown, s = vS.x, hi = vS.z; int k = int(vK + .5); vec3 n = normalize(vN), alb = wall(s), glow = vec3(0.); float rough = .85, shut = .55 + .45 * smoothstep(0., 7., vP.y), fw = length(fwidth(vL)); bool tower = hi > 28.;
    if (k == 1) alb = mix(vec3(.17, .16, .155), h11(s * 31.) < .3 ? vec3(.26, .10, .065) : h11(s * 31.) < .42 ? vec3(.10, .16, .20) : vec3(.23, .22, .20), .8) * (.7 + .5 * fbm(vL.xz * .6 + s * 50.));
    if (k == 1 || k == 3) { // a bulb by the stairs, washing lines, now and then a party
      vec2 q = vL.xz + vec2(vS.y, vS.w); float who = h11(s * 131.), d = length((q - vec2(3.9, 2.6)) * vec2(1., .8)); vec3 tint = who < .36 ? vec3(1., .54, .20) : who < .44 ? vec3(.62, .86, 1.) : who < .49 ? hue3(h11(s * 7.7)) : vec3(0.); glow += tint * lamp_ * (.32 * exp(-d * d * .11) + .05 * exp(-d * .22)); if (who > .5 && who < .545) { vec2 g = fract(q / 1.4) - .5; glow += hue3(h21(floor(q / 1.4) + s)) * smoothstep(.34, .0, length(g)) * lamp_ * (.35 + .65 * step(.4, h21(floor(q / 1.4) + floor(uBeat)))) * .9; } }
    if (k == 2) alb *= .82; else if (k == 3) alb = vec3(.18, .17, .16); else if (k == 4) alb = h11(s * 11.) < .7 ? vec3(.016) : vec3(.10, .17, .30);
    else if (k == 0 && vL.y < hi - .3) {
      float u = vF.z != 0. ? vL.x * vF.z : -vL.z * vF.x, wide = vF.z != 0. ? vS.y : vS.w, side = vF.z != 0. ? (vF.z > 0. ? 1. : 2.) : (vF.x > 0. ? 3. : 4.), fl = floor(vL.y / 3.2), y = vL.y - fl * 3.2; float count = max(1., floor(wide * 2. / 2.7)), cell = wide * 2. / count, c = floor((u + wide) / cell), x = (u + wide) - (c + .5) * cell; float r = h21(vec2(c + side * 31., fl + s * 191.)), r2 = h21(vec2(c + side * 17. + 5., fl * 3. + s * 77.)), id = r * 7.3 + r2 * 3.1;
      vec3 d = vec3(vF.z != 0. ? vV.x * vF.z : -vV.z * vF.x, vV.y, -dot(vV, vF)); d.z = max(d.z, 1e-3); d.xy += 1e-4; float blur = smoothstep(.06, .30, fw);
      bool shop = fl < .5 && vF.x < 0.;                      // the front looks at the street
      float win = shop ? smoothstep(cell * .5 - .12 + fw, cell * .5 - .12 - fw, abs(x)) * smoothstep(-fw, fw, 2.35 - y) : tower ? smoothstep(cell * .5 - .16 + fw, cell * .5 - .16 - fw, abs(x)) * smoothstep(1.15 + fw, 1.15 - fw, abs(y - 1.7)) : smoothstep(.62 + fw, .62 - fw, abs(x)) * smoothstep(.68 + fw, .68 - fw, abs(y - 1.75));
      float ledge = smoothstep(.10 + fw, .10 - fw, abs(y - 2.72)); alb = mix(alb, alb * .55, ledge * .7); alb *= .82 + .3 * fbm(vec2(u, vL.y) * .5 + s * 40.); alb *= mix(1., .72, smoothstep(.0, .9, fbm(vec2(u * 2.2, vL.y * .22) + s * 9.)));
      glow += alb * vec3(1., .50, .19) * lamp_ * .10 * exp(-vL.y * .28);                      // the street, from below
      float on = step(shop ? .30 : tower ? .62 : .60, r), power = (.45 + .75 * h11(r * 57.)) * (shop ? 1.15 : tower ? .55 : .85); vec3 lamp = shop && r2 > .8 ? mix(hue3(r2 * 9.), vec3(1.), .3) : bulb(shop ? r2 * .92 : r2), in_ = lamp * .52;
      if (blur < 1.) { vec3 a = room(vec2(x, y), d, cell * .5 - .05, shop ? 2.6 : 3.4, id, shop); if (!shop && r2 * 7.7 - floor(r2 * 7.7) < .42) a = vec3(.42 + .13 * sin(x * 34. + 2. * sin(x * 9.))); in_ = mix(lamp * a, in_, blur); }
      if (!shop && !tower) { float bar = min(abs(x), abs(y - 1.95)); win *= mix(smoothstep(.022, .022 + fw, bar), 1., blur); }
      glow += in_ * on * win * power * lamp_; alb = mix(alb, vec3(.03, .035, .045), win); rough = mix(rough, .15, win);
      if (shop) { // shut for the day: a painted roller shutter. Above every one a board with something written on it
        float ribs = .72 + .28 * sin(y * 46.) * (1. - blur); if (on < .5) { alb = mix(alb, mix(hue3(r2 * 5.), vec3(.5), .55) * .42 * ribs, win); rough = mix(rough, .6, win); glow += win * vec3(1., .7, .4) * .09 * exp(-pow(y - 2.3, 2.) * 1.4 - x * x * .5) * lamp_; }
        float sy = (y - 2.45) / .70, board = step(0., sy) * step(sy, 1.), hu = h21(vec2(c, s * 61.)); vec2 g = vec2((x + cell * .5) / .062, sy * 9.); float inked = step(3., g.x) * step((cell * .5 + x) / cell, .93) * step(1.5, g.y) * step(g.y, 7.5) * step(1., mod(floor(g.x), 5.)) * step(.42, h21(floor(vec2(g.x, g.y)) + hu * 90.)); inked = mix(inked, .32, blur); vec3 ground_ = mix(hue3(hu), vec3(.9), .1) * .42, ink = hu * 7. - floor(hu * 7.) < .5 ? vec3(1., .93, .75) : vec3(1., .85, .2); alb = mix(alb, mix(ground_, ink * .8, inked), board); glow += mix(ground_ * .55, ink * .9, inked) * board * lamp_ * step(.38, r2); }
      // when the town joins in: a ring runs outwards through the windows, they wink on the beat, and the towers show what they hear
      float ripple = uPulse.w * exp(-pow((distance(vP.xz, uPulse.xy) - uPulse.z) / 16., 2.)); glow += lamp * win * (ripple * 2. + uParty * .7 * step(.55, h21(vec2(c * 3. + side, fl + floor(uBeat) * 7. + s * 90.))) * (tower ? 0. : 1.));
      if (tower) { float g_ = floor(fl / 3.), f = (g_ * 3. + 1.) * 3.2 / hi, bar = step(.5, mod(fl, 3.)), up = smoothstep(-.015, .015, vBar - f); vec3 eq = f < .52 ? vec3(.10, .95, .42) : f < .78 ? vec3(1., .60, .08) : vec3(1., .10, .05); glow = mix(glow, (eq * .85 + .10) * win * bar * (.03 + .95 * up) * (.8 + .4 * h11(r * 31.)), uParty); }
    }
    vec3 c = lit(alb, rough, 0., shut, n, vP) + glow; o = vec4(air(c, vP), 1.); }`;
