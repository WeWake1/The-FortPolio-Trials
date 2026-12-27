// Takes the picture that shows up when someone shares the link:  npm run dev, then node tools/og.mjs
import puppeteer from 'puppeteer-core';
import { existsSync } from 'node:fs';
const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync), b = await puppeteer.launch({ executablePath: exe, headless: true, args: ['--use-angle=default', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio', '--hide-scrollbars'] }), p = await b.newPage();
await p.setViewport({ width: 1200, height: 630 }); await p.goto(process.env.BASE ?? 'http://localhost:5190/', { waitUntil: 'domcontentloaded' }); await p.waitForFunction(() => window.site, { timeout: 30000 });
await p.addStyleTag({ content: 'header, main, .shade, #clock, #run { display: none !important; }' }); await p.evaluate(async () => { site.hold = true; const { film, w, show } = site; film.shift.set(0, 0); show.land({ beat: 0, bar: 0, heat: 11, loud: .8 }, 1.9, 3, .016); w.pipe.cut(); w.draw(film.lens, 3, .016, film.scene); });
await p.screenshot({ path: process.argv[2] ?? 'public/og.jpg', type: 'jpeg', quality: 86 }); await b.close();
