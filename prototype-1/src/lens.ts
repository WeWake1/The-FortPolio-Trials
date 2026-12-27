import * as THREE from 'three';
import type { Guitar, ShapeId } from './stage/guitar';

export interface Rect { x0: number; y0: number; x1: number; y1: number }

/**
 * A camera described by where it stands and which pixel it looks through.
 * `px` is how many pixels one unit of slope covers, and (cx, cy) is the pixel
 * straight ahead. That keeps the viewpoint fixed on every screen shape, which
 * the face needs, and lets the page decide where the picture goes.
 */
export interface View { eye: THREE.Vector3; quat: THREE.Quaternion; px: number; cx: number; cy: number; wall: number }

const v = new THREE.Vector3(), q = new THREE.Quaternion(), look = new THREE.Matrix4(), UP = new THREE.Vector3(0, 1, 0);

export const makeView = (): View => ({ eye: new THREE.Vector3(), quat: new THREE.Quaternion(), px: 1000, cx: 0, cy: 0, wall: 9 });

export function stand(out: View, eye: readonly number[], at: readonly number[], wall: number) {
  out.eye.set(eye[0], eye[1], eye[2]); out.quat.setFromRotationMatrix(look.lookAt(out.eye, v.set(at[0], at[1], at[2]), UP)); out.wall = wall;
  return out;
}

/** The box round a finished shape, or round some of its parts, measured in slopes from the eye. */
export function extent(g: Guitar, id: ShapeId, view: View, only?: number[]): Rect {
  const pose = g.poses[id], inv = view.quat.clone().invert(), r: Rect = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  for (const i of only ?? pose.subject) {
    const { lo, hi } = g.parts[i], p = pose.p[i]; q.fromArray(pose.q[i]);
    for (let c = 0; c < 8; c++) {
      v.set(c & 1 ? hi[0] : lo[0], c & 2 ? hi[1] : lo[1], c & 4 ? hi[2] : lo[2]).applyQuaternion(q);
      v.x += p[0]; v.y += p[1]; v.z += p[2]; v.sub(view.eye).applyQuaternion(inv);
      const x = v.x / -v.z, y = v.y / -v.z;
      r.x0 = Math.min(r.x0, x); r.x1 = Math.max(r.x1, x); r.y0 = Math.min(r.y0, y); r.y1 = Math.max(r.y1, y);
    }
  }
  return r;
}

/** Zoom and shift the lens so that `box` fills `into`, or part of it. `low` sets it on the bottom edge instead of in the middle. */
export function fit(view: View, box: Rect, into: Rect, part = 1, low = false) {
  view.px = part * Math.min((into.x1 - into.x0) / (box.x1 - box.x0), (into.y1 - into.y0) / (box.y1 - box.y0));
  view.cx = (into.x0 + into.x1) / 2 - view.px * (box.x0 + box.x1) / 2;
  view.cy = low ? into.y1 + view.px * box.y0 : (into.y0 + into.y1) / 2 + view.px * (box.y0 + box.y1) / 2;
  return view;
}

export function copy(out: View, a: View) { out.eye.copy(a.eye); out.quat.copy(a.quat); out.px = a.px; out.cx = a.cx; out.cy = a.cy; out.wall = a.wall; return out; }

export function blend(out: View, a: View, b: View, t: number, wall = t) {
  out.eye.lerpVectors(a.eye, b.eye, t); out.quat.slerpQuaternions(a.quat, b.quat, t);
  out.px = a.px * (b.px / a.px) ** t; out.cx = a.cx + (b.cx - a.cx) * t; out.cy = a.cy + (b.cy - a.cy) * t; out.wall = a.wall + (b.wall - a.wall) * wall;
  return out;
}

