// Pictures from the bench, in real Chrome on the real graphics card:
//   node tools/look.mjs <outdir> [WxH] name="look([..],[..],38,{..})" ...
import puppeteer from 'puppeteer-core';
import { existsSync, mkdirSync } from 'node:fs';
const [out, ...rest] = process.argv.slice(2), size = /^\d+x\d+$/.test(rest[0]) ? rest.shift() : '1280x720', [width, height] = size.split('x').map(Number), base = process.env.BASE ?? 'http://localhost:5193/'; mkdirSync(out, { recursive: true });
const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync);
const b = await puppeteer.launch({ executablePath: exe, headless: true, args: ['--use-angle=default', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars', '--mute-audio'] }), p = await b.newPage(), log = new Set();
p.on('console', (m) => ['error', 'warn'].includes(m.type()) && log.add(m.text().slice(0, 1500))); p.on('pageerror', (e) => log.add('PAGEERROR ' + String(e.stack ?? e).slice(0, 900)));
await p.setViewport({ width, height }); await p.goto(base + 'dev.html' + (process.env.Q ?? ''), { waitUntil: 'domcontentloaded' });
try { await p.waitForFunction(() => document.title === 'ready', { timeout: 40000 }); } catch { console.log('never ready', ...log); await b.close(); process.exit(1); }
for (const a of rest) { const i = a.indexOf('='), name = a.slice(0, i), r = await p.evaluate(async (s) => { const v = await eval(s); return v; }, a.slice(i + 1)); if (name.startsWith('?')) { console.log(name.slice(1), JSON.stringify(r)); continue; } await p.screenshot({ path: `${out}/${name}.jpg`, type: 'jpeg', quality: 90 }); console.log(name, r); }
if (log.size) console.log([...log].join('\n---\n')); await b.close();
