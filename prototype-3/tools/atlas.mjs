// Draws all the painted lettering in Chrome (which knows how to set Kannada) and saves it as one picture. Needs the dev server.
import puppeteer from 'puppeteer-core';
import { execFileSync } from 'node:child_process';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--hide-scrollbars'] }), p = await b.newPage(); p.on('pageerror', (e) => console.log(String(e))); p.on('console', (m) => m.type() === 'error' && console.log(m.text()));
await p.setViewport({ width: 2048, height: 2304 }); await p.goto((process.env.BASE ?? 'http://localhost:5193/') + 'tools/art/atlas.html'); await p.waitForFunction(() => document.title === 'ready', { timeout: 20000 }); await p.screenshot({ path: process.argv[2] ?? 'blender/build/atlas.png', omitBackground: true }); await b.close();
execFileSync('python', ['-c', `
from PIL import Image
import numpy as np
from scipy.ndimage import distance_transform_edt
a = np.array(Image.open('${process.argv[2] ?? 'blender/build/atlas.png'}').convert('RGBA')); solid = a[..., 3] > 8; i = distance_transform_edt(~solid, return_distances=False, return_indices=True)
a[..., :3] = a[..., :3][tuple(i)]  # carry the colours outwards, so that edges do not turn dark when it shrinks
Image.fromarray(a).save('public/city/atlas.webp', quality=88, alpha_quality=80, method=6)`]); console.log('ok');
