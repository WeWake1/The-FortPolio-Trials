import type { Bits } from './bits';
import type { Lamp } from './lights';
import type { Plan } from './plan';

type C3 = [number, number, number];
const WARM: C3 = [20, 12, 5.4], WHITE: C3 = [15, 14.4, 13], COOL: C3 = [9, 12, 15], AMBER: C3 = [22, 10.4, 3];
/** The hardware of the guitar, as a town would build it. */
export function parts(plan: Plan, b: Bits, lamps: Lamp[]) {
  const d = plan.d, lamp = (x: number, y: number, z: number, r: number, color: C3, reach = 0, spill = .05, beat = 0) => lamps.push({ x, y, z, r, color, reach, spill, beat });

  // the bridge is a railway station with a vault for every string
  { const [x0, x1, z0, z1] = d.station, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = z1 - z0; b.box(cx, .5, cz, x1 - x0, 1, w, 'concrete').box(cx - 3.6, 3.4, cz, x1 - x0 - 7.6, 5.8, w - 2, 'pearl', { open: .8 }).box(cx - 3.6, 6.5, cz, x1 - x0 - 6.4, .5, w, 'steel');
    for (let i = 0; i < 6; i++) { const z = plan.string(i, 3), len = 17 - (i % 2) * 1.4 - (i > 2 ? .8 : 0), x = -5.6; b.can(x, 6.6, z, 2.42, len, 'steel', { pitch: Math.PI / 2 }).box(x, 9.02, z, len - .8, .12, .5, 'lit', { open: .5 }).box(1.4, 1.6, z, 3.4, 1.4, .5, 'steel').can(2.9, 1, z, .42, 2.0, 'brass'); for (const s of [-1, 1]) lamp(x + s * (len / 2 - .4), 7.4, z, .22, WHITE, 6, .05); lamp(3, 3.3, z, .16, COOL, 4, .05); for (let k = -2; k <= 2; k++) lamp(x + k * 3.1, 9.2, z, .10, COOL); }
    b.box(x1 - 6.2, 5.6, cz + 0, .3, 1.9, 20, 'dark', { art: 'station', yaw: Math.PI }); for (let z = z0 + 2; z < z1; z += 5.6) lamp(x0 + .5, 6.9, z, .15, AMBER, 7, .04); }

  // pickups: canopies over the road, with a round light under each string
  for (const [x0, x1, z0, z1] of d.pickups) { const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, W = x1 - x0, two = W > 14, y = 6.3, r = two ? 2.4 : W / 2, L = z1 - z0; b.box(cx, y, cz, W, .55, L - r * 2, 'pearl'); if (two) { b.box(cx, y, z0 + r / 2, W - r * 2, .55, r, 'pearl').box(cx, y, z1 - r / 2, W - r * 2, .55, r, 'pearl'); for (const x of [x0 + r, x1 - r]) for (const z of [z0 + r, z1 - r]) b.can(x, y - .275, z, r, .55, 'pearl'); b.box(cx, y + .3, cz, .35, .1, L - 3, 'dark'); } else for (const z of [z0 + r, z1 - r]) b.can(cx, y - .275, z, r, .55, 'pearl');
    for (const x of two ? [cx - W / 4, cx + W / 4] : [cx]) for (let i = 0; i < 6; i++) { const z = plan.string(i, cx); b.can(x, y + .27, z, 1.62, .16, 'dark').can(x, y + .3, z, 1.30, .22, 'steel').can(x, y + .3, z, .86, .30, 'lit'); lamp(x, y + .85, z, .66, two ? [5, 7, 9] : [9, 6.6, 3.6]); }
    for (const x of [x0 + 1.2, x1 - 1.2]) for (let z = z0 + r; z <= z1 - r + .1; z += (L - 2 * r) / 4) b.can(x, 0, z, .26, y, 'concrete'); for (let z = z0 + 1; z < z1; z += 3.2) for (const x of [x0, x1]) if (z > z0 + r * .7 && z < z1 - r * .7) lamp(x, y - .1, z, .10, WHITE, 4, .035); }

  // two knobs, or roundabouts. Volume and Tone.
  d.knobs.forEach(([x, z, r], k) => b.within(x, 0, z, 0, () => {
    b.can(0, 0, 0, r - .1, .34, 'white').can(0, .1, 0, r - .55, .34, 'green', { open: .7 }).can(0, .3, 0, r * .62, 1.5, 'pearl', { taper: .94 }).can(0, 1.7, 0, r * .47, 1.3, 'pearl', { taper: .9 }).can(0, 2.95, 0, r * .40, .12, 'steel'); const a = k ? 2.2 : .9; b.box(Math.cos(a) * 1.5, 3.12, Math.sin(a) * 1.5, 2.5, .1, .36, 'lit', { yaw: a });
    for (let i = 0; i < 26; i++) { const t = i / 26 * Math.PI * 2; b.box(Math.cos(t) * (r - .04), .19, Math.sin(t) * (r - .04), .16, .4, 1.62, i % 2 ? 'yellow' : 'trim', { yaw: t }); }
    for (let i = 0; i < 11; i++) { const t = 2.4 + i * .42; lamp(x + Math.cos(t) * r * .8, .9, z + Math.sin(t) * r * .8, .17, i === 7 - k * 3 ? [22, 3, 2] : WHITE, 3.4, .10); } lamp(x, 3.6, z, .3, WARM, 11, .05); }));

  // the pickup switch
  { const [x, z, a] = d.switch; b.within(x, 0, z, a, () => { b.box(0, .2, 0, 15, .4, 2.6, 'trim').box(0, .42, 0, 13, .08, .8, 'dark'); for (let i = -2; i <= 2; i++) b.can(i * 2.9, .4, 0, .4, .12, 'lit'); b.can(-2.9, .4, 0, .62, 4.2, 'steel', { taper: .5 }).ball(-2.9, 5.2, 0, 1.15, 'pearl', { squash: [1, 1.25, 1] }); }); const c = Math.cos(a), s = Math.sin(a); for (let i = -2; i <= 2; i++) lamp(x + c * i * 2.9, .8, z + s * i * 2.9, .24, i === -1 ? [18, 14, 8] : [2.4, 2, 1.4], 2.6, .10); lamp(x - c * 2.9, 6.6, z - s * 2.9, .26, WHITE, 5, .05); }

  // the tremolo arm: a flyover that has been opening soon since 2017
  { const a = plan.rows('arm'), P: C3[] = []; for (let i = 0; i < a.n; i++) { const k = i / (a.n - 1), up = Math.min(1, k * 3.2); P.push([a.a[i * 2] / 100, 1.4 + 8.4 * up * up * (3 - 2 * up), a.a[i * 2 + 1] / 100]); }
    for (let i = 0; i + 1 < P.length; i++) { const p = P[i], q = P[i + 1], yaw = Math.atan2(q[2] - p[2], q[0] - p[0]), l = Math.hypot(q[0] - p[0], q[2] - p[2]), pitch = Math.atan2(q[1] - p[1], l), m: C3 = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2]; b.box(m[0], m[1] - .35, m[2], l + .25, .7, 4.4, 'concrete', { yaw, pitch }); for (const s of [-1, 1]) { const nx = -Math.sin(yaw) * 2.1 * s, nz = Math.cos(yaw) * 2.1 * s; b.box(m[0] + nx, m[1] + .35, m[2] + nz, l + .2, .7, .2, 'white', { yaw, pitch }); if (i % 3 === 0) lamp(m[0] + nx, m[1] + .95, m[2] + nz, .15, WHITE, 3.4, .03); } if (i % 6 === 3) b.can(m[0], 0, m[2], .55, m[1] - .6, 'concrete'); }
    const e = P[P.length - 1], f = P[P.length - 2], yaw = Math.atan2(e[2] - f[2], e[0] - f[0]); b.within(e[0], e[1], e[2], yaw, () => { b.ball(3.4, .4, 0, 3.0, 'pearl', { squash: [1.45, .8, 1] }).can(3.4, -9.6, 0, .8, 9, 'concrete'); for (let i = 0; i < 9; i++) b.beam([-.2, -.1 - (i % 2) * .4, -1.9 + i * .47], [1.0 + (i % 3) * .3, -.1 - (i % 2) * .4, -1.9 + i * .47], .05, 'steel'); }); lamp(e[0] + Math.cos(yaw) * 3.4, e[1] + 3.1, e[2] + Math.sin(yaw) * 3.4, .34, [24, 2.4, 1.4], 7, .05);
    const q = P[Math.round(P.length * .62)]; b.box(q[0], 13.4, q[2] + 3.4, .3, 4.4, 8.8, 'dark', { art: 'bill3', yaw: -Math.PI / 2 }).can(q[0] - 3, 0, q[2] + 3.6, .2, 11.4, 'steel').can(q[0] + 3, 0, q[2] + 3.6, .2, 11.4, 'steel'); }

  // the nut: a railway across the end of the neck, bright where it crosses
  { const x = d.metro, h = plan.neckHalf(d.nutX) + 1.6; for (let z = -170; z <= 170; z += 10) { b.box(x, 9.3, z, 7.6, 1.1, 10.05, 'concrete').box(x - 3.7, 10.2, z, .22, .9, 10.05, 'concrete').box(x + 3.7, 10.2, z, .22, .9, 10.05, 'concrete'); if (Math.abs(z) > h + 2 && z % 20 === 0) b.can(x, 0, z, 1.0, 9, 'concrete', { taper: 1.3 }); if (Math.abs(z) > 14) lamp(x + 3.7, 10.9, z, .13, WHITE, 4, .03); }
    b.box(x - 3.95, 9.9, 0, .5, 2.3, h * 2, 'pearl').box(x + 3.95, 9.9, 0, .5, 2.3, h * 2, 'pearl').box(x, 15.4, 0, 8.6, .4, h * 2, 'pearl', { open: 1 }); for (let i = 0; i <= 8; i++) { const z = -h + i * h / 4; for (const s of [-1, 1]) b.box(x + s * 3.95, 13, z, .22, 4.8, .22, 'steel'); } b.box(x - 4.25, 10.0, 0, .1, 1.5, 15, 'dark', { art: 'metro' }); for (let i = 0; i <= 14; i++) { const z = -h + i * h / 7; lamp(x - 4.4, 15.2, z, .18, WHITE, 7, .055); lamp(x + 4.4, 15.2, z, .18, WHITE, 7, .055); } for (let i = 0; i < 6; i++) b.can(x, 15.5, plan.string(i, d.nutX), .5, .3, 'dark'); }

  // the lead: a light railway that wanders off to the amplifier
  { const c = plan.rows('cable'), p = (i: number): [number, number] => [c.a[i * 2] / 40, c.a[i * 2 + 1] / 40]; for (let i = 0; i + 2 < c.n; i += 2) { const [x, z] = p(i), [u, w] = p(i + 2), yaw = Math.atan2(w - z, u - x), l = Math.hypot(u - x, w - z), y = 6.4 * Math.min(1, i / 14); b.box((x + u) / 2, y, (z + w) / 2, l + .4, .7, 3.4, 'trim', { yaw }); if (i % 8 === 4 && y > 3) b.can(x, 0, z, .5, y, 'concrete'); for (const s of [-1, 1]) lamp((x + u) / 2 - Math.sin(yaw) * 1.6 * s, y + .8, (z + w) / 2 + Math.cos(yaw) * 1.6 * s, .11, i % 4 ? WARM : AMBER, 3, .03, 6 + i / c.n * .98); }
    const [jx, jz] = d.jack; b.can(jx, 0, jz, 4.4, 1.2, 'steel').can(jx, 1.1, jz, 3.1, .5, 'dark').can(jx, 1.2, jz, 1.5, .7, 'brass'); for (let i = 0; i < 10; i++) lamp(jx + Math.cos(i * .628) * 3.8, 1.7, jz + Math.sin(i * .628) * 3.8, .14, WHITE, 3, .05); }
  { const [x, z, w, dp] = d.amp, h = 15; b.box(x, h / 2, z, dp, h, w, 'dark').box(x, h + .2, z, dp + .8, .5, w + .8, 'trim').box(x, h * .46, z + w / 2 + .15, dp - 3, h * .72, .3, 'khaki', { open: .8 }).box(x, h * .92, z + w / 2 + .2, dp - 2, 1.7, .3, 'brass'); for (const [i, k] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const cx = x + i * 6.8, cz = z + k * 9.6; b.can(cx, h + .4, cz, 6.0, .3, 'trim').can(cx, h + .5, cz, 5.4, .3, 'dark').can(cx, h + .6, cz, 2.0, .7, 'steel'); for (let t = 0; t < 20; t++) lamp(cx + Math.cos(t * .314) * 5.7, h + 1, cz + Math.sin(t * .314) * 5.7, .15, [24, 7, 2], 0, 0, 2); } b.box(x, h + 2.6, z + w / 2 - .6, .35, 3.6, 15.4, 'dark', { art: 'shop4', yaw: -Math.PI / 2 }); for (let i = 0; i < 7; i++) lamp(x - 9 + i * 3, h * .92, z + w / 2 + .6, .30, i === 6 ? [22, 2.4, 1.2] : WARM, 0, 0); for (const s of [-1, 1]) for (const k of [-1, 1]) lamp(x + s * dp / 2, h + 1.2, z + k * w / 2, .25, [20, 2, 1.2]); }

  // tuners: water towers, with their buttons outside the wall
  d.posts.forEach(([x, z], i) => { const [bx, bz] = d.buttons[i], yaw = Math.atan2(bz - z, bx - x), l = Math.hypot(bx - x, bz - z); b.can(x, 0, z, 2.6, 1.2, 'steel').can(x, 1.2, z, 1.6, 5.4, 'steel', { taper: .85 }).can(x, 6.6, z, 1.9, .5, 'chrome').can(x, 7.1, z, .7, .2, 'dark'); for (let t = 0; t < 12; t++) lamp(x + Math.cos(t * .5236) * 2.7, 1.4, z + Math.sin(t * .5236) * 2.7, .13, WHITE, 3.4, .08); lamp(x, 8, z, .2, COOL, 0);
    b.box((x + bx) / 2, 1.4, (z + bz) / 2, l, 1.6, 1.6, 'steel', { yaw }).ball(bx, 2, bz, 3.3, 'pearl', { yaw, squash: [1.25, .75, .85] }); for (const s of [-1, 1]) lamp(bx + Math.cos(yaw + 1.57) * 3 * s, 3.6, bz + Math.sin(yaw + 1.57) * 3 * s, .18, WHITE, 5, .06); });
  d.straps.forEach(([x, z]) => { b.can(x, 0, z, 2.0, 1.4, 'steel').can(x, 1.4, z, 1.1, 1.6, 'chrome'); for (let t = 0; t < 8; t++) lamp(x + Math.cos(t * .785) * 2.2, 1.6, z + Math.sin(t * .785) * 2.2, .12, WHITE, 2.6, .06); });
}

/** Words written in bulbs on the ground, read from the south. */
export function bulbs(text: string, x: number, z: number, high: number, step: number, lamps: Lamp[], color: C3, turn = 0, font = "400 64px Shrikhand") {
  const c = document.createElement('canvas'); c.width = 640; c.height = 96; const g = c.getContext('2d', { willReadFrequently: true })!; g.font = font; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff'; const m = g.measureText(text); g.fillText(text, 8, 72); const cap = m.actualBoundingBoxAscent, px = g.getImageData(0, 0, 640, 96).data, k = high / cap, q = step / k, w = m.width; let n = 0;
  for (let v = 72 - cap; v <= 74; v += q) for (let u = 4; u < w + 14; u += q) { if (px[((v | 0) * 640 + (u | 0)) * 4 + 3] < 128) continue; const a = (u - 8 - w / 2) * k, e = (v - 72 + cap / 2) * k; lamps.push({ x: x + a * Math.cos(turn) - e * Math.sin(turn), y: 1.2, z: z + a * Math.sin(turn) + e * Math.cos(turn), r: step * .24, color, reach: n++ % 3 ? 0 : 3.2, spill: .035, beat: 1 }); }
}
