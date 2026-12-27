// Takes the pictures that the plain page and link previews use. Run it again after changing a shape, a finish or the lettering.
//   npm run dev, then in another terminal: node tools/stills.mjs
import puppeteer from 'puppeteer-core';
import { mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const base = process.env.BASE ?? 'http://localhost:5190/', sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync);
await mkdir('public/stills', { recursive: true });
const browser = await puppeteer.launch({ executablePath: exe, headless: true, args: ['--use-angle=default', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars', '--mute-audio'] });
const page = await browser.newPage();
await page.setViewport({ width: 1000, height: 700 });
await page.goto(base, { waitUntil: 'domcontentloaded' }); await page.waitForFunction(() => window.site && document.documentElement.classList.contains('ready'), { timeout: 9000 });
// no words and no controls: the shape gets the whole picture
await page.addStyleTag({ content: '.staged .panel { grid-template-columns: 1px 1fr 1px !important; } .dock { width: 1px !important; } .copy, .parts, .dock, .top, .shade, #labels { visibility: hidden !important; }' });
const shot = async (id, h, w, tall, path) => {
  await page.setViewport({ width: w, height: tall }); await sleep(350);
  await page.evaluate((id, h) => { const s = site.track.stops[site.track.find(id)]; window.scrollTo(0, s.from + (s.to - s.from) * h); site.snap(); }, id, h); await sleep(500);
  await page.screenshot({ path, type: 'jpeg', quality: 84 }); console.log(path);
};
await shot('top', 0, 1200, 630, 'public/og.jpg');
for (const id of ['top', 'pallet-maker', 'orderflow', 'deepfake', 'sentinel', 'flight-ai']) await shot(id, id === 'deepfake' ? .3 : 0, 1200, 750, `public/stills/${id}.jpg`);
await browser.close();
