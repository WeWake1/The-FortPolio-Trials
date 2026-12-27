// Everything written on top of the picture: captions, number plates, painted horns, the board that counts down.
import { CREW, ORDER, type Member } from '../song';
import type { Mode, Page } from '../show/show';
import { SEGMENTS } from '../world/crew';

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T, INK = ['#ffd21f', '#fff3dc', '#ff7fb0', '#6fe3c0', '#ff8a3c', '#9fd4ff'];
/** Digits made of little lamps, the way they are over the road. */
export function digits(g: CanvasRenderingContext2D, text: string, color = '#ff2c18') { g.clearRect(0, 0, 44, 24); g.fillStyle = '#2a0b0a'; for (let y = 0; y < 24; y++) for (let x = 0; x < 44; x++) if ((x + y) % 2 === 0) g.fillRect(x, y, 1, 1); g.fillStyle = color; const w = 10, gap = 4, H = 10, t = 3, x0 = Math.round((44 - text.length * w - (text.length - 1) * gap) / 2); [...text].forEach((c, i) => { const p = SEGMENTS[c]; if (!p) return; const x = x0 + i * (w + gap), y = 2; ([[1, 0, w - 2, t], [0, 1, t, H - 1], [w - t, 1, t, H - 1], [1, H - 1, w - 2, t - 1], [0, H, t, H - 1], [w - t, H, t, H - 1], [1, 2 * H - t, w - 2, t]] as const).forEach((q, k) => p[k] === '1' && g.fillRect(x + q[0], y + q[1], q[2], q[3])); }); }

export class Hud implements Page {
  /** how the visitor may ask someone to play */ onAsk?: (m: Member) => void; onHover?: (m: Member | undefined) => void; onMode?: (m: Mode) => void; onAct?: (a: string) => void;
  readonly plates = {} as Record<Member, HTMLButtonElement>; private root = document.documentElement; private say_ = $('say'); private timer = 0; private pool: HTMLElement[] = []; private turn = 0; private where = Object.assign(document.createElement('span'), { id: 'where' }); private away = 0; private hits = {} as Record<Member, number>; private led = $<HTMLCanvasElement>('count').getContext('2d')!; private n = -1;
  constructor() {
    const band = $('band'); for (const m of ORDER) { const { plate, name, part } = CREW[m], b = this.plates[m] = document.createElement('button'); b.type = 'button'; b.className = 'plate wait'; b.dataset.m = m; b.append(...([['no', plate], ['name', name], ['part', part]] as const).map(([c, t]) => Object.assign(document.createElement('span'), { className: c, textContent: t }))); b.addEventListener('click', () => this.onAsk?.(m)); for (const [e, on] of [['pointerenter', 1], ['focus', 1], ['pointerleave', 0], ['blur', 0]] as const) b.addEventListener(e, () => this.onHover?.(on ? m : undefined)); band.append(b); this.crew(m, 'wait'); }
    const air = $('air'); for (let i = 0; i < 34; i++) { const s = document.createElement('span'); s.className = 'peep'; s.addEventListener('animationend', () => s.classList.remove('go')); air.append(s); this.pool.push(s); } air.append(this.where);
  }
  say(text: string, small = '', secs = 0) { clearTimeout(this.timer); const e = this.say_; if (!text) { this.hush(); return; } e.classList.remove('on'); void e.offsetWidth; (e.children[0] as HTMLElement).textContent = text; (e.children[1] as HTMLElement).textContent = small; e.classList.add('on'); if (secs) this.timer = window.setTimeout(() => this.hush(), secs * 1000); }
  hush() { clearTimeout(this.timer); this.say_.classList.remove('on'); }
  crew(m: Member, state: 'wait' | 'next' | 'in') { const b = this.plates[m]; for (const s of ['wait', 'next', 'in']) b.classList.toggle(s, s === state); const { name, part } = CREW[m]; b.setAttribute('aria-label', state === 'wait' ? `${name}, ${part}. Ask them to play` : state === 'next' ? `${name}, ${part}. Coming in on the next bar` : `${name}, ${part}. Playing`); if (state !== 'in') { this.hits[m] = 0; b.style.setProperty('--hit', '0'); } }
  /** whoever plays, jumps */
  beat(hit: Record<Member, number>) { if (!this.root.classList.contains('crew')) return; for (const m of ORDER) { const k = this.plates[m].classList.contains('in') ? Math.min(1, hit[m]) : 0; if (Math.abs(k - (this.hits[m] ?? 0)) < .02) continue; this.hits[m] = k; this.plates[m].style.setProperty('--hit', k.toFixed(2)); } }
  count(n: number, shown: boolean) { $('count').classList.toggle('on', shown); if (n === this.n) return; this.n = n; digits(this.led, String(n).padStart(n < 100 ? 2 : 3, '0')); }
  get left() { return this.n < 0 ? 120 : this.n; }
  mode(m: Mode) { this.root.dataset.mode = m; if (m === 'idle') { this.hush(); this.root.classList.remove('crew', 'there'); } this.onMode?.(m); }
  act(a: string) { this.root.dataset.act = a; this.root.classList.toggle('crew', a === 'join'); this.onAct?.(a); }
  private recent: { x: number; y: number; w: number; h: number; at: number }[] = [];
  peep(word: string, x: number, y: number, size: number, before = false) {
    const s = this.pool[this.turn++ % this.pool.length], k = this.turn; s.classList.remove('go'); void s.offsetWidth; s.textContent = word; const now = performance.now(), px = Math.min(33.6, Math.max(17.6, innerWidth * .019)) * size, w = word.length * px * .7, h = px * 1.1, edge = w / 2 + 8, X = Math.min(innerWidth - edge, Math.max(edge, (x * .5 + .5) * innerWidth - (before ? w / 2 : 0))); let Y = Math.max(innerHeight * .12, (.5 - y * .5) * innerHeight);
    // a crowd shouts over itself, but it should still be possible to read it
    this.recent = this.recent.filter((r) => now - r.at < 720); const free = (y: number) => !this.recent.some((r) => Math.abs(r.x - X) < (r.w + w) / 2 && Math.abs(r.y - y) < (r.h + h) / 2); for (const j of [0, -1, 1, -2, 2, -3, 3]) if (free(Y + j * h)) { Y += j * h; break; } this.recent.push({ x: X, y: Y, w, h, at: now });
    s.style.cssText = `--x:${X.toFixed(0)}px;--y:${Y.toFixed(0)}px;--k:${size.toFixed(2)};--r:${(((k * 37) % 23) - 11)}deg;color:${INK[(k * 5) % INK.length]}`; s.classList.add('go');
  }
  note(address: string, x: number, y: number) { const w = this.where; w.textContent = address; const X = Math.min(innerWidth - 90, Math.max(90, (x * .5 + .5) * innerWidth)), Y = Math.max(70, (.5 - y * .5) * innerHeight - 34); w.style.transform = `translate(-50%, -100%) translate(${X.toFixed(0)}px, ${Y.toFixed(0)}px)`; w.classList.add('on'); clearTimeout(this.away); this.away = window.setTimeout(() => w.classList.remove('on'), 700); }
}

