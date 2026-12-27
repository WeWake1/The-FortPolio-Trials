// The visitor's hands: dragging across the strings, pressing a fret, mashing the keyboard.
import * as THREE from 'three';
import { BAR, OPEN, SHAPES, STEP } from '../song';
import type { Sound } from '../sound/sound';
import type { City } from '../world/city';
import { clamp, fade } from './line';
import { kind, Solo, type Fret } from './solo';

const MAIN = ['E', 'A', 'D', 'G', 'B', 'E'], nth = (n: number) => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th');
export class Play {
  /** the strings can be touched at all */ open = false;
  /** 0..11, how hard the visitor is going at it */ heat = 0;
  /** the second of the song at which the visitor last did anything */ last = -99; count = 0;
  /** loudness of the visitor's notes in eight bands, low to high */ readonly bands = new Float32Array(8);
  /** told where a note was played, as an address */ onNote?: (address: string, x: number, z: number, force: number, own: boolean) => void;
  private ray = new THREE.Vector3(); private was?: { x: number; z: number; at: number }; private queue: { at: number; f: Fret; force: number; own: boolean }[] = []; private slot = 0; private press_ = -9; private held = new Set<string>(); private ghosts = 0; private solo = new Solo();
  constructor(private city: City, private sound: Sound) {}

  /** the ground under a point of the picture (-1..1, up is up) */
  ground(nx: number, ny: number) { const c = this.city.camera, e = c.position, r = this.ray.set(nx, ny, .5).unproject(c).sub(e); if (r.y > -1e-4) return; const k = -e.y / r.y; return { x: e.x + r.x * k, z: e.z + r.z * k, d: k * r.length() }; }
  fretAt(x: number) { const { frets, board, nutX } = this.city.plan.d; if (x < board || x > nutX) return 0; let n = 1; while (n < 22 && frets[n - 1] > x) n++; return n; }
  /** the middle of a fret, where a finger would go */
  fretX(n: number) { const { frets, nutX } = this.city.plan.d; return n < 1 ? 60 : (frets[n - 1] + (n > 1 ? frets[n - 2] : nutX)) / 2; }
  address(string: number, fret: number) { return fret ? `${nth(fret)} Cross, ${MAIN[string]} Main` : `${MAIN[string]} Main`; }

  // --- one string at a time, as the pointer goes over it
  private touch(i: number, x: number, force: number, t: number, at = 0) {
    const bar = Math.floor(Math.max(0, t) / BAR) % 4, fret = this.fretAt(x), shape = SHAPES[bar][i], midi = kind(OPEN[i] + (fret || Math.max(0, shape))); this.sound.pick(i, midi, force, at ? this.sound.now + at : 0, false, clamp((x - 130) / 300, -.6, .6)); this.show(i, x, force, midi, this.address(i, fret), true); this.last = t; this.count++; this.heat = Math.min(11, this.heat + .16 * force);
  }
  private show(i: number, x: number, force: number, midi: number, address: string, own: boolean) { const s = this.city.strings, z = this.city.plan.string(i, x), b = clamp(Math.floor((midi - 40) / 6), 0, 7); s.pluck(i, x, .55 + .75 * force); this.bands[b] = Math.max(this.bands[b], .5 + .5 * force); this.onNote?.(address, x, z, force, own); }
  move(nx: number, ny: number, t: number, down: boolean) {
    const g = this.ground(nx, ny), p = this.was, now = performance.now(); this.was = g && { x: g.x, z: g.z, at: now }; if (!g || !p || !this.open) return; const { plan } = this.city, quick = Math.hypot(g.x - p.x, g.z - p.z) / Math.max(4, now - p.at), hits: [number, number][] = [];
    for (let i = 0; i < 6; i++) { const a = p.z - plan.string(i, p.x), b = g.z - plan.string(i, g.x); if (a * b >= 0) continue; const k = a / (a - b), x = p.x + (g.x - p.x) * k; if (x > -4 && x < plan.d.posts[i][0]) hits.push([k, i]); }
    // a fast sweep covers several strings between two frames; let them fall one after the other
    hits.sort((a, b) => a[0] - b[0]).forEach(([k, i], n) => this.touch(i, p.x + (g.x - p.x) * k, clamp((down ? .5 : .3) + quick * .5, .25, 1), t, n * .011));
  }
  /** A finger put down on one string. */
  press(nx: number, ny: number, t: number) { const g = this.ground(nx, ny); if (!g || !this.open) return false; const { plan } = this.city; if (g.x < -14 || g.x > plan.d.nutX) return false; let best = -1, gap = plan.spacing(g.x) * .75; for (let i = 0; i < 6; i++) { const d = Math.abs(g.z - plan.string(i, g.x)); if (d < gap) { gap = d; best = i; } } if (best < 0) return false; this.touch(best, g.x, .95, t); return true; }
  forget() { this.was = undefined; }
  private down = true;
  /** All six at once, or nearly: whatever key it was decides how far up the neck. */
  strum(want: number, t: number) { const x = this.fretX(clamp(Math.round((want - 58) / 2), 0, 14)), d = this.down = !this.down; for (let i = 0; i < 6; i++) this.touch(d ? 5 - i : i, x, .62, t, i * .013); }

