import type { Guitar, ShapeId } from './guitar';
import { SAMPLES, type Strings } from './strings';

/**
 * How the pieces travel. Everything is a plain function of `t`, so scrolling
 * can run it forwards, backwards or stop it dead in the middle.
 */
interface Route { mid: Float32Array; spin: Float32Array; lead: Float32Array; jitter: Float32Array }
const routes = new Map<string, Route>();

const clamp = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (x: number) => x * x * x * (x * (x * 6 - 15) + 10);
const outQuart = (x: number) => 1 - (1 - x) ** 4;

function random(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

function route(g: Guitar, from: ShapeId, to: ShapeId): Route {
  const key = `${from}>${to}`, hit = routes.get(key);
  if (hit) return hit;
  const A = g.poses[from], B = g.poses[to], n = A.p.length, r = random(from.length * 977 + to.length * 131 + to.charCodeAt(0));
  const ca = A.anchors.focus, cb = B.anchors.focus;
  const out: Route = { mid: new Float32Array(n * 3), spin: new Float32Array(n * 4), lead: new Float32Array(n), jitter: new Float32Array(n * 4) };
  for (let i = 0; i < n; i++) {
    const p = A.p[i], big = g.parts[i].family === 'neck';
    let dx = p[0] - ca[0] + (r() - .5) * 2.2, dy = p[1] - ca[1] + (r() - .5) * 2.2, dz = p[2] - ca[2] + (r() - .5) * 3.2;
    const far = Math.hypot(p[0] - ca[0], p[1] - ca[1], p[2] - ca[2]), l = Math.hypot(dx, dy, dz) || 1;
    dx /= l; dy /= l; dz /= l;
    // small things fly furthest
    const size = Math.max(...g.parts[i].hi.map((h, k) => h - g.parts[i].lo[k])), R = big ? .8 : 1.7 + 3.3 * r() + .5 / (size + .25);
    const cx = (ca[0] + cb[0]) / 2, cy = Math.max(3.1, (ca[1] + cb[1]) / 2 + .8), cz = (ca[2] + cb[2]) / 2 + .8;
    out.mid.set([cx + dx * R * 1.5, Math.max(.35, cy + dy * R * .92), cz + dz * R * 1.05], i * 3);
    const u = r(), a = r() * 6.283, b = r() * 6.283;
    out.spin.set(big ? [0, 0, .25, .97] : [Math.sqrt(1 - u) * Math.sin(a), Math.sqrt(1 - u) * Math.cos(a), Math.sqrt(u) * Math.sin(b), Math.sqrt(u) * Math.cos(b)], i * 4);
    out.lead[i] = Math.min(1, far / 5) * .7 + r() * .3;
    out.jitter.set([r() * 6.283, r() * 6.283, r() * 6.283, .5 + r()], i * 4);
  }
  routes.set(key, out);
  return out;
}

function slerp(o: Float32Array, i: number, a: ArrayLike<number>, ai: number, b: ArrayLike<number>, bi: number, t: number) {
  let bx = b[bi], by = b[bi + 1], bz = b[bi + 2], bw = b[bi + 3];
  const ax = a[ai], ay = a[ai + 1], az = a[ai + 2], aw = a[ai + 3];
  let d = ax * bx + ay * by + az * bz + aw * bw;
  if (d < 0) { d = -d; bx = -bx; by = -by; bz = -bz; bw = -bw; }
  let s0 = 1 - t, s1 = t;
  if (d < .9995) { const th = Math.acos(d), s = Math.sin(th); s0 = Math.sin(s0 * th) / s; s1 = Math.sin(s1 * th) / s; }
  const x = ax * s0 + bx * s1, y = ay * s0 + by * s1, z = az * s0 + bz * s1, w = aw * s0 + bw * s1, l = Math.hypot(x, y, z, w);
  o[i] = x / l; o[i + 1] = y / l; o[i + 2] = z / l; o[i + 3] = w / l;
}

const tq = new Float32Array(4);

/** Returns how many pieces have locked into the new shape. */
export function travel(g: Guitar, s: Strings, from: ShapeId, to: ShapeId, t: number, time: number): number {
  const A = g.poses[from], B = g.poses[to], R = route(g, from, to), c = g.cur, n = A.p.length;
  const turn = (t - .4) * .9, cos = Math.cos(turn), sin = Math.sin(turn);
  const fa = A.anchors.focus, fb = B.anchors.focus, ox = (fa[0] + fb[0]) / 2, oz = (fa[2] + fb[2]) / 2 + .8;
  let locked = 0;
  for (let i = 0; i < n; i++) {
    const a = A.p[i], b = B.p[i], k = B.come[i], j = i * 4;
    const e1 = outQuart(clamp((t - .015 - .085 * R.lead[i]) / .36));
    const x2 = clamp((t - .47 - .31 * B.order[i]) / .215), e2 = smooth(x2);
    if (x2 >= 1) locked++;
    // the last stretch follows the direction the piece is fitted from
    const slide = 1 - smooth(clamp((x2 - .5) / .5));
    const mx = R.mid[i * 3] - ox, mz = R.mid[i * 3 + 2] - oz, drift = e1 * (1 - e2);
    const wx = ox + mx * cos - mz * sin + Math.sin(time * .5 * R.jitter[j + 3] + R.jitter[j]) * .10 * drift;
    const wy = R.mid[i * 3 + 1] + Math.sin(time * .43 * R.jitter[j + 3] + R.jitter[j + 1]) * .13 * drift;
    const wz = oz + mx * sin + mz * cos + Math.sin(time * .37 * R.jitter[j + 3] + R.jitter[j + 2]) * .10 * drift;
    const px = a[0] + (wx - a[0]) * e1, py = a[1] + (wy - a[1]) * e1, pz = a[2] + (wz - a[2]) * e1;
    const o = i * 7;
    c[o] = px + (b[0] + k[0] * slide - px) * e2; c[o + 1] = py + (b[1] + k[1] * slide - py) * e2; c[o + 2] = pz + (b[2] + k[2] * slide - pz) * e2;
    slerp(tq, 0, A.q[i], 0, R.spin, j, e1);
    slerp(c, o + 3, tq, 0, B.q[i], 0, smooth(clamp(x2 / .72)));
  }
  wires(s, A.strings, B.strings, t, time, fa, fb);
  return locked;
}

function wires(s: Strings, A: number[][][], B: number[][][], t: number, time: number, fa: number[], fb: number[]) {
  const cx = (fa[0] + fb[0]) / 2, cy = (fa[1] + fb[1]) / 2 + .6, cz = (fa[2] + fb[2]) / 2;
  for (let w = 0; w < 6; w++) {
    const e = smooth(clamp((t - .2 - w * .012) / .66)), free = Math.sin(Math.PI * smooth(clamp(t))) ** .8;
    for (let i = 0; i < SAMPLES; i++) {
      const a = A[w][i], b = B[w][i], u = i / (SAMPLES - 1), o = (w * SAMPLES + i) * 3;
      const th = u * 5.4 + w * 1.05 + time * .22, r = 2.5 + 1.2 * Math.sin(u * 6.1 + w * 2.1 + time * .3);
      const lx = cx + Math.cos(th) * r * 1.5, ly = cy + Math.sin(th * 1.3 + w) * 1.9, lz = cz + Math.sin(th) * r;
      const f = free * .72;
      const x = a[0] + (b[0] - a[0]) * e, y = a[1] + (b[1] - a[1]) * e, z = a[2] + (b[2] - a[2]) * e;
      s.path[o] = x + (lx - x) * f; s.path[o + 1] = y + (ly - y) * f; s.path[o + 2] = z + (lz - z) * f;
    }
  }
}

export function rest(g: Guitar, s: Strings, id: ShapeId) {
  g.set(id);
  g.poses[id].strings.forEach((w, k) => w.forEach((p, i) => s.path.set(p, (k * SAMPLES + i) * 3)));
}
