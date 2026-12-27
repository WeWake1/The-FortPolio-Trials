import * as THREE from 'three';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import type { Materials, MatName } from '../gfx/materials';

export interface Part {
  name: string; family: string; kind?: string; mesh: string; mats: MatName[];
  p: [number, number, number]; q: [number, number, number, number]; lo: [number, number, number]; hi: [number, number, number]; index?: number;
}
export interface PartsFile { parts: Part[]; frets: number[]; nut: number; strings: { gauge_mm: number; rest: [number, number, number][] }[] }

const m4 = new THREE.Matrix4(), v = new THREE.Vector3(), q = new THREE.Quaternion(), ONE = new THREE.Vector3(1, 1, 1);
export const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);

/** The GRX40: 363 solid parts, one batch per material. In its own space the neck runs along +x and the strings face +z, in decimetres. */
export class Guitar {
  readonly group = new THREE.Group();
  readonly index = new Map<string, number>();
  /** current transforms: x y z  qx qy qz qw */
  readonly cur: Float32Array;
  readonly home: Float32Array;
  private whole = new THREE.Group(); private batches: THREE.BatchedMesh[] = []; private refs: [THREE.BatchedMesh, number][][] = []; private isWhole = false;

  constructor(src: THREE.Group, readonly file: PartsFile, mats: Materials) {
    const n = file.parts.length; this.home = new Float32Array(n * 7);
    file.parts.forEach((p, i) => { this.index.set(p.name, i); this.home.set(p.p, i * 7); this.home.set(p.q, i * 7 + 3); });
    this.cur = this.home.slice(); this.group.matrixAutoUpdate = false; this.build(src, mats); this.setWhole(true); this.flush();
  }
  get parts() { return this.file.parts; }
  part(name: string) { const i = this.index.get(name); if (i === undefined) throw new Error(`no part called ${name}`); return this.parts[i]; }

  private build(src: THREE.Group, mats: Materials) {
    src.updateMatrixWorld(true);
    type Prim = { mat: MatName; geo: THREE.BufferGeometry };
    const made = new Map<string, Prim[]>();
    const prims = (o: THREE.Object3D, toLocal: THREE.Matrix4, toRest: THREE.Matrix4) => {
      const out: Prim[] = [];
      o.traverse((c) => {
        const mesh = c as THREE.Mesh; if (!mesh.isMesh) return;
        const s = mesh.geometry, n = s.attributes.position.count, pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), rest = new Float32Array(n * 3);
        const local = new THREE.Matrix4().multiplyMatrices(toLocal, mesh.matrixWorld), nm = new THREE.Matrix3().getNormalMatrix(local);
        for (let i = 0; i < n; i++) {
          v.fromBufferAttribute(s.attributes.position, i).applyMatrix4(local).toArray(pos, i * 3); v.applyMatrix4(toRest).toArray(rest, i * 3);
          v.fromBufferAttribute(s.attributes.normal, i).applyMatrix3(nm).normalize().toArray(nor, i * 3);
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('rest', new THREE.BufferAttribute(rest, 3));
        geo.setIndex(Array.from(s.index!.array)); out.push({ mat: (mesh.material as THREE.Material).name as MatName, geo });
      });
      return out;
    };
    for (const p of this.parts) {
      if (made.has(p.mesh)) continue;
      const node = src.getObjectByName(p.name); if (!node) throw new Error(`model has no part called ${p.name}`);
      const rest = new THREE.Matrix4().compose(v.fromArray(p.p).clone(), q.fromArray(p.q).clone(), ONE); made.set(p.mesh, prims(node, rest.clone().invert(), rest));
    }
    const need = new Map<MatName, { n: number; v: number; i: number }>();
    for (const list of made.values()) for (const { mat, geo } of list) { const e = need.get(mat) ?? { n: 0, v: 0, i: 0 }; e.v += geo.attributes.position.count; e.i += geo.index!.count; need.set(mat, e); }
    for (const p of this.parts) for (const { mat } of made.get(p.mesh)!) need.get(mat)!.n++;
    const batch = new Map<MatName, THREE.BatchedMesh>();
    for (const [mat, e] of need) {
      const b = new THREE.BatchedMesh(e.n, e.v, e.i, mats[mat]); b.name = mat; b.castShadow = mat !== 'decal' && mat !== 'gold'; b.receiveShadow = true;
      b.frustumCulled = false; b.perObjectFrustumCulled = false; b.sortObjects = false; batch.set(mat, b); this.batches.push(b); this.group.add(b);
    }
    const ids = new Map<string, number[]>();
    for (const [key, list] of made) ids.set(key, list.map(({ mat, geo }) => batch.get(mat)!.addGeometry(geo)));
    for (const p of this.parts) this.refs.push(made.get(p.mesh)!.map(({ mat }, k) => { const b = batch.get(mat)!; return [b, b.addInstance(ids.get(p.mesh)![k])]; }));
    // the unsawn body and pickguard, for all the time it is simply a guitar
    const id = new THREE.Matrix4();
    for (const n of ['whole_body', 'whole_guard']) for (const { mat, geo } of prims(src.getObjectByName(n)!, id, id)) {
      const m = new THREE.Mesh(geo, mats[mat]); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; this.whole.add(m);
    }
    this.group.add(this.whole);
  }

  /** Swap the sawn body for the unsawn one while nothing has moved. */
  setWhole(on: boolean) {
    if (on === this.isWhole) return;
    this.isWhole = on; this.whole.visible = on;
    this.parts.forEach((p, i) => { if (p.family === 'body' || p.family === 'guard') for (const [b, id] of this.refs[i]) b.setVisibleAt(id, !on); });
  }

  /** Push the current transforms to the GPU. */
  flush() {
    for (let i = 0; i < this.refs.length; i++) { m4.compose(v.fromArray(this.cur, i * 7), q.fromArray(this.cur, i * 7 + 3), ONE); for (const [b, id] of this.refs[i]) b.setMatrixAt(id, m4); }
  }

  shadows(on: boolean) { for (const b of this.batches) b.castShadow = on && b.name !== 'decal' && b.name !== 'gold'; for (const m of this.whole.children) m.castShadow = on; }
}