  // --- mashing. When to play is up to the visitor; what to play is not
  private note(want: number, force: number, t: number, own: boolean) {
    const s = this.sound, grid = STEP / 2, m = t + s.lag; if (this.slot * grid - m > 1) this.slot = 0; this.slot = Math.max(Math.ceil((m + .008) / grid), this.slot + 1); if (this.slot * grid - m > .34) { this.slot--; return; } const at = this.slot * grid, f = this.solo.next(want, Math.floor(at / BAR) % 4, m - this.press_ > .45, this.slot % 8 === 0); s.sing(f.midi, s.when(at), 1e9, force); this.queue.push({ at, f, force, own });
    if (own) { this.heat = Math.min(11, this.heat + .14 * clamp((m - this.press_) / .2, .25, 1)); this.last = t; this.count++; } this.press_ = m;
  }
  key(id: string, want: number, force: number, t: number) { if (!this.open) return; this.held.add(id); this.note(want, force, t, true); }
  lift(id: string, t: number) { if (!this.held.delete(id) || this.held.size) return; const s = this.sound; s.choke(Math.max(s.now + .02, s.when(this.slot * STEP / 2 + .1))); void t; }
  /** nobody is playing, so the city does it: phrases with breaths in them */
  ghost(t: number) { const m = t + this.sound.lag + .06, n = Math.floor(m / STEP); if (n === this.ghosts) return; this.ghosts = n; if (m - this.press_ < .1) return; if ([6, 7, 14, 15, 23, 29, 30, 31].includes(n % 32)) { this.sound.choke(this.sound.now); return; } this.note(70 + 11 * Math.sin(n * .19), .72, t, false); }
  /** the song has jumped, so the grid that notes fall on starts again */
  rewind() { this.slot = this.ghosts = 0; this.press_ = -9; this.queue.length = 0; this.last = -99; }
  hush() { this.held.clear(); this.queue.length = 0; this.sound.choke(this.sound.now); }

  update(t: number, dt: number) {
    while (this.queue.length && this.queue[0].at <= t) { const { f, force, own } = this.queue.shift()!; this.show(f.string, this.fretX(f.fret), force, f.midi, this.address(f.string, f.fret), own); }
    for (let b = 0; b < 8; b++) this.bands[b] *= fade(dt, 5); this.heat = Math.max(0, this.heat - dt * (t - this.last > .8 ? .8 : .12));
  }
  reset() { this.hush(); this.heat = 0; this.last = -99; this.count = this.slot = this.ghosts = 0; this.press_ = -9; this.open = false; this.was = undefined; }
}
