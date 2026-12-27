// A contact sheet of the film:  node tools/reel.mjs <out.jpg> [WxH] [columns] t t t ...
import puppeteer from 'puppeteer-core';
import { existsSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';

const [out, ...rest] = process.argv.slice(2), size = /^\d+x\d+$/.test(rest[0]) ? rest.shift() : '960x540', cols = /^c\d+$/.test(rest[0]) ? Number(rest.shift().slice(1)) : 3, [width, height] = size.split('x').map(Number), base = process.env.BASE ?? 'http://localhost:5190/';
const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync);
const browser = await puppeteer.launch({ executablePath: exe, headless: true, args: ['--use-angle=default', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars', '--mute-audio'] });
const page = await browser.newPage(), log = new Set(); page.on('console', (m) => ['error', 'warn'].includes(m.type()) && !/404/.test(m.text()) && log.add(m.text().slice(0, 600))); page.on('pageerror', (e) => log.add('PAGEERROR ' + String(e.stack ?? e).slice(0, 600)));
await page.setViewport({ width, height }); await page.goto(base + 'dev.html', { waitUntil: 'domcontentloaded' });
try { await page.waitForFunction(() => document.title === 'ready', { timeout: 25000 }); } catch { console.log('never ready', ...log); await browser.close(); process.exit(1); }
const data = await page.evaluate(async (ts, w, h, cols) => {
  const c = document.createElement('canvas'), k = Math.min(1, 1000 / w), x = c.getContext('2d'); c.width = w * k * cols; c.height = h * k * Math.ceil(ts.length / cols); x.font = '20px sans-serif'; x.fillStyle = '#fff';
  for (const [i, t] of ts.entries()) { typeof t === 'number' ? window.show(t) : eval(t); const px = (i % cols) * w * k, py = Math.floor(i / cols) * h * k; x.drawImage(document.querySelector('canvas'), px, py, w * k, h * k); x.fillText(String(t).slice(0, 80), px + 8, py + 24); }
  return c.toDataURL('image/jpeg', .9);
}, rest.map((t) => (isNaN(Number(t)) ? t : Number(t))), width, height, cols);
await writeFile(out, Buffer.from(data.split(',')[1], 'base64')); if (log.size) console.log(...log); await browser.close();