/** One red light, drawn in dots, that fills up while the city is being built. */
export class Loader {
  private g: CanvasRenderingContext2D; private box = $('load'); private canvas = this.box.querySelector('canvas')!; private to = 0; private k = 0; private raf = 0; private order: { x: number; y: number; at: number }[] = [];
  constructor() { this.g = this.canvas.getContext('2d')!; for (let y = 0; y < 17; y++) for (let x = 0; x < 17; x++) { const r = Math.hypot(x - 8, y - 8) / 8.5; if (r < .97) this.order.push({ x, y, at: r * .86 + (((x * 7 + y * 13) * 41) % 17) / 17 * .14 }); } const go = () => { this.k += (this.to - this.k) * .12; this.draw(); this.raf = requestAnimationFrame(go); }; go(); }
  got(f: number) { this.to = Math.max(this.to, f); }
  private draw() { const g = this.g, S = 20; g.clearRect(0, 0, 340, 340); for (const d of this.order) { const on = Math.min(1, Math.max(0, (this.k * 1.03 - d.at) * 9)), x = d.x * S + 10, y = d.y * S + 10; g.fillStyle = on > .02 ? `rgb(${60 + 195 * on | 0},${14 + 34 * on | 0},${16 + 14 * on | 0})` : '#24101a'; g.beginPath(); g.arc(x, y, 6.6 + on * .9, 0, 7); g.fill(); if (on > .5) { g.fillStyle = `rgba(255,${120 + 60 * on | 0},${96 + 40 * on | 0},${on * .8})`; g.beginPath(); g.arc(x, y, 2.7, 0, 7); g.fill(); } } }
  /** Grow or shrink until it sits exactly on top of the real one, then get out of the way. */
  async done(size: number, dx: number, dy: number, quick: boolean) { this.to = 1; const now = this.canvas.getBoundingClientRect().width, k = size / now; if (!quick) { await new Promise((r) => setTimeout(r, 260)); await this.canvas.animate([{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) scale(${k})` }], { duration: 420, easing: 'cubic-bezier(.5, 0, .2, 1)', fill: 'forwards' }).finished; } this.box.classList.add('going'); setTimeout(() => { cancelAnimationFrame(this.raf); this.box.remove(); }, 1000); }
}
