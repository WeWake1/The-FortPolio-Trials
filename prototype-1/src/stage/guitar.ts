import * as THREE from 'three';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import type { Materials, MatName } from './materials';

export type ShapeId = 'guitar' | 'pallet' | 'conveyor' | 'face' | 'vault' | 'plane';

export interface Part {
  name: string; family: string; kind?: string; mesh: string; mats: MatName[];
  p: [number, number, number]; q: [number, number, number, number];
  lo: [number, number, number]; hi: [number, number, number];
  layer?: number; volume?: number; length?: number;
}
export interface Pose {
  p: number[][]; q: number[][]; order: number[]; come: number[][]; strings: number[][][];
  anchors: Record<string, [number, number, number]>;
  notes: Record<string, unknown>; groups: Record<string, string[] | string[][]>;
  /** parts that have to stay in the picture */
  subject: number[];
  /** how far each part moves when the pallet gets wider */
  flex?: number[];
}
export interface PartsFile {
  unit: string; module: number[]; parts: Part[]; frets: number[]; nut: number;
  strings: { gauge_mm: number; rest: number[][] }[];
  switch: { a: [number, number]; b: [number, number] };
}

const m4 = new THREE.Matrix4(), m4b = new THREE.Matrix4(), v = new THREE.Vector3(), q = new THREE.Quaternion();
const ONE = new THREE.Vector3(1, 1, 1);

/** All 363 solid parts, drawn as one batch per material. */
export class Guitar {
  readonly group = new THREE.Group();
  readonly index = new Map<string, number>();
  /** current transforms: x y z  qx qy qz qw */
  readonly cur: Float32Array;
  readonly hidden: Uint8Array;
  readonly whole = new THREE.Group();
  private batches: THREE.BatchedMesh[] = [];
  private refs: [THREE.BatchedMesh, number][][] = [];
  private isWhole = false;

  private constructor(readonly file: PartsFile, readonly poses: Record<ShapeId, Pose>) {
    this.cur = new Float32Array(file.parts.length * 7);
    this.hidden = new Uint8Array(file.parts.length);
    file.parts.forEach((p, i) => this.index.set(p.name, i));
  }

  get parts() { return this.file.parts; }
  id(name: string) { const i = this.index.get(name); if (i === undefined) throw new Error(`no part called ${name}`); return i; }

  static async load(base: string, mats: Materials, onProgress?: (f: number) => void) {
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    const json = (f: string) => fetch(base + f).then((r) => { if (!r.ok) throw new Error(`${f}: ${r.status}`); return r.json(); });
    const [gltf, file, poses] = await Promise.all([
      new Promise<THREE.Group>((ok, no) => loader.load(base + 'guitar.glb', (g) => ok(g.scene),
        (e) => e.total && onProgress?.(e.loaded / e.total), no)),
      json('parts.json') as Promise<PartsFile>, json('poses.json') as Promise<Record<ShapeId, Pose>>,
    ]);
    const g = new Guitar(file, poses);
    g.build(gltf, mats);
    return g;
  }

