import * as THREE from 'three';
import { blend, copy, extent, fit, letter, makeView, orbit, shoot, stand, toScreen, type Rect, type View } from './lens';
import { SCENES, type SceneDef } from './scenes';
import type { Place, Track } from './scroll';
import { stencil } from './stage/room';
import type { Act, World } from './world';
import { smooth } from './acts/move';

interface Lettering { tex: THREE.Texture; rect: THREE.Vector4 }
/** `fold` is where the text starts on a phone, in pixels from the top */
interface Shot { def: SceneDef; view: View; fold: number; words: Lettering; act: Act; focus: THREE.Vector3 }

const swell = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/** Decides where the camera stands, what the lights do and what is written on the wall. */
export class Director {
  shots: Shot[] = [];
  /** the view the last frame was drawn with */
  readonly now = makeView();
  private a = makeView(); private b = makeView(); private made = new Map<string, ReturnType<typeof stencil>>(); private shown = '';
  private v = new THREE.Vector3(); private w = new THREE.Vector3(); private back = new THREE.Vector3();

  constructor(readonly world: World, readonly acts: Record<string, Act>) {}

  /** Fit every scene into the space its text leaves free. */
  layout(track: Track, W: number, H: number, vh: number, wide: boolean, dock: DOMRect) {
    const g = this.world.guitar;
    this.shown = '';
    this.shots = track.stops.map(({ el, panel, stick }) => {
      const def = SCENES[el.id], text = panel.querySelector<HTMLElement>('.text')!, view = stand(makeView(), def.eye, def.at, def.wall);
      const pad = parseFloat(getComputedStyle(text).paddingLeft), top = text.offsetTop + stick, right = text.offsetLeft + text.offsetWidth - pad, centre = def.layout === 'centre';
      const edge = Math.max(18, text.offsetLeft + pad);
      let title: Rect, room: Rect;
      if (wide) {
        const tall = Math.min(vh * .23, 150 + vh * .09), head = vh < 520 ? 44 : 64;
        title = centre ? { x0: W * .045, y0: vh * .16, x1: W * .955, y1: vh * .42 } : { x0: edge, y0: head, x1: W - edge * .7, y1: head + tall };
        room = centre ? { x0: W * .26, y0: vh * .035, x1: W * .74, y1: vh * .97 } : { x0: right + 36, y0: head + tall * .8, x1: W - dock.width - 30, y1: vh - (vh < 520 ? 30 : 92) };
        if (def.shape === 'face') { room.y0 = vh * .08; room.y1 = vh * .95; title.y0 = vh * .12; title.y1 = vh * .38; }
      } else {
        const lines = (el.dataset.wallTall ?? el.dataset.wall!).split('/').length, tall = lines * Math.min(W * .2, H * .09);
        title = centre ? { x0: 12, y0: H * .12, x1: W - 12, y1: H * .3 } : { x0: 18, y0: 50, x1: W - 18, y1: 50 + tall };
        room = centre ? { x0: W * .08, y0: 44, x1: W * .92, y1: Math.max(top - 6, H * .42) } : { x0: 12, y0: 50 + tall * .95, x1: W - 12, y1: Math.max(top - 4, H * .36) };
        if (def.shape === 'face') { title.y0 = H * .1; title.y1 = H * .24; room.y0 = 52; room.y1 = top - 8; }
      }
      const words = (wide ? el.dataset.wall : el.dataset.wallTall ?? el.dataset.wall)!, gap = wide ? def.gap : def.gapTall ?? def.gap, key = `${words} ${gap ?? 0}`;
      let s = this.made.get(key); if (!s) this.made.set(key, s = stencil(words.split('/'), words.includes('|') ? gap : 0));
      // Drawn too large, a shape pushes the floor line up into the lettering, or its own tip off the page. Then it moves down first, and shrinks if that is not enough.
      const box = extent(g, def.shape, view), tip = def.reach ? extent(g, def.shape, view, def.reach.map((n) => g.id(n))).y1 : -9;
      let word = letter(fit(view, box, room), s.aspect, title, centre && words.includes('|') ? s.mid : undefined, 0);
      for (let part = 1; part > .6 && !centre && (word.tight || view.cy - view.px * tip < 12); part -= .025) word = letter(fit(view, box, room, part, true), s.aspect, title);
      return { def, view, fold: top, words: { tex: s.tex, rect: word.rect }, act: this.acts[el.id], focus: new THREE.Vector3(...g.poses[def.shape].anchors.focus) };
    });
  }

  /** The resting view of one scene, with its own camera move and the pointer's nudge. */
  private rest(out: View, s: Shot, h: number, dt: number) {
    copy(out, s.view); let moving = false;
    if (s.act.orbit) { const o = s.act.orbit(h, dt); orbit(out, o.pivot, o.yaw); this.zoom(out, o.pivot, o.zoom); moving = o.moving; }
    if (!this.world.calm) orbit(out, s.focus, -this.world.pointer.x * s.def.follow, -this.world.pointer.y * s.def.follow * .6);
    return moving;
  }

  private zoom(v: View, about: THREE.Vector3, k: number) {
    if (k === 1) return;
    const s = toScreen(v, about.x, about.y, about.z, this.v); v.px *= k; v.cx = s.x + (v.cx - s.x) * k; v.cy = s.y + (v.cy - s.y) * k;
  }

  /** Point the camera and the lights for this place on the track. True while the camera moves by itself. */
  frame(at: Place, dt: number): boolean {
    const { stage } = this.world, A = this.shots[at.i], B = this.shots[at.i + 1] ?? A, W = stage.width, H = stage.height;
    let moving = this.rest(this.a, A, at.h, dt), t = 0;
    if (at.t > 0) {
      this.rest(this.b, B, 0, 0); t = swell(at.t);
      blend(this.now, this.a, this.b, t, smooth((at.t - .12) / .7));
      // step back while the air is full of pieces
      this.back.set(0, 0, 1).applyQuaternion(this.now.quat); this.now.eye.addScaledVector(this.back, 3.2 * Math.sin(Math.PI * at.t) ** 2); this.now.eye.y += .5 * Math.sin(Math.PI * at.t);
    } else copy(this.now, this.a);
    shoot(stage.camera, this.now, W, H);
    stage.room.mesh.position.z = -this.now.wall;
    const { studio, room: { u }, strings } = stage;
    studio.key.position.set(...A.def.key).lerp(this.v.set(...B.def.key), t); studio.cone = A.def.cone + (B.def.cone - A.def.cone) * t;
    this.v.set(...A.def.aim).lerp(this.w.set(...B.def.aim), t); studio.aim(this.v.x, this.v.y, this.v.z);
    const pair = `${at.i}`;
    if (pair !== this.shown) { this.shown = pair; u.uA.value = A.words.tex; u.uB.value = B.words.tex; u.uRectA.value.copy(A.words.rect); u.uRectB.value.copy(B.words.rect); }
    u.uMix.value = B === A ? 0 : smooth((at.t - .22) / .5);
    strings.eye.copy(this.now.eye); strings.pixel = 1 / this.now.px;
    return moving;
  }

  project = (p: THREE.Vector3) => {
    const s = toScreen(this.now, p.x, p.y, p.z, this.v), { width: W, height: H } = this.world.stage, x = s.x / W;
    return { x: s.x, y: s.y + this.world.controls.bend * SAG * 4 * x * (1 - x) * H };
  };
}

/** How far the middle of the picture drops when the arm is pulled right down, as a share of its height. */
export const SAG = .055;
