import { BAR, LOOP, when, type Hit } from '../song';

export const SPAN = BAR * LOOP;
/** A row of hits that can be asked what is still ringing. Everything that moves in time is worked out from these, so nothing can come loose from the music. */
export class Line {
  readonly at: Float32Array;
  constructor(readonly hits: Hit[]) { this.at = Float32Array.from(hits, (h) => when(h.s)); }
  /** adds up f(seconds since, hit) over whatever was struck in the last `back` seconds, but not before second `from` */
  sum(t: number, f: (a: number, h: Hit, i: number) => number, back = 1.2, from = 0) {
    if (t < from - .02) return 0; const u = ((t % SPAN) + SPAN) % SPAN; let s = 0; for (let i = 0; i < this.at.length; i++) { let a = u - this.at[i]; if (a < 0) a += SPAN; if (a < back && t - a >= from - .02) s += f(a, this.hits[i], i); } return s;
  }
  /** the last one struck, and how long ago */
  last(t: number, from = 0): [Hit, number, number] | undefined { if (t < from - .02) return; const u = ((t % SPAN) + SPAN) % SPAN; let best = 1e9, k = -1; for (let i = 0; i < this.at.length; i++) { let a = u - this.at[i]; if (a < 0) a += SPAN; if (a < best) { best = a; k = i; } } return t - best >= from - .02 ? [this.hits[k], best, k] : undefined; }
  /** every one that falls between two moments; `at` is in seconds of the song */
  between(a: number, b: number, f: (at: number, h: Hit) => void) { for (let lap = Math.floor(a / SPAN) * SPAN; lap < b; lap += SPAN) for (let i = 0; i < this.at.length; i++) { const t = lap + this.at[i]; if (t >= a && t < b) f(t, this.hits[i]); } }
}
/** what something on springs does after a knock */
export const spring = (a: number, stop = 7, quick = 20) => a <= 0 ? 0 : Math.exp(-stop * a) * Math.sin(quick * a) * 1.7;
export const fade = (a: number, quick = 8) => a < 0 ? 0 : Math.exp(-quick * a);
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const smooth = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** gets there quickly and settles gently, whatever the frame rate */
export const chase = (x: number, to: number, rate: number, dt: number) => x + (to - x) * (1 - Math.exp(-rate * dt));
