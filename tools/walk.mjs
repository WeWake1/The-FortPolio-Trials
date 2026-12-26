// Screenshots of the real page at chosen places on the scroll track. One page is reused for all of them.
//   node tools/walk.mjs <outdir> [WxH] <name>=<section>[@h|+t][?query][::script] ...
// @h stands inside a section (0..1), +t is in the air on the way to the next one, ::script runs before the picture.
import puppeteer from 'puppeteer-core';
import { mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const [out, ...rest] = process.argv.slice(2), size = /^\d+x\d+$/.test(rest[0]) ? rest.shift() : '1280x800';
const [width, height] = size.split('x').map(Number), base = process.env.BASE ?? 'http://localhost:5190/', phone = width < 700;
const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync);
await mkdir(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: exe, headless: true, args: ['--use-angle=default', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars', '--mute-audio'] });
const page = await browser.newPage(), log = new Set(), t0 = Date.now();
page.on('console', (m) => ['error', 'warn'].includes(m.type()) && !/X3595|favicon|404/.test(m.text()) && log.add(m.text().slice(0, 300)));
page.on('pageerror', (e) => log.add('PAGEERROR ' + String(e.stack ?? e).slice(0, 500)));
await page.setViewport({ width, height, deviceScaleFactor: phone ? 2 : 1, hasTouch: phone, isMobile: phone });
if (process.env.CALM) await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
let at = null;
for (const a of rest) {
  const [where, act] = a.split('::'), m = /^([^=]+)=([\w-]+)(?:@([\d.]+)|\+([\d.]+))?(\?.*)?$/.exec(where), [, name, id] = m, h = Number(m[3] ?? .5), t = m[4] && Number(m[4]), q = m[5] ?? '';
  try {
    if (q !== at) { await page.goto(base + q, { waitUntil: 'domcontentloaded', timeout: 8000 }); await page.waitForFunction(() => window.site && document.documentElement.classList.contains('ready'), { timeout: 8000 }); at = q; await new Promise((r) => setTimeout(r, 900)); }
    await page.evaluate(({ id, h, t }) => { const s = site.track.stops, i = site.track.find(id); window.scrollTo(0, t ? s[i].to + (s[i + 1].from - s[i].to) * t : s[i].from + (s[i].to - s[i].from) * h); site.snap(); }, { id, h, t });
    if (act) await page.evaluate(act);
    await new Promise((r) => setTimeout(r, Number(process.env.WAIT ?? 450)));
    await page.screenshot({ path: `${out}/${name}.png` });
  } catch (e) { console.log(name, 'FAILED', String(e).slice(0, 200)); if (at === null) break; }
}
console.log(size, rest.length, 'shots', ((Date.now() - t0) / 1000).toFixed(1) + 's', ...log);
await browser.close();
