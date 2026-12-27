// plain pages: quick view, and the main page with WebGL switched off
import puppeteer from 'puppeteer-core';
const [out, base = 'http://localhost:5190/'] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--hide-scrollbars', ...(process.env.NOGL ? ['--disable-gpu', '--disable-3d-apis'] : [])] });
const p = await b.newPage(), log = []; p.on('console', (m) => m.type() === 'error' && log.push(m.text().slice(0, 200))); p.on('pageerror', (e) => log.push('PAGEERROR ' + e)); p.on('requestfailed', (r) => log.push('failed ' + r.url()));
for (const [n, w, h, u] of process.env.NOGL ? [['flat', 1280, 900, ''], ['flatp', 390, 844, '']] : [['quick', 1280, 900, 'quick/'], ['quickp', 390, 844, 'quick/']]) {
  await p.setViewport({ width: w, height: h }); await p.goto(base + u, { waitUntil: 'networkidle0', timeout: 15000 }); await p.screenshot({ path: `${out}/${n}.png`, fullPage: true });
}
console.log(process.env.NOGL ? 'flat' : 'quick', 'ok', ...new Set(log)); await b.close();
