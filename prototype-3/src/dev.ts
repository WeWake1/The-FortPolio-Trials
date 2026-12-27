// The city on a bench: dev.html, then look(...) draws it from anywhere.
import '@fontsource-variable/baloo-tamma-2/wght.css';
import '@fontsource/shrikhand/400.css';
import * as THREE from 'three';
import { G } from './gfx/shared';
import { lens } from './gfx/pipeline';
import { Show } from './show/show';
import { Sound } from './sound/sound';
import { City } from './world/city';
import { BRAKE, HEAD, KINDS, ROW } from './world/traffic';

const q = new URLSearchParams(location.search), city = new City(document.querySelector('canvas')!, (q.get('quality') ?? 'high') as 'high'); await Promise.all([document.fonts.load("800 40px 'Baloo Tamma 2 Variable'"), document.fonts.load("600 40px 'Baloo Tamma 2 Variable'", 'ವಿವೇಕ್'), document.fonts.load('400 40px Shrikhand')]); await city.load('/'); const l = lens();
city.resize(innerWidth, innerHeight); city.camera.aspect = innerWidth / innerHeight;
/** draw from here to there; `o` may change the lens, the light and the state of the jam */
const look = (eye: number[], at: number[], fov = 38, o: Record<string, unknown> = {}) => {
  const c = city.camera, t = (o.time as number) ?? 3; c.position.set(eye[0], eye[1], eye[2]); c.up.set(0, 1, 0); if (o.up) c.up.fromArray(o.up as number[]); c.lookAt(at[0], at[1], at[2]); c.fov = fov; c.near = eye[1] > 30 ? 4 : .15; c.far = 9000; c.updateProjectionMatrix(); Object.assign(l, lens(), { focus: c.position.distanceTo(new THREE.Vector3(...(at as [number, number, number]))), blur: 0 }, o.lens ?? {});
  G.uDusk.value = (o.dusk as number) ?? 1; G.uLamp.value = (o.lamp as number) ?? 1; city.strings.u.uBase.value = (o.strings as number) ?? 0; const T = city.traffic, paintIt = o.guitar as number ?? 0; for (let i = 0; i < T.n; i++) { T.rows[i * ROW + BRAKE] = T.white[i] ? 1 - paintIt : 1; T.rows[i * ROW + HEAD] = T.white[i] ? paintIt : 0; } (o.f as ((c: City) => void) | undefined)?.(city);
  city.pipe.cut(); city.draw(l, t); city.draw(l, t); const gl = city.pipe.renderer.getContext(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); return city.pipe.renderer.info.render.triangles;
};
/** one of each kind on the empty road, turned as asked: show(['auto', 'truck'], -150) then look(...) with { f: keep } */
const show = (kinds: string[], turn = 0, gap = 4, at = [160, 0]) => { const T = city.traffic; if (!home) home = T.rows.slice(); T.rows.set(home); for (let i = 0; i < T.n; i++) T.rows[i * ROW + 1] = -100; kinds.forEach((k, j) => { const [name, which = 0] = k.split(':'), t = KINDS.indexOf(name as 'auto'); let n = +which; for (let i = 0; i < T.n; i++) if (T.type[i] === t && n-- === 0) { T.rows.set([at[0], 0, at[1] + (j - (kinds.length - 1) / 2) * gap, turn * Math.PI / 180], i * ROW); break; } }); }; let home: Float32Array | undefined;
/** milliseconds a frame takes on this machine, once warm */
const time = async (n = 40) => { const gl = city.pipe.renderer.getContext(), b = new Uint8Array(4), t: number[] = []; for (let i = 0; i < n; i++) { const s = performance.now(); city.draw(l, 3 + i * .016); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, b); t.push(performance.now() - s); if (i % 8 === 7) await new Promise(requestAnimationFrame); } t.sort((a, b) => a - b); return +t[n >> 1].toFixed(2); };
/** the whole show without sound or page: `await at(64.5)` runs it to that second as fast as it will go, and draws */
let play: Show | undefined; const said: string[] = [], at = (t: number, before?: (s: Show) => void) => {
  if (!play) { const page = { say: (a: string, b?: string) => { said.push(`${play?.t.toFixed(1)} ${a} ${b ?? ''}`); }, hush() {}, crew() {}, count() {}, mode() {}, act: (a: string) => { said.push(`${play?.t.toFixed(1)} [${a}]`); }, peep() {}, note() {} }; play = new Show(city, new Sound(8000, 1), page); play.frame(innerWidth / innerHeight); }
  const s = play; before?.(s); s.blind = true; const dt = 1 / 60; if (t >= 0 && s.mode === 'idle') (s as unknown as { begin(): void }).begin(); if (t < 0) for (let i = 0; i < 60; i++) s.tick(dt); else for (let i = 0; i < 60000 && s.t < t; i++) s.tick(s.t < t - 1.6 ? 1 / 20 : dt); s.blind = false; city.pipe.cut(); s.tick(1e-4); if (s.lens.trail > 0) { s.t -= 1.3; for (let i = 0; i < 78; i++) s.tick(dt); } s.tick(1e-4); const gl = city.pipe.renderer.getContext(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); return `${s.t.toFixed(2)} s`;
};
Object.assign(window, { city, look, show, time, G, THREE, l, at, said }); Object.defineProperty(window, 'play', { get: () => play }); document.title = 'ready';
