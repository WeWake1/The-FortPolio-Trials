import * as THREE from 'three';
import { paint, TURN } from '../gfx/shared';
import { SEEN } from '../gfx/pipeline';
import { dice, type Plan } from './plan';
import { Blocks, geometry, solid, type Shape } from './solid';

/** One row per vehicle, exactly as the graphics card reads it. */
export const ROW = 16, X = 0, Y = 1, Z = 2, YAW = 3, PITCH = 4, ROLL = 5, SEED = 6, LIFT = 7, R = 8, TINT = 11, BRAKE = 12, HEAD = 13, LEFT = 14, RIGHT = 15;
export type Kind = 'auto' | 'hatch' | 'sedan' | 'suv' | 'bus' | 'truck' | 'scooter' | 'bike';
export const KINDS: Kind[] = ['auto', 'hatch', 'sedan', 'suv', 'bus', 'truck', 'scooter', 'bike'];
/** where the lamps sit: back (x, height, half apart, radius), then front */
const TAIL: Record<Kind, number[]> = { auto: [-1.40, .665, .515, .06], hatch: [-1.79, .71, .617, .085], sedan: [-2.045, .665, .557, .07], suv: [-2.07, .885, .72, .08], bus: [-5.14, 1.02, 1.06, .085], truck: [-3.87, .845, .93, .075], scooter: [-.87, .70, .0, .06], bike: [-.985, .735, .0, .052] };
const NOSE: Record<Kind, number[]> = { auto: [1.37, .755, .0, .085], hatch: [1.77, .625, .51, .09], sedan: [1.975, .715, .565, .118], suv: [2.04, .82, .60, .115], bus: [5.14, .74, .92, .11], truck: [3.80, 1.0, .90, .12], scooter: [.625, .975, .0, .07], bike: [.63, .955, .0, .095] };
const COLORS: Record<Kind, [string, number][]> = {
  auto: [['#0a6a3a', 8], ['#131514', 2]], hatch: [['#e8e6e0', 7], ['#a9adb1', 4], ['#a5121b', 3], ['#1d4f8f', 2], ['#5a5e63', 3], ['#c9a227', 1], ['#74201f', 1], ['#1b1c1f', 2]], sedan: [['#eceae4', 9], ['#b4b7ba', 3], ['#23262b', 3], ['#6b1a22', 1], ['#8b7e6a', 1]],
  suv: [['#e9e7e1', 6], ['#191b1e', 3], ['#5d6268', 3], ['#7a1c1c', 1], ['#33503a', 1], ['#8a4a1f', 1]], bus: [['#1f62b0', 5], ['#b3202a', 3], ['#2f7d4f', 2]], truck: [['#d8681c', 4], ['#a83a1e', 2], ['#1d5a97', 2], ['#caa12a', 2], ['#2c6b50', 1]],
  scooter: [['#1d3f78', 2], ['#8b1420', 3], ['#d8d6d0', 3], ['#2b2d31', 3], ['#1f8a86', 1], ['#c27a16', 1], ['#6e6f74', 2]], bike: [['#111214', 5], ['#7c0f16', 3], ['#1b3c74', 1], ['#4a5a3a', 1], ['#8a8d92', 1]],
};