const e = new THREE.Euler(0, 0, 0, 'YXZ');
/** Walk round a point. The point itself stays where it is on the screen. */
export function orbit(view: View, pivot: THREE.Vector3, yaw: number, pitch = 0) {
  q.setFromEuler(e.set(0, yaw, 0)); view.eye.sub(pivot).applyQuaternion(q).add(pivot); view.quat.premultiply(q);
  if (pitch) { v.set(1, 0, 0).applyQuaternion(view.quat); q.setFromAxisAngle(v, pitch); view.eye.sub(pivot).applyQuaternion(q).add(pivot); view.quat.premultiply(q); }
}

export function shoot(cam: THREE.PerspectiveCamera, view: View, w: number, h: number) {
  cam.position.copy(view.eye); cam.quaternion.copy(view.quat);
  cam.fov = 2 * Math.atan(h / 2 / view.px) * THREE.MathUtils.RAD2DEG;
  cam.setViewOffset(w, h, w / 2 - view.cx, h / 2 - view.cy, w, h);
}

/** World to page pixels. z comes back as the distance in front of the eye. */
export function toScreen(view: View, x: number, y: number, z: number, out: THREE.Vector3) {
  out.set(x, y, z).sub(view.eye).applyQuaternion(q.copy(view.quat).invert());
  const d = -out.z; return out.set(view.cx + view.px * out.x / d, view.cy - view.px * out.y / d, d);
}

/** Where a page pixel lands on the back wall. */
export function onWall(view: View, sx: number, sy: number, out: THREE.Vector3) {
  out.set((sx - view.cx) / view.px, (view.cy - sy) / view.px, -1).applyQuaternion(view.quat);
  const t = (-view.wall - view.eye.z) / Math.min(-1e-3, out.z);
  return out.multiplyScalar(t).add(view.eye);
}

/**
 * Size and place lettering on the wall: the largest word that fits `box` on the page.
 * `mid` is the part of the word (0..1) that has to sit over world x = `over`.
 * `tight` says that the floor left less room than the box did.
 */
export function letter(view: View, aspect: number, box: Rect, mid?: number, over = 0): { rect: THREE.Vector4; tight: boolean } {
  const p = new THREE.Vector3(), z = -view.wall, ym = (box.y0 + box.y1) / 2, H = box.y1 - box.y0, left = onWall(view, box.x0, ym, p).x, widest = (onWall(view, box.x1, ym, p).x - left) * 1.4;
  /** put a word this wide in the box and see whether it fits; the wall cannot be painted lower than the floor's curve */
  const place = (w: number, floor: boolean) => {
    const h = w / aspect; let x = mid === undefined ? left : over - w * mid, y = onWall(view, (box.x0 + box.x1) / 2, ym, p).y, l = 0, r = 0, top = 0, low = 0, tall = 0;
    for (let n = 0; n < 4; n++) {
      y = onWall(view, toScreen(view, x + w / 2, y, z, p).x, ym, p).y; if (floor) y = Math.max(y, .7 + h / 2);
      const a = toScreen(view, x, y + h / 2, z, p), ax = a.x, ay = a.y, b = toScreen(view, x + w, y + h / 2, z, p), bx = b.x, by = b.y, c = toScreen(view, x, y - h / 2, z, p), cx = c.x, cy = c.y, d = toScreen(view, x + w, y - h / 2, z, p);
      l = Math.min(ax, cx); r = Math.max(bx, d.x); top = Math.min(ay, by); low = Math.max(cy, d.y); tall = Math.max(cy - ay, d.y - by);
      if (mid === undefined && n < 3) x += (box.x0 - l) * w / (r - l);
    }
    return { x, y: y - h / 2, h, ok: r <= box.x1 + 1 && l >= box.x0 - 2 && tall <= H * 1.12 && low - top <= H * 1.5 && top >= box.y0 - 20 };
  };
  const most = (floor: boolean) => { let lo = widest * .02, hi = widest; for (let n = 0; n < 13; n++) { const w = (lo + hi) / 2; if (place(w, floor).ok) lo = w; else hi = w; } return lo; };
  const w = most(true), { x, y, h } = place(w, true);
  return { rect: new THREE.Vector4(x, y, w, h), tight: w < most(false) * .96 };
}