  private build(src: THREE.Group, mats: Materials) {
    src.updateMatrixWorld(true);
    type Prim = { mat: MatName; geo: THREE.BufferGeometry };
    const made = new Map<string, Prim[]>();
    const prims = (o: THREE.Object3D, toLocal: THREE.Matrix4, toRest: THREE.Matrix4) => {
      const out: Prim[] = [];
      o.traverse((c) => {
        const mesh = c as THREE.Mesh;
        if (!mesh.isMesh) return;
        const s = mesh.geometry, n = s.attributes.position.count;
        const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), rest = new Float32Array(n * 3);
        const local = new THREE.Matrix4().multiplyMatrices(toLocal, mesh.matrixWorld);
        const nm = new THREE.Matrix3().getNormalMatrix(local);
        for (let i = 0; i < n; i++) {
          v.fromBufferAttribute(s.attributes.position, i).applyMatrix4(local).toArray(pos, i * 3);
          v.applyMatrix4(toRest).toArray(rest, i * 3);
          v.fromBufferAttribute(s.attributes.normal, i).applyMatrix3(nm).normalize().toArray(nor, i * 3);
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
        geo.setAttribute('rest', new THREE.BufferAttribute(rest, 3));
        geo.setIndex(Array.from(s.index!.array));
        out.push({ mat: (mesh.material as THREE.Material).name as MatName, geo });
      });
      return out;
    };

    for (const p of this.parts) {
      if (made.has(p.mesh)) continue;
      const node = src.getObjectByName(p.name);
      if (!node) throw new Error(`model has no part called ${p.name}`);
      const rest = new THREE.Matrix4().compose(v.fromArray(p.p).clone(), q.fromArray(p.q).clone(), ONE);
      made.set(p.mesh, prims(node, rest.clone().invert(), rest));
    }

    const need = new Map<MatName, { n: number; v: number; i: number }>();
    for (const list of made.values()) for (const { mat, geo } of list) {
      const e = need.get(mat) ?? { n: 0, v: 0, i: 0 };
      e.v += geo.attributes.position.count; e.i += geo.index!.count; need.set(mat, e);
    }
    for (const p of this.parts) for (const { mat } of made.get(p.mesh)!) need.get(mat)!.n++;
    const batch = new Map<MatName, THREE.BatchedMesh>();
    for (const [mat, e] of need) {
      const b = new THREE.BatchedMesh(e.n, e.v, e.i, mats[mat] as THREE.Material);
      b.name = mat; b.castShadow = mat !== 'decal' && mat !== 'gold'; b.receiveShadow = true;
      b.frustumCulled = false; b.perObjectFrustumCulled = false; b.sortObjects = false;
      batch.set(mat, b); this.batches.push(b); this.group.add(b);
    }
    const ids = new Map<string, number[]>();
    for (const [key, list] of made) ids.set(key, list.map(({ mat, geo }) => batch.get(mat)!.addGeometry(geo)));
    for (const p of this.parts) {
      this.refs.push(made.get(p.mesh)!.map(({ mat }, k) => {
        const b = batch.get(mat)!; return [b, b.addInstance(ids.get(p.mesh)![k])];
      }));
    }
    // the unsawn body and pickguard, for when it is simply a guitar
    const id = new THREE.Matrix4();
    for (const n of ['whole_body', 'whole_guard']) {
      for (const { mat, geo } of prims(src.getObjectByName(n)!, id, id)) {
        const m = new THREE.Mesh(geo, mats[mat] as THREE.Material);
        m.castShadow = m.receiveShadow = true; m.frustumCulled = false; this.whole.add(m);
      }
    }
    this.whole.visible = false; this.whole.matrixAutoUpdate = false;
    this.group.add(this.whole);
    this.set('guitar');
  }

  /** Snap straight to a finished shape. */
  set(id: ShapeId) {
    const s = this.poses[id];
    for (let i = 0; i < s.p.length; i++) { this.cur.set(s.p[i], i * 7); this.cur.set(s.q[i], i * 7 + 3); }
  }

  /** Swap the sawn body for the unsawn one while nothing has moved. */
  setWhole(on: boolean) {
    if (on === this.isWhole) return;
    this.isWhole = on; this.whole.visible = on;
    this.parts.forEach((p, i) => { if (p.family === 'body' || p.family === 'guard') this.show(i, !on); });
  }

  show(i: number, on: boolean) {
    this.hidden[i] = on ? 0 : 1;
    for (const [b, id] of this.refs[i]) b.setVisibleAt(id, on);
  }

  matrixOf(i: number, out: THREE.Matrix4) {
    return out.compose(v.fromArray(this.cur, i * 7), q.fromArray(this.cur, i * 7 + 3), ONE);
  }

  /** Push the current transforms to the GPU. */
  flush() {
    for (let i = 0; i < this.refs.length; i++) {
      if (this.hidden[i]) continue;
      this.matrixOf(i, m4);
      for (const [b, id] of this.refs[i]) b.setMatrixAt(id, m4);
    }
    if (this.isWhole) {
      // the neck's mesh is stored in guitar space, so its transform is the guitar's
      this.whole.matrix.copy(this.matrixOf(this.index.get('neck')!, m4b)); this.whole.matrixWorldNeedsUpdate = true;
    }
  }

  castShadow(on: boolean) {
    for (const b of this.batches) b.castShadow = on && b.name !== 'decal' && b.name !== 'gold';
    for (const m of this.whole.children) m.castShadow = on;
  }
}