/** What each looks like when it is a few millimetres long on the screen. */
function far(k: Kind): Shape {
  const b = new Blocks(), car = (l: number, w: number, belt: number, roof: number, a: number, z: number, hood: number) => { const h = l / 2, s = w / 2; b.box(-h, h, .24, belt, -s, s, 'paint', { front: .1, back: .06, side: .05, foot: .35 }).box(a, z, belt, roof, -s + .06, s - .06, 'glass', { front: hood, back: .32, side: .16, top: 'paint', foot: .9 }); };
  const ends = () => { const t = TAIL[k], n = NOSE[k]; for (const s of t[2] ? [-1, 1] : [0]) b.box(t[0] - .03, t[0] + .1, t[1] - .09, t[1] + .09, s * t[2] - .14, s * t[2] + .14, 'tail', { open: 1, foot: 1 }); for (const s of n[2] ? [-1, 1] : [0]) b.box(n[0] - .1, n[0] + .03, n[1] - .09, n[1] + .09, s * n[2] - .15, s * n[2] + .15, 'head', { open: 1, foot: 1 }); };
  if (k === 'auto') b.box(-1.34, .7, .22, .82, -.66, .66, 'paint', { back: .06, foot: .35 }).box(.7, 1.36, .3, .9, -.42, .42, 'paint', { front: .22, side: .1 }).box(-1.26, .72, .82, 1.36, -.6, .6, 'dark', { back: .1, side: .02, foot: .8 }).box(-1.24, .86, 1.36, 1.72, -.64, .64, 'yellow', { front: .2, back: .2, side: .14 });
  else if (k === 'hatch') car(3.56, 1.6, .86, 1.46, -1.74, .92, .62); else if (k === 'sedan') { car(4.1, 1.68, .86, 1.44, -1.5, 1.06, .68); } else if (k === 'suv') car(4.26, 1.76, 1.04, 1.8, -2.1, 1.0, .42);
  else if (k === 'bus') b.box(-5.1, 5.1, .34, 1.3, -1.24, 1.24, 'paint', { foot: .4 }).box(-5.08, 5.08, 1.3, 2.35, -1.21, 1.21, 'glass', { foot: .95 }).box(-5.1, 5.1, 2.35, 3.0, -1.24, 1.24, 'paint2', { side: .16, front: .1, back: .1 }).box(-3.6, -1.2, 3.0, 3.18, -.7, .7, 'concrete', { side: .1 });
  else if (k === 'truck') b.box(1.9, 3.78, .5, 2.5, -1.16, 1.16, 'paint', { front: .12, side: .08, foot: .4 }).box(2.1, 3.82, 1.42, 2.1, -1.0, 1.0, 'glass').box(-3.8, 1.72, .92, 2.2, -1.2, 1.2, 'paint', { foot: .5, top: 'dark' }).box(-3.8, 1.72, 2.2, 2.28, -1.2, -1.06, 'wood').box(-3.8, 1.72, 2.2, 2.28, 1.06, 1.2, 'wood').box(-3.4, 1.3, 2.05, 2.62, -1.0, 1.0, 'wood', { side: .1, open: .9 }).box(-3.7, 1.9, .5, .92, -.9, .9, 'dark');
  else { const w = k === 'bike' ? .13 : .2; b.box(-.86, .55, .42, .8, -w, w, 'paint', { front: .2, back: .1, foot: .6 }).box(-.9, -.36, .04, .58, -.07, .07, 'tyre').box(.42, .94, .04, .58, -.07, .07, 'tyre').box(.42, .58, .6, 1.02, -.24, .24, 'trim', { side: .1 }).box(-.42, -.02, .78, 1.32, -.21, .21, 'cloth', { front: .08, side: .05, foot: .8 }).box(-.3, .3, .62, .86, -.2, .2, 'cloth2', { foot: .7 }).box(-.3, .0, 1.32, 1.62, -.13, .13, 'helmet', { front: .05, back: .05, side: .04 }); }
  ends(); return b.shape();
}

const PLACE = /* glsl */ `if (att.z < .5) { float a = iB.x, b = iB.y; p.y += iB.w; p.xy = vec2(p.x * cos(a) - (p.y - .4) * sin(a), .4 + p.x * sin(a) + (p.y - .4) * cos(a)); p.yz = vec2(.3 + (p.y - .3) * cos(b) - p.z * sin(b), (p.y - .3) * sin(b) + p.z * cos(b)); n.xy = turn(n.xy, a); n.yz = turn(n.yz, b); }
  p.xz = turn(p.xz, iA.w) + iA.xz; p.y += iA.y; n.xz = turn(n.xz, iA.w); if (uBye > .5 && m == 28 && vU.x < .5 && vU.y < .2083) vU.x += .5;`;

export class Traffic {
  readonly n: number; readonly type: Uint8Array; readonly white: Uint8Array; readonly lane: Uint8Array; readonly turnNo: Int16Array; readonly home: Float32Array; readonly rows: Float32Array; readonly len: Float32Array; readonly wide: Float32Array;
  readonly group = new THREE.Group(); readonly lamps: THREE.Mesh; readonly spill: THREE.Mesh; /** the way each lamp has come since the last frame. Speed travels in the place of the left indicator, below zero */ readonly trails: THREE.Mesh; readonly mat: THREE.RawShaderMaterial; readonly u = { /** 1 once it is time for lorries to say goodbye */ uBye: { value: 0 } };
  private all: THREE.InstancedInterleavedBuffer; private sets: { kind: number; level: number; mesh: THREE.Mesh; buf: THREE.InstancedInterleavedBuffer; geo: THREE.InstancedBufferGeometry; /** the next plainer one, for the same vehicles */ plain?: THREE.InstancedBufferGeometry; n: number }[] = [];
  /** smallest height in pixels at which each finer model takes over */
  cut = [230, 34];

