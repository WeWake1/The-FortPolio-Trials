import * as THREE from 'three';
import { paint } from '../gfx/shared';
import type { Model } from './models';
import { Blocks, geometry, solid, type Shape } from './solid';
import { ROW, type Traffic } from './traffic';

const PLACE = 'vec4 w_ = modelMatrix * vec4(p, 1.); p = w_.xyz; n = normalize(mat3(modelMatrix) * n);';
/** One thing that is not a vehicle, free to move about. */
export class Prop {
  readonly group = new THREE.Group(); readonly u = { uC: { value: new THREE.Color(1, 1, 1) }, uSeed: { value: .5 }, uD: { value: new THREE.Vector4() } }; private levels: THREE.Mesh[];
  constructor(shapes: Shape[], readonly near = 26, side: THREE.Side = THREE.FrontSide) { const m = solid({ head: '', place: PLACE, takes: 'uniform vec3 uC; uniform float uSeed; uniform vec4 uD;', color: 'uC', seed: 'uSeed', lamps: 'uD' }, this.u, { side }); this.levels = shapes.map((s) => new THREE.Mesh(geometry(s), m)); for (const l of this.levels) l.frustumCulled = false; this.group.add(...this.levels); this.pick(0); }
  pick(d: number) { const k = d > this.near ? this.levels.length - 1 : 0; this.levels.forEach((l, i) => (l.visible = i === k)); }
}

const S = new THREE.Matrix4(), M = new THREE.Matrix4();
/** where a vehicle is, hop and lean included, as the graphics card works it out */
export function seat(t: Traffic, i: number, out: THREE.Matrix4) {
  const r = t.rows, o = i * ROW, a = r[o + 4], b = r[o + 5]; out.makeTranslation(r[o], r[o + 1], r[o + 2]).multiply(M.makeRotationY(-r[o + 3]));
  out.multiply(S.makeTranslation(0, .3, 0)).multiply(M.makeRotationX(b)).multiply(S.makeTranslation(0, .1, 0)).multiply(M.makeRotationZ(a)).multiply(S.makeTranslation(0, r[o + 7] - .4, 0)); return out;
}

/** The traffic policeman. He has two jobs today. Angles in radians; an arm at rest hangs down, `up` lifts it, `out` swings it away from the body, `bend` folds the elbow. */
export class Conductor {
  readonly root = new THREE.Group(); private props: Prop[] = []; readonly arms = [1, -1].map((side) => { const shoulder = new THREE.Group(), upper = new THREE.Group(), elbow = new THREE.Group(); shoulder.position.set(.004, 1.385, .195 * side); elbow.position.x = .26; upper.add(elbow); shoulder.add(upper); return { side, shoulder, upper, elbow, up: .1, out: .12, bend: .15, turn: 0 }; });
  readonly body = new THREE.Group(); readonly baton: THREE.Group; readonly whistle: THREE.Group; lean = 0; twist = 0; bob = 0;
  constructor(m: Map<string, Model[]>) {
    const add = (n: string, to: THREE.Object3D) => { const p = new Prop(m.get(n)!, 22); this.props.push(p); to.add(p.group); return p.group; }; add('cop', this.body); for (const a of this.arms) { add('upper', a.upper); const f = add('fore', a.elbow); if (a.side < 0) f.rotation.x = Math.PI; this.body.add(a.shoulder); }
    this.baton = add('baton', this.arms[0].elbow); this.baton.position.set(.275, .01, -.01); this.baton.rotation.z = .25; this.root.add(this.body);
    { const s = new Blocks().turned([[0, -.013], [.019, -.013], [.0215, -.009], [.0215, .009], [.019, .013], [0, .013]], 0, 0, 'chrome', 16).box(-.056, -.004, -.0085, .0085, .006, .0205, 'chrome', { bottom: true }).box(-.004, .010, -.0088, .0088, .0150, .0225, 'dark', { bottom: true }).shape(), p = new Prop([s], 1e9); this.whistle = p.group; this.whistle.rotation.x = -Math.PI / 2; this.whistle.position.set(.186, 1.598, 0); this.whistle.visible = false; this.body.add(this.whistle); }
  }
  update(eye: THREE.Vector3) {
    this.body.rotation.set(0, this.twist, -this.lean); this.body.position.y = this.bob; const d = eye.distanceTo(this.root.position); for (const p of this.props) p.pick(d);
    // hanging down is -y; lifting forwards turns about z, lifting sideways about x
    for (const a of this.arms) { a.shoulder.rotation.set(-a.out * a.side, 0, 0, 'XYZ'); a.upper.rotation.set(0, a.turn * a.side, -Math.PI / 2 + a.up, 'YZX'); a.elbow.rotation.set(0, 0, a.bend); }
    this.root.updateMatrixWorld(true);
  }
}

