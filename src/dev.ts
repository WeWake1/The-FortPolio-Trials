// The film on a bench: dev.html, then show(t) draws one moment of it.
import * as THREE from 'three';
import { Film } from './film';
import { Show } from './show';
import { World } from './world/world';

const q = new URLSearchParams(location.search), w = new World(document.querySelector('canvas')!, (q.get('quality') ?? 'high') as 'high'); await w.load('/model/');
const wave = new Float32Array(512).map((_, i) => { const t = i / 512 * Math.PI * 2; return Math.tanh(2.2 * (Math.sin(t) + .5 * Math.sin(2 * t + 1) + .35 * Math.sin(3 * t + 2) + .2 * Math.sin(5 * t))) * .8; });
const film = new Film(w, wave), gig = new Show(film);
const fit = () => { const tall = innerWidth / innerHeight < 1; w.hold(new THREE.Vector3(0, 11, 0), tall ? 1.22 : .3); w.stage.layoutSign(tall); w.resize(innerWidth, innerHeight); film.frame(innerWidth / innerHeight); }; fit();
const show = (t: number, time = 3) => { film.set(t, time, 1); w.pipe.cut(); w.draw(film.lens, time, 0, film.scene); w.draw(film.lens, time, 0, film.scene); const gl = w.pipe.renderer.getContext(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); };
/** the same moment from somewhere else */
const look = (t: number, eye: number[], at: number[], fov: number, blur: number) => { film.set(t, 3, 1); const s = film.now; s.eye.set(eye[0], eye[1], eye[2]); s.at.set(at[0], at[1], at[2]); s.up.set(0, 1, 0); s.fov = fov; s.blur = blur; s.focus = s.eye.distanceTo(s.at); film.shoot(s, .02, 0); w.pipe.cut(); w.draw(film.lens, 3, 0, film.scene); w.draw(film.lens, 3, 0, film.scene); };
/** the same, measured in the guitar's own space, with the string pulled further */
const lookg = (t: number, eye: number[], at: number[], up: number[], fov: number, blur: number, pull = .1, f?: () => void) => { film.set(t, 3, 1); w.strings.u.uPull.value = pull; const s = film.now, m = w.held.matrix; s.eye.set(eye[0], eye[1], eye[2]).applyMatrix4(m); s.at.set(at[0], at[1], at[2]).applyMatrix4(m); s.up.set(up[0], up[1], up[2]).transformDirection(m); s.fov = fov; s.blur = blur; s.focus = s.eye.distanceTo(s.at); f?.(); film.shoot(s, .01, 0); w.pipe.cut(); w.draw(film.lens, 3, 0, film.scene); w.draw(film.lens, 3, 0, film.scene); };
show(Number(q.get('t') ?? 0)); const draw = () => { w.pipe.cut(); w.draw(film.lens, 3, 0, film.scene); w.draw(film.lens, 3, 0, film.scene); };
/** one moment of the concert from one of its cameras */
const jam = (view: number, heat: number, beat: number, lean = 0) => { gig.reset(); gig.play({ midi: 76, string: 4, fret: 12 }, 1); w.strings.u.uAmp.value[4] = .05; gig.concert({ beat, bar: Math.floor(beat / 4), heat, loud: .6 }, 3, .1, lean, view); draw(); };
const blast = (t: number) => { gig.reset(); gig.blast({ beat: 0, bar: 0, heat: 11, loud: .5 }, t, 3.4, 3, .01); draw(); };
const land = (t: number) => { gig.reset(); gig.land({ beat: 0, bar: 0, heat: 0, loud: .8 }, t, 3, .01); draw(); };
const after = (t: number) => { gig.reset(); gig.after(t, 3, .01); draw(); };
Object.assign(window, { jam, blast, land, after, show, look, lookg, film, w, fit, THREE }); document.title = 'ready';