  constructor(plan: Plan, shapes: Partial<Record<Kind, Shape[]>> = {}, share = 1) {
    const j = plan.rows('jam'), roll = dice(7), keep: number[] = [], named = new Set(Object.values(plan.d.named)); for (let i = 0; i < j.n; i++) if (share >= 1 || named.has(i) || (j.a[i * 7] < 6 ? roll() < share + .25 : roll() < share)) keep.push(i);
    const n = this.n = keep.length; this.type = new Uint8Array(n); this.white = new Uint8Array(n); this.lane = new Uint8Array(n); this.turnNo = new Int16Array(n); this.home = new Float32Array(n * 3); this.rows = new Float32Array(n * ROW); this.len = new Float32Array(n); this.wide = new Float32Array(n);
    const pick = (l: [string, number][], r: number) => { let t = r * l.reduce((a, b) => a + b[1], 0); for (const [c, w] of l) if ((t -= w) <= 0) return c; return l[0][0]; }, c = new THREE.Color(), D = dice(99);
    keep.forEach((s, i) => { const a = j.a, o = s * 7, k = KINDS[a[o]]; this.type[i] = a[o]; this.home.set([a[o + 1] / 150, a[o + 2] / 150, a[o + 3] / 1e4], i * 3); this.white[i] = a[o + 4]; this.lane[i] = a[o + 5]; this.turnNo[i] = a[o + 6]; [this.len[i], this.wide[i]] = plan.d.size[k]; c.set(pick(COLORS[k], D())).multiplyScalar(.82 + .3 * D()); const r = this.rows; r.set([this.home[i * 3], 0, this.home[i * 3 + 1], this.home[i * 3 + 2], 0, 0, D() * 100, 0, c.r, c.g, c.b, D(), 1, 0, 0, 0], i * ROW); });
    for (const [name, s] of Object.entries(plan.d.named)) { const i = keep.indexOf(s); if (i >= 0) { this.named.set(name, i); this.stars.add(i); } }
    // whoever has found the pothole stands where it can be seen past the lorry, and is the only sky-blue car in town
    { const p = this.named.get('pothole'), at = [111.2, -6.5], h = this.home; if (p !== undefined) { let b = -1; for (let i = 0; i < n; i++) if (i !== p && Math.hypot(h[i * 3] - at[0], h[i * 3 + 1] - at[1]) < 1.6) b = i; if (b >= 0) { h[b * 3] = h[p * 3]; h[b * 3 + 1] = h[p * 3 + 1]; h[b * 3 + 2] = 0; } h.set([at[0], at[1], 0], p * 3); for (const i of [p, b]) if (i >= 0) { this.rows[i * ROW] = h[i * 3]; this.rows[i * ROW + 2] = h[i * 3 + 1]; this.rows[i * ROW + 3] = h[i * 3 + 2]; } c.set('#3f9fe0'); this.rows.set([c.r, c.g, c.b], p * ROW + 8); } }
    this.mat = solid({ head: `uniform float uBye; in vec4 iA, iB, iC, iD; flat out vec3 vC; flat out float vSeed; flat out vec4 vD;`, place: `${PLACE} vC = iC.rgb; vSeed = iB.z; vD = max(iD, 0.);`, takes: 'flat in vec3 vC; flat in float vSeed; flat in vec4 vD;', color: 'vC', seed: 'vSeed', lamps: 'vD' }, this.u);
    const count = new Array(8).fill(0); for (const t of this.type) count[t]++;
    KINDS.forEach((k, t) => { const own = shapes[k] ?? [], levels = [own[0], own[1], own[2] ?? far(k)]; levels.forEach((s, level) => { if (!s || !count[t]) return; const geo = geometry(s, true) as THREE.InstancedBufferGeometry, buf = new THREE.InstancedInterleavedBuffer(new Float32Array((level === 0 ? Math.min(count[t], 160) : count[t]) * ROW), ROW, 1); buf.setUsage(THREE.DynamicDrawUsage); ['iA', 'iB', 'iC', 'iD'].forEach((a, i) => geo.setAttribute(a, new THREE.InterleavedBufferAttribute(buf, 4, i * 4))); const mesh = new THREE.Mesh(geo, this.mat); mesh.frustumCulled = false; this.group.add(mesh); this.sets.push({ kind: t, level, mesh, buf, geo, n: 0 }); }); });
    for (const s of this.sets) { const next = this.sets.find((q) => q.kind === s.kind && q.level === s.level + 1) ?? this.sets.find((q) => q.kind === s.kind && q.level === 2); if (!next || next === s) continue; const g = s.plain = new THREE.InstancedBufferGeometry(); g.index = next.geo.index; for (const k of Object.keys(next.geo.attributes)) g.setAttribute(k, (/^i[A-D]$/.test(k) ? s.geo : next.geo).getAttribute(k)); g.boundingSphere = s.geo.boundingSphere; }
    this.all = new THREE.InstancedInterleavedBuffer(this.rows, ROW, 1); this.all.setUsage(THREE.DynamicDrawUsage);
    const table = (o: Record<Kind, number[]>) => ({ value: KINDS.map((k) => new THREE.Vector4(...(o[k] as [number, number, number, number]))) }), dims = { value: KINDS.map((k) => new THREE.Vector2(...plan.d.size[k])) }, kinds = new THREE.InstancedBufferAttribute(Float32Array.from(this.type), 1);
    const share_ = (quads: number) => { const g = new THREE.InstancedBufferGeometry(), c: number[] = [], w: number[] = [], ix: number[] = []; for (let q = 0; q < quads; q++) { c.push(-1, -1, 1, -1, 1, 1, -1, 1); w.push(q, q, q, q); ix.push(q * 4, q * 4 + 1, q * 4 + 2, q * 4, q * 4 + 2, q * 4 + 3); } g.setAttribute('position', new THREE.Float32BufferAttribute(c, 2)); g.setAttribute('which', new THREE.Float32BufferAttribute(w, 1)); g.setIndex(ix); ['iA', 'iB', 'iC', 'iD'].forEach((a, i) => g.setAttribute(a, new THREE.InterleavedBufferAttribute(this.all, 4, i * 4))); g.setAttribute('iType', kinds); g.instanceCount = n; g.boundingSphere = new THREE.Sphere(); return g; };
    // every lamp, as the lens sees it
    this.lamps = new THREE.Mesh(share_(4), paint('vehicle lamps', `in vec2 position; in float which; in vec4 iA, iB, iC, iD; in float iType; uniform vec4 uTail[8], uNose[8]; uniform vec3 uEye; ${TURN} ${LAMP_VERT}
      void main(){ int t = int(iType + .5); bool nose = which > 1.5; vec4 q = nose ? uNose[t] : uTail[t]; float s = mod(which, 2.) < .5 ? -1. : 1.; vec3 p = vec3(q.x + (nose ? .02 : -.02), q.y + iA.y + iB.w, q.z * s); p.xz = turn(p.xz, iA.w) + iA.xz; vec2 f = turn(vec2(nose ? 1. : -1., 0.), iA.w);
        vec3 to = normalize(uEye - p); float face = max(dot(to.xz, f) + .12, .34 * smoothstep(.62, .97, to.y)), on = nose ? iD.y : iD.x + .06; if (q.z == 0. && s > 0.) on = 0.; float seen = smoothstep(0., .5, face); lamp(p, q.w, (nose ? vec3(1., .83, .6) * 34. : vec3(1., .026, .014) * 11.) * on * seen, position, nose ? 1. : .8); }`, LAMP_FRAG, { ...SEEN, uTail: table(TAIL), uNose: table(NOSE) }, GLOWS)); this.lamps.frustumCulled = false;
    // and what it throws on the road, seen from straight above
    this.spill = new THREE.Mesh(share_(3), paint('vehicle spill', `in vec2 position; in float which; in vec4 iA, iB, iC, iD; in float iType; uniform vec2 uDim[8]; uniform vec4 uRect; out vec2 vQ; out vec4 vK; flat out int vW; flat out vec2 vH; ${TURN}
      void main(){ int t = int(iType + .5); vec2 h = uDim[t] * .5, c, e; vW = int(which + .5); float two = t > 5 ? .5 : 1.; if (vW == 0) { c = vec2(-h.x - .75, 0.); e = vec2(2.3, h.y + 1.3); vK = vec4(1.35, .036, .016, 0.) * iD.x * two; } else if (vW == 1) { c = vec2(h.x + 2.9, 0.); e = vec2(4.3, h.y + 1.2); vK = vec4(1.0, .84, .62, 0.) * iD.y * 1.15 * two; } else { c = vec2(0.); e = h + .5; vK = vec4(0., 0., 0., 1.); }
        vQ = position * (vW == 2 ? e : vec2(1.)); vH = h; vec2 p = turn(c + position * e, iA.w) + iA.xz; gl_Position = vec4((p - uRect.xy) / uRect.zw * 2. - 1., 0., 1.); }`,
      `in vec2 vQ; in vec4 vK; flat in int vW; flat in vec2 vH; void main(){ if (vW == 2) { vec2 d = abs(vQ) - vH + .14; float r = length(max(d, 0.)) + min(max(d.x, d.y), 0.); o = vK * smoothstep(.36, -.12, r); } else { float r = 1. - dot(vQ, vQ); if (r <= 0.) discard; o = vK * r * r; } }`, { uDim: dims, uRect: { value: new THREE.Vector4() } }, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide })); this.spill.frustumCulled = false;
    this.trails = new THREE.Mesh(share_(2), paint('trails', `in vec2 position; in float which; in vec4 iA, iD; in float iType; uniform vec4 uTail[8], uNose[8]; uniform vec2 uSize; uniform float uStep; out vec3 vC; out vec2 vQ; out float vZ; ${TURN}
      void main(){ gl_Position = vec4(0., 0., 2., 1.); vC = vec3(0.); vQ = vec2(0.); vZ = 1.; float speed = -iD.z; if (speed < .4 || iA.y < -50.) return; bool nose = which > .5; vec4 q = nose ? uNose[int(iType + .5)] : uTail[int(iType + .5)]; vec2 f = turn(vec2(1., 0.), iA.w); vec3 b = vec3(iA.x + f.x * q.x, q.y, iA.z + f.y * q.x), a = b; a.xz -= f * speed * uStep;
        vec4 A = projectionMatrix * viewMatrix * vec4(a, 1.), B = projectionMatrix * viewMatrix * vec4(b, 1.); if (A.w < 1. || B.w < 1.) return; vec2 m = .5 * uSize, p = A.xy / A.w * m, e = B.xy / B.w * m, d = e - p; float l = length(d); d = l > .01 ? d / l : vec2(1., 0.); float w = max(.24 * projectionMatrix[1][1] * m.y / B.w, .9) + .6; vec2 c = mix(p, e, position.x * .5 + .5) + (d * position.x + vec2(-d.y, d.x) * position.y) * w;
        vC = (nose ? vec3(1., .74, .42) * 1.5 * iD.y : vec3(1., .035, .018) * 2.6 * iD.x) * smoothstep(.4, 5., speed); vQ = position * vec2(l * .5 + w, w) / w; vQ.x = max(abs(vQ.x) - l * .5 / w, 0.); vZ = B.w; gl_Position = vec4(c / m * B.w, 0., B.w); }`,
      `in vec3 vC; in vec2 vQ; in float vZ; uniform sampler2D uSeen; uniform vec2 uClip, uSize; void main(){ float r = 1. - dot(vQ, vQ), z = textureLod(uSeen, gl_FragCoord.xy / uSize, 0.).r * 2. - 1.; if (r <= 0. || 2. * uClip.x * uClip.y / (uClip.y + uClip.x - z * (uClip.y - uClip.x)) < vZ - 2.5) discard; o = vec4(vC * r, 1.); }`,
      { uTail: table(TAIL), uNose: table(NOSE), uStep: { value: 1 / 60 }, ...SEEN }, { blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide })); this.trails.frustumCulled = false;
  }
  readonly named = new Map<string, number>(); private stars = new Set<number>();

  private planes = Array.from({ length: 6 }, () => new THREE.Plane()); private frustum = new THREE.Frustum(...this.planes); private m = new THREE.Matrix4();
  /** Everyone one size plainer, for the picture in the wet road. */
  coarse(on: boolean) { for (const s of this.sets) if (s.plain) s.mesh.geometry = on ? s.plain : s.geo; }
  /** Sort everyone into close, middling and far, and hand the rows over. */
  update(cam: THREE.PerspectiveCamera, height: number) {
    const r = this.rows, e = cam.position, px = height * .5 / Math.tan(cam.fov * Math.PI / 360), P = this.frustum.setFromProjectionMatrix(this.m.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)).planes; for (const s of this.sets) s.n = 0; const by: (typeof this.sets[number] | undefined)[][] = KINDS.map((_, t) => [0, 1, 2].map((l) => this.sets.find((s) => s.kind === t && s.level === l)));
    for (let i = 0; i < this.n; i++) {
      const o = i * ROW, x = r[o], y = r[o + 1] + 1, z = r[o + 2], rad = this.len[i] * .6 + 1; if (y < -50) continue; let out = false; for (let k = 0; k < 6; k++) { const p = P[k]; if (p.normal.x * x + p.normal.y * y + p.normal.z * z + p.constant < -rad) { out = true; break; } } if (out && Math.hypot(x - e.x, z - e.z) > 4) continue;
      const d = Math.hypot(x - e.x, y - e.y, z - e.z), size = px * 1.6 / Math.max(d - rad, .4), want = size > this.cut[0] || (d < 46 && this.stars.has(i)) ? 0 : size > this.cut[1] ? 1 : 2; const L = by[this.type[i]]; let s = L[want] ?? L[want + 1] ?? L[2]!; if (s.level === 0 && s.n >= s.buf.count) s = L[1] ?? L[2]!; (s.buf.array as Float32Array).set(r.subarray(o, o + ROW), s.n++ * ROW);
    }
    for (const s of this.sets) { s.geo.instanceCount = s.n; if (s.plain) s.plain.instanceCount = s.n; s.mesh.visible = s.n > 0; if (s.n) { s.buf.clearUpdateRanges(); s.buf.addUpdateRange(0, s.n * ROW); s.buf.needsUpdate = true; } } this.all.needsUpdate = true;
  }
}

