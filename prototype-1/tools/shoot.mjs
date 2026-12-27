// Screenshots from real Chrome on the real GPU, several tabs at a time.
//   node tools/shoot.mjs <outdir> [WxH] name=<path?query> [name=<path?query> ...]
import puppeteer from 'puppeteer-core';
import { mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const [out, ...rest] = process.argv.slice(2);
const size = /^\d+x\d+$/.test(rest[0]) ? rest.shift() : '1280x800';
const [width, height] = size.split('x').map(Number), base = process.env.BASE ?? 'http://localhost:5190/';
const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync);
await mkdir(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: exe, headless: true, args: ['--use-angle=default', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars', '--mute-audio'] });
const jobs = rest.map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)]);
const run = async () => {
  for (let j = jobs.shift(); j; j = jobs.shift()) {
    const page = await browser.newPage(), log = [];
    page.on('console', (m) => ['error', 'warn'].includes(m.type()) && log.push(m.text().slice(0, 400)));
    page.on('pageerror', (e) => log.push('PAGEERROR ' + String(e).slice(0, 400)));
    await page.setViewport({ width, height });
    try {
      await page.goto(base + j[1], { waitUntil: 'domcontentloaded', timeout: 20000 });
      await page.waitForFunction(() => document.title === 'ready', { timeout: 25000 });
      const s = await page.evaluate(() => ({ ms: window.ms?.toFixed(1), calls: window.info?.calls, tris: window.info?.triangles }));
      await page.screenshot({ path: `${out}/${j[0]}.png` }); console.log(j[0], JSON.stringify(s), ...new Set(log));
    } catch (e) { console.log(j[0], 'FAILED', String(e).slice(0, 200), ...new Set(log)); }
    await page.close();
  }
};
await Promise.all([run(), run(), run()]);
await browser.close();
