import type { Shape } from './solid';

interface Entry { n: number; t: number; unit: number; p: number; nor: number; att: number; i: number; uv?: number; meta?: Record<string, unknown> }
export interface Model extends Shape { meta: Record<string, unknown> }
/** Everything Blender made, unpacked. Numbers travel as steps from the one before, so they are added back up here. */
export async function loadModels(url: string): Promise<Map<string, Model[]>> {
  const r = await fetch(url); if (!r.ok) throw new Error(`${url}: ${r.status}`); let b = new Uint8Array(await r.arrayBuffer());
  if (b[0] === 0x1f && b[1] === 0x8b) b = new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); // some servers unpack it on the way
  const size = new DataView(b.buffer).getUint32(0, true), index = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + size))) as Record<string, Entry[]>, at = 4 + size;
  const wide = (o: number, n: number, k: number, step: number, out: Int16Array | Uint16Array, all = n * k) => { const lo = at + o, hi = lo + all; for (let c = 0; c < k; c++) for (let i = 0, a = 0; i < n; i++) { const j = c * n + i; a = (a + (b[lo + j] | (b[hi + j] << 8))) & 65535; out[i * step + c] = a; } };
  const make = (e: Entry): Model => {
    const n = e.n, pos = new Int16Array(n * 4), nor = new Int8Array(n * 4), att = new Uint8Array(n * 4), idx = n > 65535 ? new Uint32Array(e.t * 3) : new Uint16Array(e.t * 3); wide(e.p, n, 3, 4, pos); for (let i = 0; i < n; i++) pos[i * 4 + 3] = 1;
    for (let c = 0; c < 3; c++) for (let i = 0, a = 0, o = at + e.nor + c * n; i < n; i++) { a = (a + b[o + i]) & 255; nor[i * 4 + c] = a; }
    for (let i = 0, a = 0, o = at + e.att; i < n; i++) { att[i * 4] = b[o + i]; a = (a + b[o + n + i]) & 255; att[i * 4 + 1] = a; att[i * 4 + 2] = b[o + 2 * n + i]; }
    for (let i = 0, a = 0, lo = at + e.i, hi = lo + e.t * 3; i < e.t * 3; i++) { a += (b[lo + i] | (b[hi + i] << 8)) << 16 >> 16; idx[i] = a; }
    let uv: Uint16Array | undefined; if (e.uv !== undefined) { uv = new Uint16Array(n * 2); wide(e.uv, n, 2, 2, uv); } return { pos, nor, att, uv, idx, unit: e.unit, meta: e.meta ?? {} };
  };
  return new Map(Object.entries(index).map(([k, l]) => [k, l.map(make)]));
}