export const GLOWS: Partial<THREE.ShaderMaterialParameters> = { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true, depthTest: false, depthWrite: false };
/** Turns a lamp into the disc that a lens would make of it, with a soft halo, and hides it when something stands in front. */
export const LAMP_VERT = /* glsl */ `uniform sampler2D uSeen; uniform vec2 uClip, uSize; uniform float uFocus, uBlur, uMaxR, uUpside, uFog; out vec2 vQ; out vec3 vC; out vec2 vR;
  float away(vec2 p){ float z = textureLod(uSeen, p, 0.).r * 2. - 1.; return 2. * uClip.x * uClip.y / (uClip.y + uClip.x - z * (uClip.y - uClip.x)); }
  void lamp(vec3 p, float radius, vec3 c, vec2 corner, float halo){
    vec4 q = projectionMatrix * viewMatrix * vec4(p, 1.); float z = q.w; gl_Position = vec4(0., 0., 2., 1.); vC = vec3(0.); vQ = vec2(0.); vR = vec2(1.); if (z < .05 || max(c.r, max(c.g, c.b)) < .004) return;
    float px = uSize.y * projectionMatrix[1][1] * .5 / z, own = radius * px, blur = min(abs(uBlur * (1. - uFocus / z)), uMaxR), r = max(sqrt(own * own + blur * blur), 1.05), wide = max(r * 1.15, own * 7. * halo + r); vec2 at = q.xy / q.w * .5 + .5, s = max(own, 1.) / uSize;
    float free = 1.; if (uUpside < .5) { free = 0.; for (int i = 0; i < 5; i++) { vec2 k = i == 0 ? vec2(0.) : vec2(i < 3 ? 1. : -1., i % 2 == 0 ? .8 : -.8); free += away(at + k * s) > z - .12 - z * .002 ? .2 : 0.; } } if (free <= 0.) return;
    // a lamp smaller than a pixel still looks brighter than it should, to the eye as to the lens
    float tiny = min(own / 1.05, 1.); vC = c * free * (own * own) / (r * r) * pow(max(tiny, 1e-3), -.75) * exp(-z * uFog * .8); vR = vec2(r / wide, r); vQ = corner; q.xy += corner * wide / uSize * 2. * q.w; q.z = min(q.z, q.w); gl_Position = q; }`;
export const LAMP_FRAG = /* glsl */ `in vec2 vQ; in vec3 vC; in vec2 vR; void main(){ float d = length(vQ); if (d > 1.) discard; float e = d / vR.x, soft = min(.9, 1.4 / vR.y); float disc = smoothstep(1. + soft * .5, 1. - soft, e) * mix(1., .78 + .3 * e * e, smoothstep(3., 9., vR.y)); float h = 1. - d; o = vec4(vC * (disc + h * h * h * .045 / (.6 + .4 * vR.y)), 1.); }`;
