// Four signs over the empty road, for the last vehicle to pass under. They are there only once everyone else has gone.
import * as THREE from 'three';
import { paint } from '../gfx/shared';
import { Bits } from './bits';
import type { Plan } from './plan';

const W = 1536, H = 384, FONT = "'Baloo Tamma 2 Variable', sans-serif", LONG = 12.4, HIGH = LONG * H / W;
interface Face { x: number; back: string; ink: string; draw: (g: CanvasRenderingContext2D, text: (s: string, x: number, y: number, size: number, weight?: number) => number) => void }
const guitar = (g: CanvasRenderingContext2D, x: number, y: number, k: number) => { g.save(); g.translate(x, y); g.rotate(-.62); g.scale(k, k); g.beginPath(); g.moveTo(-6, -8); g.bezierCurveTo(-26, -34, -40, -16, -34, 4); g.bezierCurveTo(-52, 22, -44, 58, 0, 58); g.bezierCurveTo(44, 58, 52, 22, 34, 4); g.bezierCurveTo(38, -16, 26, -34, 6, -8); g.closePath(); g.fill(); g.fillRect(-5, -122, 10, 118); g.beginPath(); g.moveTo(-6, -120); g.lineTo(-13, -156); g.lineTo(3, -168); g.lineTo(9, -120); g.fill(); g.restore(); };
const FACES: Face[] = [
  { x: 157.4, back: '#0b5a3a', ink: '#ffffff', draw: (g, t) => { t('ವಿವೇಕ್ ಪಟೇಲ್', 76, 112, 84, 600); t('Vivek Patel', 72, 262, 172, 800); t('Bengaluru', 76, 344, 66, 600); g.lineWidth = 26; g.lineCap = 'butt'; g.beginPath(); g.moveTo(1360, 316); g.lineTo(1360, 130); g.stroke(); g.beginPath(); g.moveTo(1290, 156); g.lineTo(1360, 60); g.lineTo(1430, 156); g.closePath(); g.fill(); } },
  { x: 209.6, back: '#0a4fa3', ink: '#ffffff', draw: (g, t) => { t('Software', 72, 202, 176, 800); t('that factories use every day', 78, 312, 88, 600); g.beginPath(); g.moveTo(1180, 300); g.lineTo(1180, 176); g.lineTo(1258, 126); g.lineTo(1258, 176); g.lineTo(1336, 126); g.lineTo(1336, 176); g.lineTo(1376, 176); g.lineTo(1386, 70); g.lineTo(1430, 70); g.lineTo(1440, 300); g.closePath(); g.fill(); g.globalCompositeOperation = 'destination-out'; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#0a4fa3'; for (let i = 0; i < 3; i++) g.fillRect(1206 + i * 62, 214, 36, 40); } },
  { x: 264.6, back: '#f3b700', ink: '#14100a', draw: (g, t) => { t('AI being tested', 72, 202, 168, 800); t('until it breaks. Expect delays', 78, 312, 86, 600); g.save(); g.translate(1376, 190); g.rotate(Math.PI / 4); g.lineWidth = 16; g.strokeRect(-76, -76, 152, 152); g.restore(); g.fillRect(1366, 122, 20, 84); g.beginPath(); g.arc(1376, 240, 13, 0, 7); g.fill(); } },
  { x: 315.2, back: '#6a3b1c', ink: '#ffffff', draw: (g, t) => { t('One red guitar', 72, 202, 172, 800); t('directly in front of you', 78, 312, 88, 600); guitar(g, 1330, 246, 1.18); } },
];

export class Signs {
  readonly group = new THREE.Group(); readonly u = { uFaces: { value: null as THREE.Texture | null }, /** how brightly each of them answers the headlight, 0..1 */ uAnswer: { value: new Float32Array(4) } }; readonly at = FACES.map((f) => f.x);
  constructor(plan: Plan) {
    const c = document.createElement('canvas'); c.width = W; c.height = H * FACES.length; const g = c.getContext('2d')!;
    FACES.forEach((f, i) => { g.save(); g.translate(0, i * H); g.fillStyle = f.back; g.fillRect(0, 0, W, H); g.strokeStyle = f.ink; g.lineWidth = 12; g.beginPath(); g.roundRect(20, 20, W - 40, H - 40, 40); g.stroke(); g.fillStyle = f.ink; g.textBaseline = 'alphabetic'; f.draw(g, (s, x, y, size, weight = 700) => { g.font = `${weight} ${size}px ${FONT}`; g.fillText(s, x, y); return g.measureText(s).width; }); g.restore(); });
    const t = new THREE.CanvasTexture(c); t.flipY = false; t.anisotropy = 8; t.colorSpace = THREE.NoColorSpace; this.u.uFaces.value = t; const b = new Bits(), p: number[] = [], uv: number[] = [], who: number[] = [], ix: number[] = [];
    FACES.forEach((f, i) => { const x = f.x, h = plan.neckHalf(x) + 1.0, z = Math.min(7.5, h - LONG / 2 - .6), y = 6.75, top = y + HIGH / 2; b.can(x + .5, 0, h, .23, top + .5, 'steel').box(x + .5, .4, h, 1.1, .8, 1.1, 'concrete'); for (const e of [top - .25, y - HIGH / 2 + .35]) b.box(x + .34, e, (z - LONG / 2 + h) / 2 + .1, .17, .17, h - z + LONG / 2, 'steel'); for (let k = 0; k < 9; k++) { const u = z - LONG / 2 + k * LONG / 9, w = u + LONG / 9; b.beam([x + .34, k % 2 ? top - .25 : y - HIGH / 2 + .35, u], [x + .34, k % 2 ? y - HIGH / 2 + .35 : top - .25, w], .08, 'steel'); } b.box(x + .12, y, z, .10, HIGH + .06, LONG + .06, 'dark');
      const n = p.length / 3; p.push(x + .04, y - HIGH / 2, z - LONG / 2, x + .04, y - HIGH / 2, z + LONG / 2, x + .04, y + HIGH / 2, z + LONG / 2, x + .04, y + HIGH / 2, z - LONG / 2); const v = i / FACES.length, w = (i + 1) / FACES.length; uv.push(0, w, 1, w, 1, v, 0, v); who.push(i, i, i, i); ix.push(n, n + 1, n + 2, n, n + 2, n + 3); });
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); q.setAttribute('who', new THREE.Float32BufferAttribute(who, 1)); q.setIndex(ix);
    const m = new THREE.Mesh(q, paint('signs', 'in vec3 position; in vec2 uv; in float who; out vec2 vU; out vec3 vP; out float vK; uniform float uAnswer[4]; void main(){ vU = uv; vP = position; vK = uAnswer[int(who + .5)]; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
      'in vec2 vU; in vec3 vP; in float vK; uniform sampler2D uFaces; void main(){ if (uUpside > .5 && vP.y < 0.) discard; vec3 c = texture(uFaces, vU).rgb; c *= c; o = vec4(air(lit(c * .8, .5, 0., 1., vec3(-1., 0., 0.), vP) + c * (.10 + 1.25 * vK), vP), 1.); }', this.u, { side: THREE.DoubleSide })); m.frustumCulled = false; this.group.add(b.build(), m); this.group.visible = false; this.group.updateMatrixWorld(true);
  }
  /** these letters only answer to a headlight, and this is where it is */
  update(x: number, on: number) { this.at.forEach((s, i) => { const d = s - x; this.u.uAnswer.value[i] = on * (d < -2 ? 0 : Math.min(1, Math.max(0, (74 - d) / 44)) * Math.min(1, (d + 2) / 7)); }); }
}
