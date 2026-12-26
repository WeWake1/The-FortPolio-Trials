// Look at one shape from one angle:  dev.html?shape=pallet&eye=6,5,12&at=0,.6,0&fov=30&tone=.8
// A transition:                       dev.html?from=guitar&shape=pallet&t=.4
import '@fontsource/saira-stencil-one';
import * as THREE from 'three';
import { rest, travel } from './stage/choreo';
import type { ShapeId } from './stage/guitar';
import type { FinishId } from './stage/materials';
import { stencil } from './stage/room';
import { Stage, type Quality } from './stage/stage';

const q = new URLSearchParams(location.search), num = (k: string, d: number) => Number(q.get(k) ?? d);
const vec = (k: string, d: string) => new THREE.Vector3(...(q.get(k) ?? d).split(',').map(Number) as [number, number, number]);
const stage = new Stage(document.querySelector('canvas')!, (q.get('finish') ?? 'MLB') as FinishId, (q.get('quality') ?? 'high') as Quality);
await stage.load('/model/');
const id = (q.get('shape') ?? 'guitar') as ShapeId, from = q.get('from') as ShapeId | null;
const at = q.has('at') ? vec('at', '0,0,0') : new THREE.Vector3(...stage.guitar.poses[id].anchors.focus);
stage.camera.position.copy(vec('eye', '0,4,16')); stage.camera.fov = num('fov', 30); stage.camera.lookAt(at);
stage.room.mesh.position.z = -num('wall', 9);
stage.studio.key.position.copy(vec('key', '-7,12,10')); stage.studio.rim.position.copy(vec('rim', '9,7,-5')); stage.studio.aim(at.x, at.y, at.z);
if (q.has('dark')) stage.dark.set('#' + q.get('dark')); if (q.has('bright')) stage.bright.set('#' + q.get('bright'));
stage.tone(num('tone', .8)); stage.aoStrength = num('ao', 1); stage.studio.rim.intensity *= num('rimk', 1); stage.studio.key.intensity *= num('keyk', 1); stage.studio.key.shadow.intensity = num('shadow', 1); if (q.has('cone')) stage.studio.key.angle = num('cone', .4);
const words = q.get('words');
if (words) {
  await document.fonts.load('80px "Saira Stencil One"');
  const s = stencil(words.split('/'), num('gap', 0)), w = num('ww', 10), [x, y] = (q.get('wxy') ?? '0,6').split(',').map(Number);
  stage.room.u.uA.value = stage.room.u.uB.value = s.tex; stage.room.u.uRectA.value.set(x - w / 2, y - w / s.aspect / 2, w, w / s.aspect);
}
stage.resize(innerWidth, innerHeight, num('dpr', 1)); stage.camera.aspect = innerWidth / innerHeight; stage.camera.updateProjectionMatrix();
stage.strings.eye.copy(stage.camera.position); stage.strings.pixel = 2 * Math.tan(stage.camera.fov * Math.PI / 360) / innerHeight;
const draw = (time: number) => {
  if (from) travel(stage.guitar, stage.strings, from, id, num('t', .5), time); else rest(stage.guitar, stage.strings, id);
  stage.guitar.setWhole(!from && id === 'guitar' && q.get('sawn') !== '1');
  stage.guitar.flush(); stage.strings.update(.016, time); stage.render(.016);
};
for (let i = 0; i < 4; i++) { draw(1); await new Promise(requestAnimationFrame); }
const t0 = performance.now(); for (let i = 0; i < 5; i++) draw(1); stage.renderer.getContext().finish();
Object.assign(window, { stage, ms: (performance.now() - t0) / 5, info: { calls: stage.renderer.info.render.calls, triangles: stage.renderer.info.render.triangles } });
document.title = 'ready';
