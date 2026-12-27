/** Where everything stands. Made by tools/plan.py from the traced outline of the guitar. East (+x) runs up the neck, south (+z) is the thin-string side, metres. */
export interface PlanFile {
  scale: number; types: string[]; size: Record<string, [number, number]>; stop: number; named: Record<string, number>;
  bridge: number; nut: number; nutX: number; board: number; frets: number[]; dots: [number, number][]; station: [number, number, number, number];
  knobs: [number, number, number][]; switch: [number, number, number]; jack: [number, number]; straps: [number, number][]; posts: [number, number][]; buttons: [number, number][];
  pickups: [number, number, number, number][]; amp: [number, number, number, number]; lake: [number, number, number, number]; metro: number;
  near: [number, number, number, number]; far: [number, number, number, number]; blobs: Record<string, { at: number; n: number; k: number }>;
}
export interface Rows { n: number; k: number; a: Int16Array }

export class Plan {
  constructor(readonly d: PlanFile, private bin: ArrayBuffer) {}
  rows(name: string): Rows { const b = this.d.blobs[name]; return { n: b.n, k: b.k, a: new Int16Array(this.bin, b.at, b.n * b.k) }; }
  /** metres between two strings at this place along the neck */
  spacing(x: number) { const { bridge, nut, nutX } = this.d; return bridge + (nut - bridge) * Math.min(1.12, Math.max(-.2, x / nutX)); }
  /** where string i (0 is the low E) is at x */
  string(i: number, x: number) { const { nutX, posts } = this.d; if (x <= nutX) return (i - 2.5) * this.spacing(x); const a = (i - 2.5) * this.spacing(nutX), [px, pz] = posts[i], k = Math.min(1, (x - nutX) / (px - nutX)); return a + (pz - a) * k; }
  neckHalf(x: number) { const S = this.d.scale; return (42 + 15 * (648 - x / S) / (648 - 181.84)) * S / 2; }
}
export async function loadPlan(base: string) {
  const get = async (f: string) => { const r = await fetch(base + f); if (!r.ok) throw new Error(`${f}: ${r.status}`); return r; };
  const [d, bin] = await Promise.all([get('plan.json').then((r) => r.json() as Promise<PlanFile>), get('plan.bin').then((r) => r.arrayBuffer())]);
  return new Plan(d, bin);
}
/** the same numbers every time */
export function dice(seed: number) { let a = seed | 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
