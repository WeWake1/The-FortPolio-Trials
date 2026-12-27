// Writes the site's sounds to WAV files, so they can be listened to and measured:  node tools/listen.mjs <outdir> [name ...]
import { mkdirSync, writeFileSync } from 'node:fs';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
import { BANK } from '../src/sound/bank.ts';
import { MIX, SOUNDS } from '../src/sound/mix.ts';
import { eq } from '../src/sound/synth.ts';

const rate = 48000;
function save(file, ch) {
  const n = ch[0].length, b = Buffer.alloc(44 + n * ch.length * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + n * ch.length * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(ch.length, 22); b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate * ch.length * 2, 28); b.writeUInt16LE(ch.length * 2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * ch.length * 2, 40);
  let top = 0, sum = 0, bad = 0; for (let i = 0; i < n; i++) ch.forEach((c, j) => { const v = c[i]; if (!Number.isFinite(v)) bad++; top = Math.max(top, Math.abs(v)); sum += v * v; b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v || 0)) * 32767), 44 + (i * ch.length + j) * 2); }); writeFileSync(file, b);
  const band = (lo, hi) => { const x = ch[0].slice(); eq(x, rate, 'high', lo, .7); eq(x, rate, 'low', hi, .7); let s = 0; for (const v of x) s += v * v; return (10 * Math.log10(s / n + 1e-12)).toFixed(0).padStart(4); };
  return `${(n / rate).toFixed(2)} s  peak ${top.toFixed(2)}  rms ${(10 * Math.log10(sum / n / ch.length)).toFixed(1)} dB  bands ${[[20, 90], [90, 250], [250, 800], [800, 2500], [2500, 7000], [7000, 16000]].map(([a, z]) => band(a, z)).join('')}${bad ? `  BROKEN ${bad}` : ''}`;
}
if (isMainThread) {
  const [out = 'sounds', ...only] = process.argv.slice(2); mkdirSync(out, { recursive: true }); const names = SOUNDS.filter((n) => !only.length || only.includes(n)), mixes = Object.keys(MIX).filter((m) => !only.length || only.includes('mix')), jobs = [...names.map((n) => ['one', n]), ...mixes.map((m) => ['mix', m])], say = new Map(); let next = 0;
  await Promise.all(Array.from({ length: Math.min(4, jobs.length) }, () => new Promise((done) => { const w = new Worker(fileURLToPath(import.meta.url), { workerData: { out } }), go = () => next < jobs.length ? w.postMessage(jobs[next++]) : (w.terminate(), done()); w.on('message', ([k, line]) => { say.set(k, line); go(); }); w.on('error', (e) => { console.log(String(e.stack)); done(); }); go(); })));
  for (const [, n] of jobs) console.log(n.padEnd(14), say.get(n)); console.log('all of it, one after another:', [...say.values()].reduce((a, l) => a + +(/(\d+) ms/.exec(l)?.[1] ?? 0), 0), 'ms');
} else parentPort.on('message', ([kind, name]) => {
  const t = performance.now(); let ch; if (kind === 'one') ch = BANK[name](rate); else { const p = Object.entries(MIX[name]).map(([n, k]) => [BANK[n](rate), k]), n = p[0][0][0].length; ch = [0, 1].map((c) => { const x = new Float32Array(n); for (const [s, k] of p) { const y = s[Math.min(c, s.length - 1)]; for (let i = 0; i < n; i++) x[i] += y[i] * k; } return x; }); }
  const ms = performance.now() - t; parentPort.postMessage([name, `${save(`${workerData.out}/${kind === 'mix' ? 'mix-' : ''}${name}.wav`, ch)}  ${ms.toFixed(0)} ms`]);
});
