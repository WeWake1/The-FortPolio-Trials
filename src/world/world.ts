import * as THREE from 'three';
import bulbs from '../../blender/build/bulbs.json';
import rigUrl from '../../blender/build/rig_raw.glb?url';
import { Env, type Box } from '../gfx/env';
import { makeMaterials } from '../gfx/materials';
import { Pipeline, type Lens } from '../gfx/pipeline';
import { Burst, Dust } from './dust';
import { Guitar, loader, type PartsFile } from './guitar';
import { Rig, rigMaterials } from './rig';
import { bindDepth, Mirror, Stage, type Bulbs } from './stage';
import { Strings } from './strings';

export type Quality = 'high' | 'medium' | 'low';
const warm: Box = { w: 26, h: 5, at: [0, 18, 6], c: '#fff1e2', k: 3.2 };
const ENVS = {
  /** what the guitar mirrors on stage: one soft bar above, a cold strip and a red one */
  stage: () => ({ sky: '#1a0305', k: .4, boxes: [warm, { w: 3, h: 26, at: [-22, 4, -8], c: '#dfeaff', k: 6 }, { w: 3, h: 26, at: [22, 6, -4], c: '#ff3a24', k: 8 }, { w: 30, h: 10, at: [4, -16, 10], c: '#ff2a18', k: .7 }, { w: 14, h: 14, at: [-8, 8, 24], c: '#ffe2cc', k: .9, ramp: 1 }] as Box[] }),
  /** what copper and glass mirror close to a glowing heater */
  ember: () => ({ sky: '#120400', k: .5, boxes: [{ w: 12, h: 12, at: [0, -16, 0], c: '#ff5a14', k: 1.6 }, { w: 2.4, h: 26, at: [-18, 4, 9], c: '#ffd9b0', k: 7 }, { w: 1.6, h: 24, at: [19, 3, 4], c: '#ff7a2a', k: 6 }, { w: 1.2, h: 22, at: [6, 4, -20], c: '#9fc0ff', k: 4 }, { w: 18, h: 3, at: [0, 20, -4], c: '#ffb070', k: 2.6 }] as Box[] }),
};

/** Everything there is to see, and the machinery that draws it. */
export class World {
  readonly scene = new THREE.Scene(); readonly camera = new THREE.PerspectiveCamera(30, 1, .05, 200);
  readonly pipe: Pipeline; readonly env: Env; readonly mats = makeMaterials(); readonly rigMats = rigMaterials();
  guitar!: Guitar; strings!: Strings; stage!: Stage; mirror!: Mirror; rig!: Rig; dust!: Dust; burst!: Burst;
  /** the guitar and everything fixed to it */
  readonly held = new THREE.Group(); readonly toLocal = new THREE.Matrix4();
  /** set by whoever is directing: does the floor need to show reflections this frame? */
  wet = true;

  constructor(canvas: HTMLCanvasElement, readonly quality: Quality) { this.pipe = new Pipeline(canvas, quality); this.env = new Env(this.pipe.renderer); this.held.matrixAutoUpdate = false; }

  async load(base: string, onProgress?: (f: number) => void) {
    const got = [0, 0], size = [915_000, 3_150_000], tick = (i: number) => (e: ProgressEvent) => { got[i] = Math.min(e.loaded, size[i]); onProgress?.((got[0] + got[1]) / (size[0] + size[1])); };
    const [g, r, file] = await Promise.all([loader.loadAsync(base + 'guitar.glb', tick(0)), loader.loadAsync(rigUrl, tick(1)), fetch(base + 'parts.json').then((x) => { if (!x.ok) throw new Error(`parts.json: ${x.status}`); return x.json() as Promise<PartsFile>; })]);
    this.guitar = new Guitar(g.scene, file, this.mats); this.strings = new Strings(file, this.mats.steel); this.rig = new Rig(r.scene, this.rigMats);
    this.stage = new Stage(this.rig, bulbs as unknown as Bulbs, this.quality === 'high' ? 2048 : 1024); this.mirror = new Mirror(this.stage, this.quality === 'low' ? .3 : .5);
    this.burst = new Burst(this.quality === 'low' ? 240 : 700, new THREE.Vector3(1.3, .252, .146)); this.dust = new Dust(this.quality === 'low' ? 900 : 2200);
    this.held.add(this.guitar.group, this.strings.group, this.burst.mesh); this.scene.add(this.held, this.stage.group); this.pipe.specks.add(this.stage.air, this.dust.points);
    this.scene.environment = this.look('stage'); this.scene.environmentIntensity = .5;
  }
  look(name: keyof typeof ENVS) { return this.env.get(name, ENVS[name]); }

  /** Hold the guitar in the air: neck to the right and up a little, or nearly upright on a tall screen. */
  hold(at: THREE.Vector3, roll: number, yaw = 0, pitch = 0) {
    this.held.matrix.makeRotationFromEuler(new THREE.Euler(pitch, yaw, roll, 'YXZ')).multiply(new THREE.Matrix4().makeTranslation(-2.6, 0, 0)).setPosition(at.clone().add(new THREE.Vector3(-2.6, 0, 0).applyEuler(new THREE.Euler(pitch, yaw, roll, 'YXZ'))));
    this.held.updateMatrixWorld(true); this.toLocal.copy(this.held.matrix).invert();
  }

  resize(w: number, h: number) { this.pipe.resize(w, h); this.mirror.resize(this.pipe.width, this.pipe.height); }

  private eye = new THREE.Vector3();
  draw(l: Lens, time: number, dt: number, scene = this.scene) {
    const c = this.camera, { pipe, dust } = this, r = pipe.renderer; c.updateMatrixWorld(); r.info.reset();
    this.strings.update(dt, this.eye.copy(c.position).applyMatrix4(this.toLocal), 2 * Math.tan(c.fov * Math.PI / 360) / pipe.height); this.rigMats.u.uTime.value = time;
    if (scene === this.scene) { this.stage.update(time); if (this.wet && this.stage.group.visible) this.mirror.render(r, scene, c); }
    bindDepth(pipe.main.depthTexture, c.near, c.far, pipe.width, pipe.height);
    dust.u.uTime.value = time; dust.u.uFocus.value = l.focus; dust.u.uBlur.value = l.blur; dust.u.uH.value = pipe.height; dust.u.uProj.value = .5 / Math.tan(c.fov * Math.PI / 360);
    pipe.render(scene, c, l, time);
  }
}
