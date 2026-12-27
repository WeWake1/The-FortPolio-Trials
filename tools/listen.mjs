// Writes the site's sounds to WAV files, so they can be listened to and measured:  node tools/listen.mjs <outdir> [name ...]
import { mkdirSync, writeFileSync } from 'node:fs';
import * as S from '../src/sound/synth.ts';

const [out = 'sounds', ...only] = process.argv.slice(2), rate = 48000; mkdirSync(out, { recursive: true });
const all = {
  note: () => [S.note(rate)], chord: () => S.chord(rate), boom: () => [S.boom(rate)], crowd: () => S.crowd(rate),
  ...Object.fromEntries(Object.entries(S.loops).map(([k, f]) => [k, () => [f(rate)]])),
  drums: () => S.band.drums(rate), bass: () => S.band.bass(rate), guitars: () => S.band.guitars(rate), hall: () => S.hall(rate),
  mix: () => { const p = [S.band.drums(rate), S.band.bass(rate), S.band.guitars(rate)], k = [.6, .42, .4]; return [0, 1].map((c) => Float32Array.from(p[0][c], (_, i) => p.reduce((a, x, j) => a + x[c][i] * k[j], 0))); },
  lead64: () => [S.lead(rate, 64)], lead88: () => [S.lead(rate, 88)],
};
for (const [name, make] of Object.entries(all)) {
  if (only.length && !only.includes(name)) continue; const t = performance.now(), ch = make(), ms = performance.now() - t, n = ch[0].length, b = Buffer.alloc(44 + n * ch.length * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * ch.length * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(ch.length, 22); b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate * ch.length * 2, 28); b.writeUInt16LE(ch.length * 2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * ch.length * 2, 40);
  let top = 0, sum = 0, bad = 0; for (let i = 0; i < n; i++) ch.forEach((c, j) => { const v = c[i]; if (!Number.isFinite(v)) bad++; top = Math.max(top, Math.abs(v)); sum += v * v; b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v || 0)) * 32767), 44 + (i * ch.length + j) * 2); });
  writeFileSync(`${out}/${name}.wav`, b); console.log(name.padEnd(8), `${(n / rate).toFixed(2)} s`, `peak ${top.toFixed(2)}`, `rms ${(10 * Math.log10(sum / n / ch.length)).toFixed(1)} dB`, `${ms.toFixed(0)} ms`, bad ? `BROKEN ${bad}` : '');
}