/** Digits in seven strokes: top, two sides, middle, two sides, bottom. */
export const SEGMENTS: Record<string, string> = { 0: '1110111', 1: '0010010', 2: '1011101', 3: '1011011', 4: '0111010', 5: '1101011', 6: '1101111', 7: '1010010', 8: '1111111', 9: '1111011', '-': '0001000' };
/** Lights made of little lamps: a lens of the signal, or the board that counts down. */
const DOTS = /* glsl */ `in vec2 vU; in vec3 vP; uniform vec3 uTint; uniform float uOn, uKind; uniform sampler2D uFace; uniform vec2 uGrid;
  void main(){ vec2 q = vU * uGrid, id = floor(q), c = fract(q) - .5; vec2 fw = fwidth(q); float far_ = clamp(max(fw.x, fw.y) * 1.4 - .15, 0., 1.), d = length(c), lamp = mix(smoothstep(.40, .28, d) * 1.75, .62, far_), core = exp(-d * d * 26.) * (1. - far_); vec2 m = (id + .5) / uGrid; float on, edge = 1.;
    if (uKind < .5) { float r = length(m - .5) * 2.; edge = step(r, .97); on = uOn * edge * (.86 + .14 * h21(id)); if (length(vU - .5) > .5) discard; } else on = textureLod(uFace, m, 0.).r * uOn;
    vec3 base = vec3(.012, .012, .014) + .03 * uTint * edge * lamp; vec3 v = normalize(uEye - vP); o = vec4(air(base * (skyOn(-vec3(1., 0., 0.)) + .25) * 2. + (uTint * lamp + vec3(1.) * core * .5) * on, vP), 1.); }`;
export class Signal {
  readonly group = new THREE.Group(); readonly case_: Prop; readonly red; readonly amber; readonly green; readonly board; private face: THREE.CanvasTexture; private pen: CanvasRenderingContext2D; private said = ''; private dead = { value: null as THREE.Texture | null };
  constructor(m: Map<string, Model[]>) {
    this.case_ = new Prop(m.get('signal')!, 60); this.group.add(this.case_.group); const c = document.createElement('canvas'); c.width = 44; c.height = 24; this.pen = c.getContext('2d', { willReadFrequently: true })!; this.face = new THREE.CanvasTexture(c); this.face.magFilter = this.face.minFilter = THREE.NearestFilter; this.face.generateMipmaps = false; this.face.flipY = false;
    const make = (y: number, w: number, h: number, tint: [number, number, number], kind: number, grid: [number, number]) => { const g = new THREE.PlaneGeometry(w, h); g.rotateY(-Math.PI / 2); const uv = g.getAttribute('uv'); for (let i = 0; i < 4; i++) uv.setY(i, 1 - uv.getY(i)); const u = { uTint: { value: new THREE.Vector3(...tint) }, uOn: { value: 0 }, uKind: { value: kind }, uGrid: { value: new THREE.Vector2(...grid) }, uFace: kind ? { value: this.face as THREE.Texture | null } : this.dead }; const q = new THREE.Mesh(g, paint('leds', 'in vec3 position; in vec2 uv; out vec2 vU; out vec3 vP; void main(){ vU = uv; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }', DOTS, u)); q.position.set(-.955, y, 0); q.frustumCulled = false; this.group.add(q); return u; };
    this.red = make(.56, .45, .45, [9, .22, .10], 0, [17, 17]); this.amber = make(0, .45, .45, [8, 2.6, .12], 0, [17, 17]); this.green = make(-.56, .45, .45, [.25, 6.5, 1.9], 0, [17, 17]); this.board = make(-1.27, 1.10, .60, [9, .24, .10], 1, [44, 24]); this.board.uOn.value = 1;
  }
  /** three digits, or anything else that short */
  say(s: string) { if (s === this.said) return; this.said = s; const g = this.pen; g.fillStyle = '#000'; g.fillRect(0, 0, 44, 24); g.fillStyle = '#fff'; const n = s.length, w = 10, gap = 4, x0 = Math.round((44 - n * w - (n - 1) * gap) / 2);
    [...s].forEach((c, i) => { const p = SEGMENTS[c]; if (!p) return; const x = x0 + i * (w + gap), y = 2, h = 20, t = 3, H = h / 2; const seg = [[1, 0, w - 2, t], [0, 1, t, H - 1], [w - t, 1, t, H - 1], [1, H - 1, w - 2, t - 1], [0, H, t, H - 1], [w - t, H, t, H - 1], [1, h - t, w - 2, t]]; seg.forEach((q, k) => p[k] === '1' && g.fillRect(x + q[0], y + q[1], q[2], q[3])); }); this.face.needsUpdate = true; }
}

/** The cow. Her head is separate, because the bell is. */
export class Cow {
  readonly root = new THREE.Group(); readonly head = new THREE.Group(); private a: Prop; private b: Prop; nod = 0; shake = 0;
  constructor(m: Map<string, Model[]>) { this.a = new Prop(m.get('cow')!, 24); this.b = new Prop(m.get('cowhead')!, 24); this.head.position.set(.90, 1.24, 0); this.head.add(this.b.group); this.root.add(this.a.group, this.head); }
  update(eye: THREE.Vector3) { const d = eye.distanceTo(this.root.position); this.a.pick(d); this.b.pick(d); this.head.rotation.set(this.shake * .8, this.shake * .5, -.12 - this.nod, 'YZX'); this.root.updateMatrixWorld(true); }
}
