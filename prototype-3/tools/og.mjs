// The picture for shared links: the street as it is before anyone honks, so that it gives nothing away. Needs the dev server, and Python for the last step.
import puppeteer from 'puppeteer-core';
import { execFileSync } from 'node:child_process';
import { existsSync, unlinkSync } from 'node:fs';
const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync), base = process.env.BASE ?? 'http://localhost:5193/', raw = 'public/og.png';
const b = await puppeteer.launch({ executablePath: exe, headless: true, args: ['--use-angle=default', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars', '--mute-audio'] }), p = await b.newPage(); p.on('pageerror', (e) => console.log('PAGEERROR', String(e)));
await p.setViewport({ width: 1200, height: 630, deviceScaleFactor: 2 }); await p.goto(base + 'dev.html?quality=high', { waitUntil: 'domcontentloaded' }); await p.waitForFunction(() => document.title === 'ready', { timeout: 60000 });
await p.evaluate(() => { const c = window.city; c.resize(2400, 1260); window.at(-1); const s = window.play; s.calm = true; s.lens.grain = 0; s.lens.vignette = .3; const eye = [94.35, 1.72, .35], to = [118, 2.75, .35]; s.onLook = () => { const d = Math.hypot(to[0] - eye[0], to[1] - eye[1], to[2] - eye[2]); return { x: to[0], y: to[1], z: to[2], d, tilt: Math.asin((eye[1] - to[1]) / d) * 57.29578, turn: 0, fov: 37, blur: .0042, focus: 7.8 }; }; s.rig.ease(s.now, .001); for (let i = 0; i < 4; i++) s.tick(1 / 60); });
await p.screenshot({ path: raw, type: 'png' }); await b.close();
execFileSync('python', ['-c', "from PIL import Image; i = Image.open('public/og.png').convert('RGB'); i.resize((1200, 630), Image.LANCZOS).save('public/og.jpg', quality=88, optimize=True, progressive=True)"]); unlinkSync(raw); console.log('public/og.jpg');
