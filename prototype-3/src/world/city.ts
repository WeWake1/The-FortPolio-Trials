import * as THREE from 'three';
import { G } from '../gfx/shared';
import { Pipeline, SEEN, type Lens, type Quality } from '../gfx/pipeline';
import { Birds, Fireworks, Petals, Puffs } from './air';
import { art, Bits } from './bits';
import { Conductor, Cow, Prop, seat, Signal } from './crew';
import { Flows, townLamps } from './flows';
import { Ground, Mirror } from './ground';
import { Houses } from './houses';
import { Lamps, Pools, Spots, Strings, type Lamp } from './lights';
import { loadModels, type Model } from './models';
import { bulbs, parts } from './parts';
import { loadPlan, type Plan } from './plan';
import { Signs } from './signs';
import { makeSky } from './sky';
import { Blocks, MAT, TABLE } from './solid';
import { street, Trees, Walkers, wiring } from './street';
import { KINDS, Traffic } from './traffic';
import { Train } from './train';

/** how the guitar sits on the back of the auto */
const HANG = new THREE.Matrix4().makeTranslation(-1.455, .84, 0).multiply(new THREE.Matrix4().makeRotationZ(-.035)), P = new THREE.Vector3();
/** the sticker in the back window of the bus */
const STUCK = new THREE.Matrix4().makeTranslation(-5.185, 1.69, 0);
const sticker = () => { const [u, v, w, h] = art('sticker'), W = .66, H = .165; return new Blocks().quad([[0, -H, -W], [0, -H, W], [0, H, W], [0, H, -W]], 'decal', 1, 0, [[u, v + h], [u + w, v + h], [u + w, v], [u, v]]).shape(); };
/** Everything there is to see, and the machinery that draws it. */
export class City {
  readonly scene = new THREE.Scene(); readonly camera = new THREE.PerspectiveCamera(38, 1, .15, 6000); readonly pipe: Pipeline;
  plan!: Plan; ground!: Ground; mirror!: Mirror; traffic!: Traffic; houses!: Houses; models!: Map<string, Model[]>; strings!: Strings; lamps!: Lamps; pools!: Pools; cop!: Conductor; cow!: Cow; signal!: Signal; trees!: Trees; walkers!: Walkers; flows!: Flows; guitar!: Prop; podium!: Prop; dog!: Prop; sticker!: Prop; signs!: Signs; train!: Train; birds!: Birds; petals!: Petals; puffs!: Puffs; /** large, over the roofs */ sky!: Fireworks; /** small, where a note was played */ sparks!: Fireworks; readonly spots = new Spots();
  private then = 0;
  constructor(canvas: HTMLCanvasElement, readonly quality: Quality) { this.pipe = new Pipeline(canvas, quality); for (const s of [this.scene, this.pipe.specks, this.pipe.movers]) s.matrixWorldAutoUpdate = false; }
  async load(base: string) {
    const [plan, models] = await Promise.all([loadPlan(base + 'city/'), loadModels(base + 'city/models.bin'), new THREE.TextureLoader().loadAsync(base + 'city/atlas.webp').then((t) => { t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8; TABLE.uAtlas.value = t; })]); this.plan = plan; this.models = models; this.ground = await Ground.load(plan, base + 'city/'); this.mirror = new Mirror(this.ground, this.quality === 'high' ? .5 : .34);
    this.traffic = new Traffic(plan, Object.fromEntries(KINDS.filter((k) => models.has(k)).map((k) => [k, models.get(k)!])), this.quality === 'low' ? .6 : 1); this.houses = new Houses(plan, this.quality === 'low' ? 420 : 1e9); this.strings = new Strings(plan);
    const list: Lamp[] = [], l = plan.rows('lamps'), amber: [number, number, number] = [26, 12.2, 3.6]; for (let i = 0; i < l.n; i++) { const x = l.a[i * 3] / 20, z = l.a[i * 3 + 1] / 20, a = l.a[i * 3 + 2] / 1e4, neck = x > plan.d.stop + 40 && x < plan.d.nutX, head = x > plan.d.nutX; list.push({ x: x + Math.cos(a) * 1.7, y: 7.6, z: z + Math.sin(a) * 1.7, r: .2, color: head ? [24, 17, 9.5] : amber, reach: neck ? 13 : head ? 15 : 8, spill: neck ? .034 : head ? .05 : .03 }); }
    const bits = new Bits(), low = this.quality === 'low'; parts(plan, bits, list); const wires = street(plan, bits, list, low ? .6 : 1); bulbs('VIVEK', 424, 14.5, 6.4, .62, list, [17, 11, 5]); townLamps(plan, list); this.flows = new Flows(plan, low ? .5 : 1); this.trees = new Trees(plan, bits, low ? 40 : 75, low ? 900 : 2600); this.walkers = new Walkers(plan, models, low ? 40 : 90); console.info(bits.count, 'bits', list.length, 'lamps');
    this.lamps = new Lamps(list); this.birds = new Birds(plan, low ? 24 : 46); this.petals = new Petals(low ? 160 : 420); this.puffs = new Puffs(); this.sky = new Fireworks(14, low ? 70 : 190); this.sparks = new Fireworks(26, low ? 18 : 40, .45, 5);
    this.pools = new Pools(plan, [this.traffic.spill, this.strings.spill, this.spots.mesh, this.sky.spill, this.sparks.spill], [this.lamps.spill], this.quality === 'high' ? 1 : .5);
    this.cop = new Conductor(models); this.cop.root.position.set(114.6, .46, .2); this.cop.root.rotation.y = Math.PI; this.podium = new Prop(models.get('podium')!, 40); this.podium.group.position.set(114.6, 0, .2); this.podium.group.updateMatrixWorld(true);
    this.cow = new Cow(models); this.cow.root.position.set(111.4, 0, 2.6); this.cow.root.rotation.y = Math.PI / 2; this.signal = new Signal(models); this.signal.group.position.set(119.2, 6.1, 1.25); this.signal.group.updateMatrixWorld(true); this.guitar = new Prop(models.get('guitar')!, 30); this.guitar.group.matrixAutoUpdate = false; this.sticker = new Prop([sticker()], 1e9, THREE.DoubleSide); this.sticker.group.matrixAutoUpdate = false; this.ground.u.uHole.value.set(112.3, -5.72, .66, 0);
    this.dog = new Prop(models.get('dog')!.map((s) => ({ ...s, att: s.att.map((v, i) => (i % 4 === 0 && v === MAT.hide ? MAT.maple : v)) })), 24); { const t = plan.rows('trees'), i = [...Array(9).keys()].reduce((a, b) => (t.a[b * 4] < t.a[a * 4] ? b : a)); this.dog.group.position.set(t.a[i * 4] / 20 - 1.0, .66, t.a[i * 4 + 1] / 20 + .62); } this.dog.group.rotation.y = -1.3; this.dog.group.updateMatrixWorld(true);
    this.scene.add(makeSky(), this.ground.mesh, this.houses.group, this.traffic.group, bits.build(), wiring(wires), this.trees.group, this.walkers.group, this.cop.root, this.podium.group, this.cow.root, this.signal.group, this.guitar.group, this.sticker.group, this.dog.group, (this.signs = new Signs(plan)).group, (this.train = new Train(plan.d.metro)).group, this.birds.mesh, this.petals.mesh, this.puffs.mesh); this.pipe.movers.add(this.traffic.trails); this.pipe.specks.add(this.lamps.mesh, this.traffic.lamps, this.strings.mesh, this.flows.mesh, this.train.lamps, this.sky.mesh, this.sparks.mesh);
  }
  resize(w: number, h: number) { this.pipe.resize(w, h); this.mirror.resize(this.pipe.width, this.pipe.height); }
  draw(l: Lens, time: number) {
    const { camera: c, pipe } = this, r = pipe.renderer, dt = Math.min(.1, Math.max(0, time - this.then)); this.then = time; c.updateMatrixWorld(); this.walkers.update(dt); this.trees.update(c); this.sky.update(time); this.sparks.update(time); this.puffs.update(time); this.petals.mesh.visible = this.birds.mesh.visible = c.position.y < 40; r.info.reset(); G.uTime.value = time; const high = THREE.MathUtils.smoothstep(c.position.y, 24, 170); G.uMist.value = .15 * high; G.uFog.value = .0011 - .0008 * high; this.flows.u.uDrive.value = time; this.flows.mesh.visible = c.position.y > 14; const on = this.lamps.u.uBeats.value; on[4] = G.uTown.value * (.15 + .85 * Math.max(0, Math.sin(time * 2.6)) ** 2); on[5] = G.uLamp.value * G.uTown.value; G.uEye.value.copy(c.position); this.cop.update(c.position); this.cow.update(c.position); const a = this.traffic.named.get('auto')!; seat(this.traffic, a, this.guitar.group.matrix).multiply(HANG); this.guitar.group.updateMatrixWorld(true); const bus = this.traffic.named.get('bus')!; seat(this.traffic, bus, this.sticker.group.matrix).multiply(STUCK); this.sticker.group.updateMatrixWorld(true); this.sticker.group.visible = this.dog.group.visible = c.position.y < 40; this.dog.pick(c.position.distanceTo(this.dog.group.position)); this.guitar.pick(c.position.distanceTo(P.setFromMatrixPosition(this.guitar.group.matrix))); this.traffic.update(c, pipe.height); this.pools.update(r, c);
    const wet = 1 - THREE.MathUtils.smoothstep(c.position.y, 18, 34); this.ground.u.uWet.value = wet; if (wet > 0) { const far = this.houses.group.children[1]; this.traffic.coarse(true); this.trees.coarse(true); if (far) far.visible = false; this.mirror.render(r, this.scene, pipe.specks, c, SEEN.uSize.value); this.traffic.coarse(false); this.trees.coarse(false); if (far) far.visible = true; } pipe.render(this.scene, c, l, time);
  }
}
