import '@fontsource/saira-stencil-one/latin.css';
import '@fontsource-variable/saira/wdth.css';
import './style.css';
import * as THREE from 'three';
import { conveyorAct } from './acts/conveyor';
import { faceAct } from './acts/face';
import { guitarAct } from './acts/guitar';
import { ease, smooth } from './acts/move';
import { palletAct } from './acts/pallet';
import { planeAct } from './acts/plane';
import { SHADOWS, WrongShadow } from './acts/shadow';
import { vaultAct } from './acts/vault';
import { CHORD, Sound } from './audio';
import { Director, SAG } from './director';
import { toScreen } from './lens';
import { SCENES } from './scenes';
import { Track, type Place } from './scroll';
import { FINISH, ORDER, type Visitor } from './settings';
import { rest, travel } from './stage/choreo';
import { FINISHES, type FinishId } from './stage/materials';
import { Stage, type Quality } from './stage/stage';
import { SAMPLES } from './stage/strings';
import { Dock } from './ui/dock';
import { Tags, type World } from './world';

const root = document.documentElement, $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
const query = new URLSearchParams(location.search);
const WIDE = matchMedia('(min-width: 640px) and (min-aspect-ratio: 11/10)'), CALM = matchMedia('(prefers-reduced-motion: reduce)'), TOUCH = matchMedia('(pointer: coarse)');

async function start() {
  const finish = (query.get('finish') ?? FINISH) as FinishId, canvas = $<HTMLCanvasElement>('#stage'), main = $('#acts'), count = $('#count');
  root.style.setProperty('--night', FINISHES[finish].night); root.style.setProperty('--wall', FINISHES[finish].wall); root.style.setProperty('--paint', FINISHES[finish].paint);
  const gl = document.createElement('canvas').getContext('webgl2'); if (!gl) { root.className = 'flat'; return; }
  const chip = String(gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER));
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  const quality = (query.get('quality') ?? (/swiftshader|llvmpipe|basic render/i.test(chip) ? 'low' : TOUCH.matches ? 'medium' : 'high')) as Quality;
  canvas.addEventListener('webglcontextlost', () => { root.className = 'flat'; });
  const stage = new Stage(canvas, finish, quality);
  count.textContent = '0';
  await Promise.all([
    stage.load('./model/', (f) => { count.textContent = String(Math.round(f * 369)); }),
    // with a sample text, or every alphabet in the family gets downloaded
    document.fonts.load('80px "Saira Stencil One"', 'A'), document.fonts.load('500 17px "Saira Variable"', 'a'),
  ]);

  // it took so long that the plain page is already up: leave it alone
  if (root.className === 'flat') return;

  // the text of each section stands in a window, and rolls inside it when the screen is too small for all of it
  for (const panel of main.querySelectorAll('.panel')) {
    const text = document.createElement('div'), roll = document.createElement('div'); text.className = 'text'; roll.className = 'roll';
    roll.append(...panel.querySelectorAll('.copy')); text.append(roll); panel.append(text);
  }
  const { guitar, strings } = stage, sound = new Sound();
  const world: World = { stage, guitar, strings, sound, tags: new Tags($('#labels')), controls: undefined!, pointer: { x: 0, y: 0 }, drag: null, turn: 0, calm: CALM.matches };
  CALM.addEventListener('change', () => { world.calm = CALM.matches; wake(); });
  const dock = new Dock($<HTMLFormElement>('#dock'), {
    volume: (v) => sound.volume(v / 10),
    tone: (v) => { sound.tone(v / 10); root.classList.toggle('bright', v > 5.5); wake(); },
    visitor: (v, byKey) => choose(v, byKey),
  });
  world.controls = dock.state;
  const hang = guitarAct(world);
  const acts = { 'top': hang, 'pallet-maker': palletAct(world), 'orderflow': conveyorAct(world), 'deepfake': faceAct(world), 'sentinel': vaultAct(world), 'flight-ai': planeAct(world), 'contact': hang };
  const track = new Track(main), director = new Director(world, acts);

  // ------------------------------------------------------------------ layout
  let W = 0, H = 0, vh = 0, scale = quality === 'low' ? .8 : Math.min(devicePixelRatio, TOUCH.matches ? 1.75 : 2);
  const layout = (force = false) => {
    const w = root.clientWidth, h = canvas.clientHeight, inner = window.innerHeight;
    // a phone's address bar sliding away is not a new layout
    if (!force && w === W && h === H && Math.abs(inner - vh) < 140) return;
    W = w; H = h; vh = inner;
    // the note about the pieces stands beside the shape if there is room, and joins the text if not
    for (const n of main.querySelectorAll('.parts')) { const panel = n.closest('.panel')!; (WIDE.matches ? panel : panel.querySelector('.roll')!).append(n); }
    stage.resize(W, H, scale); track.measure(vh); director.layout(track, W, H, vh, WIDE.matches, dock.root.getBoundingClientRect());
    y = window.scrollY; scene = ''; wake();
  };

  // ------------------------------------------------------------------ who is looking
  let visitor: Visitor = 'curious';
  function choose(v: Visitor, byKey: boolean) {
    if (v === 'recruiters') { if (!byKey) location.href = './quick/'; return; }
    if (v === visitor) return;
    const strange = v === 'secret' || visitor === 'secret', arrange = () => {
      const here = track.at(window.scrollY), id = track.stops[here.i].el.id, off = window.scrollY - track.stops[here.i].from;
      root.dataset.visitor = v;
      const last = $('#contact'); for (const s of ORDER[v]) main.insertBefore(document.getElementById(s)!, last);
      layout(true);
      const s = track.stops[track.find(id)]; window.scrollTo(0, strange ? 0 : Math.min(s.to, s.from + off)); y = window.scrollY; wake();
    };
    visitor = v; if (strange) blackout(arrange); else arrange();
  }
  root.dataset.visitor = visitor;

  // ------------------------------------------------------------------ the wrong shadow
  const wrong = new WrongShadow(world), lamp = $<HTMLInputElement>('#lamp'), enter = $<HTMLAnchorElement>('#wrong-go'); let lampFrom = .5;
  const shine = (v: number) => {
    wrong.lamp = Math.min(1, Math.max(0, v)); lamp.value = String(wrong.lamp * 100);
    const s = SHADOWS[wrong.index]; if (enter.textContent !== s.name) { enter.textContent = s.name; enter.href = `#${s.id}`; } lamp.setAttribute('aria-valuetext', `Shadow of ${s.name}`); wake();
  };
  lamp.addEventListener('input', () => shine(Number(lamp.value) / 100));

  // ------------------------------------------------------------------ getting around
  /** lights out, change the set, lights up */
  let dark: (() => void) | null = null;
  const blackout = (then: () => void) => { if (dark) dark(); dark = then; wake(); };
  function go(id: string) {
    const i = track.find(id), s = track.stops[i]; if (!s) return; const to = s.from + (i === track.stops.length - 1 ? 0 : 2);
    history.replaceState(null, '', i ? `#${id}` : location.pathname + location.search);
    const settle = () => { s.el.tabIndex = -1; s.el.focus({ preventScroll: true }); };
    if (Math.abs(i - place.i) === 1 && !world.calm) { fly(to, 3600); settle(); } else blackout(() => { window.scrollTo(0, to); y = window.scrollY; settle(); });
  }
  document.addEventListener('click', (e) => { const a = (e.target as Element).closest?.('a[href^="#"]'); if (a) { e.preventDefault(); go(a.getAttribute('href')!.slice(1)); } });

  // tabbing to something in another section brings that section to rest first
  main.addEventListener('focusin', (e) => {
    const t = e.target as HTMLElement, i = track.stops.findIndex((s) => s.el.contains(t)), s = track.stops[i]; if (!s || t === s.el || flight || dark) return;
    const yy = window.scrollY, deep = s.el.id === 'deepfake', a = deep && t.closest('.flip') ? s.from + (s.to - s.from) * .8 : s.from + 2, b = deep && !t.closest('.flip') ? s.from + (s.to - s.from) * .45 : s.to;
    if (yy < a - 4 || yy > b) window.scrollTo(0, a);
    if (!s.over) return;
    const text = s.roll.parentElement!, at = t.getBoundingClientRect().top - s.roll.getBoundingClientRect().top; window.scrollTo(0, Math.min(s.to, Math.max(s.from + 2, s.start + at - text.clientHeight * .45)));
  });

  // ------------------------------------------------------------------ strings
  // where each wire starts to sound: from the bridge to the nut, or to the fret under the pointer
  const lengths = guitar.file.strings.map(({ rest: r }) => r.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - r[i - 1][0], p[1] - r[i - 1][1], p[2] - r[i - 1][2]) : 0), 0));
  const along = (x: number, s: number) => (x + .1) / lengths[s];
  let onGuitar = true;
  const sounding = () => { for (let s = 0; s < 6; s++) if (!strings.amp[s]) { strings.lo[s] = onGuitar ? .014 : 0; strings.hi[s] = onGuitar ? along(guitar.file.nut, s) : 1; } };
  const ring = (s: number, fret: number, force: number) => {
    if (!world.calm) strings.amp[s] = Math.max(strings.amp[s], .018 + .04 * force);
    if (onGuitar) { strings.lo[s] = .014; strings.hi[s] = along(fret ? guitar.file.frets[fret - 1] : guitar.file.nut, s); }
    sound.pluck(s, fret, force); wake();
  };
  const before = new THREE.Vector2(NaN, NaN), last = new Float64Array(6), p = new THREE.Vector3();
  const line = new Float32Array(SAMPLES * 2);
  function sweep(x: number, yy: number) {
    const ax = before.x, ay = before.y; before.set(x, yy); if (Number.isNaN(ax)) return;
    const dx = x - ax, dy = yy - ay, far = Math.hypot(dx, dy); if (far < .5 || far > 400) return;
    for (let s = 0; s < 6; s++) {
      for (let i = 0; i < SAMPLES; i++) { const o = (s * SAMPLES + i) * 3; toScreen(director.now, strings.path[o], strings.path[o + 1], strings.path[o + 2], p); line[i * 2] = p.x; line[i * 2 + 1] = p.y; }
      for (let i = 0; i < SAMPLES - 1; i++) {
        const bx = line[i * 2], by = line[i * 2 + 1], ex = line[i * 2 + 2] - bx, ey = line[i * 2 + 3] - by, det = dx * ey - dy * ex; if (Math.abs(det) < 1e-9) continue;
        const u = ((bx - ax) * ey - (by - ay) * ex) / det, v = ((bx - ax) * dy - (by - ay) * dx) / det; if (u < 0 || u > 1 || v < 0 || v > 1) continue;
        const now = performance.now(), pos = (i + v) / (SAMPLES - 1); if (now - last[s] < 70) break;
        if (onGuitar && (pos < .014 || pos > along(guitar.file.nut, s))) break;
        last[s] = now; const at = pos * lengths[s] - .1, { frets } = guitar.file;
        const fret = onGuitar && at > frets.at(-1)! ? frets.findIndex((f) => f <= at) + 1 : 0;
        ring(s, fret, Math.min(1, far / 46)); hush(); break;
      }
    }
  }
  let told = 0;
  const hush = () => { if (!dock.state.volume && told++ === 2) dock.say('The volume is at 0. Turn the knob up to hear it.'); };

  // ------------------------------------------------------------------ pluck, and off it goes
  const KEYS: [number, number][] = [[0, 0], [.06, .004], [.2, .3], [.42, .46], [.78, .84], [1, 1]];
  const pace = (u: number) => { let i = 0; while (i < KEYS.length - 2 && u > KEYS[i + 1][0]) i++; const [a, A] = KEYS[i], [b, B] = KEYS[i + 1], [p0, P0] = KEYS[Math.max(0, i - 1)], [q1, Q1] = KEYS[Math.min(KEYS.length - 1, i + 2)]; const m0 = i ? (B - P0) / (b - p0) : 0, m1 = i < KEYS.length - 2 ? (Q1 - A) / (q1 - a) : 0, h = b - a, s = Math.min(1, Math.max(0, (u - a) / h)); return A + s * s * (3 - 2 * s) * (B - A) + h * s * (1 - s) * ((1 - s) * m0 - s * m1); };
  let flight: { from: number; to: number; at: number; dur: number } | null = null;
  const fly = (to: number, dur: number) => { if (world.calm) { window.scrollTo(0, to); wake(); return; } flight = { from: window.scrollY, to, at: performance.now(), dur }; wake(); };
  const land = () => { flight = null; };
  for (const type of ['wheel', 'touchmove', 'keydown'] as const) window.addEventListener(type, land, { passive: true });
  const pluck = () => {
    CHORD.forEach((f, s) => { strings.amp[s] = world.calm ? 0 : .062; strings.hi[s] = along(f ? guitar.file.frets[f - 1] : guitar.file.nut, s); }); sound.strum();
    if (!dock.state.volume) dock.say('The volume is at 0. Turn the knob up to hear it.');
    fly(track.stops[1].from + 2, 6200);
  };
  $('#pluck').addEventListener('click', pluck);

  // ------------------------------------------------------------------ pointer
  const aim = { x: 0, y: 0 }; let down: { x: number; y: number; id: number; far: number } | null = null;
  // the knobs, the switch and the arm on the guitar itself can be used too
  const HANDLES = [['knob_volume', 'volume', 24], ['knob_tone', 'tone', 24], ['switch_tip', 'switch', 17], ['arm', 'arm', 0]] as const;
  type Handle = (typeof HANDLES)[number][1]; let grip: { id: Handle; from: number } | null = null;
  const handle = (x: number, yy: number): Handle | null => {
    if (!onGuitar) return null; const unit = director.now.px / 17;
    for (const [part, id, near] of HANDLES) {
      const o = guitar.id(part) * 7; toScreen(director.now, guitar.cur[o], guitar.cur[o + 1], guitar.cur[o + 2], p);
      if (id === 'arm') { if (Math.abs(x - p.x) < 11 && yy < p.y + unit * .5 && yy > p.y - unit * .9) return id; } else if (Math.hypot(x - p.x, yy - p.y) < Math.max(near * .6, unit * near / 100)) return id;
    }
    return null;
  };
  const onStage = (e: Event) => !(e.target as Element).closest?.('.copy, .parts, .dock, .top, a, button, input');
  window.addEventListener('pointermove', (e) => {
    aim.x = e.clientX / W * 2 - 1; aim.y = e.clientY / vh * 2 - 1;
    if (down && e.pointerId === down.id) { down.far = Math.max(down.far, Math.hypot(e.clientX - down.x, e.clientY - down.y)); if (place.t === 0 && !grip) world.drag = e.clientX - down.x; if (strangeNow() && down.far > 6 && !grip) shine(lampFrom + (e.clientX - down.x) / Math.min(W, 900)); }
    if (grip && down) {
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (grip.id === 'arm') dock.pull(Math.max(Math.abs(dx), dy) / 95, dx < 0 ? -1 : 1); else if (grip.id !== 'switch') dock.set(grip.id, grip.from + (dx - dy) / 14);
    } else if (onStage(e)) { sweep(e.clientX, e.clientY); root.classList.toggle('hot', e.pointerType === 'mouse' && !!handle(e.clientX, e.clientY)); } else before.set(NaN, NaN);
    wake();
  }, { passive: true });
  window.addEventListener('pointerdown', (e) => { before.set(e.clientX, e.clientY); if (e.button || !onStage(e)) return; down = { x: e.clientX, y: e.clientY, id: e.pointerId, far: 0 }; world.drag = 0; lampFrom = wrong.lamp;
    const id = handle(e.clientX, e.clientY); grip = id && { id, from: id === 'volume' || id === 'tone' ? dock.state[id] : 0 }; root.classList.add('dragging'); wake(); });
  const lift = (e: PointerEvent) => {
    if (grip) { if (grip.id === 'arm') dock.release(); else if (grip.id === 'switch') dock.open(); else if (down && down.far < 4) dock.set(grip.id, grip.id === 'volume' ? (dock.state.volume ? 0 : 6) : dock.state.tone > 5 ? 2 : 9); down = grip = null; }
    if (down && e.type === 'pointerup' && down.far < 6 && place.i === 0 && place.t === 0 && (strangeNow() || touches(e.clientX, e.clientY))) { if (strangeNow()) go(SHADOWS[wrong.index].id); else pluck(); }
    down = null; world.drag = null; root.classList.remove('dragging'); if (e.pointerType !== 'mouse') before.set(NaN, NaN); wake();
  };
  window.addEventListener('pointerup', lift); window.addEventListener('pointercancel', lift);
  document.addEventListener('pointerleave', () => { aim.x = aim.y = 0; before.set(NaN, NaN); wake(); });
  const strangeNow = () => visitor === 'secret' && root.dataset.visitor === 'secret' && place.i === 0 && place.t === 0;
  /** is this pixel on the guitar? */
  const touches = (x: number, yy: number) => { const a = toScreen(director.now, 0, 12.5, 0, p).clone(), b = toScreen(director.now, 0, 2.4, 0, p).clone(), wide = (b.y - a.y) * .17; return yy > a.y && yy < b.y && Math.abs(x - a.x) < (yy > a.y + (b.y - a.y) * .55 ? wide : wide * .4); };

  // ------------------------------------------------------------------ every frame
  let y = window.scrollY, place: Place = { i: 0, t: 0, h: 0 }, before_ = performance.now(), time = 0, awake = true, locked = 0, lit = world.calm ? 1 : 0, beat = .016, since = 0, used = 0, skip = false, was = -1, scene = '', shown = 1;
  function wake() { awake = true; used = performance.now(); }
  /** This machine cannot keep up: draw fewer pixels, then leave out the contact shadows, then fewer pixels again. */
  function relief() {
    if (scale > .85) scale = Math.max(.8, scale * Math.min(.88, Math.sqrt(.015 / beat))); else if (stage.contact) stage.contact = false; else if (scale > .6) scale = .6; else return;
    stage.resize(W, H, scale); since = 0; beat = .016; awake = true;
  }
  const bodies = [...main.querySelectorAll<HTMLElement>('.copy, .parts')];

  function frame(now: number) {
    requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - before_) / 1000); before_ = now;
    if (flight) { const u = (now - flight.at) / flight.dur; window.scrollTo(0, flight.from + (flight.to - flight.from) * pace(Math.min(1, u))); if (u >= 1) land(); }
    const want = window.scrollY, still = y === want;
    if (!still) { y = flight || world.calm ? want : want + (y - want) * Math.exp(-dt * 11); if (Math.abs(y - want) < .4) y = want; awake = true; }
    if (dock.step(dt)) awake = true;
    if (!awake && !strings.ringing) return;
    // nothing but idle sway, on a phone or with nobody at the controls: half the frames are enough
    const idle = still && !world.drag && !strings.ringing && !dark && lit === 1 && (TOUCH.matches || now - used > 8000);
    if (idle && (skip = !skip)) return;
    awake = false; time += dt;

    if (dark) { lit = world.calm ? 0 : Math.max(0, lit - dt / .3); awake = true; if (!lit) { const then = dark; dark = null; then(); } }
    else if (lit < 1) { lit = Math.min(1, lit + dt / (world.calm ? .01 : 1.3)); awake = true; }
    if (lit !== shown) { shown = lit; main.style.opacity = lit === 1 ? '' : String(smooth(lit * 1.4)); }
    world.pointer.x = ease(world.pointer.x, TOUCH.matches ? 0 : aim.x, 4, dt); world.pointer.y = ease(world.pointer.y, TOUCH.matches ? 0 : aim.y, 4, dt);
    if (Math.abs(world.pointer.x - aim.x) + Math.abs(world.pointer.y - aim.y) > .002 && !TOUCH.matches) awake = true;

    place = track.at(y);
    const a = track.stops[place.i], b = track.stops[place.i + 1], A = SCENES[a.el.id], B = b && SCENES[b.el.id];
    const near = place.t < .5 ? place.i : place.i + 1, name = track.stops[near].el.id;
    if (name !== scene) { scene = name; root.dataset.scene = name; root.style.setProperty('--fold', `${Math.round(director.shots[near].fold)}px`); }
    root.dataset.layout = track.stops[near].el.classList.contains('turned') ? 'beside' : SCENES[name].layout;
    // text leaves before the pieces cross it, and comes back once they have settled
    a.panel.style.opacity = place.t ? String(1 - smooth(place.t / .24)) : ''; if (b) b.panel.style.opacity = String(smooth((place.t - .7) / .26));
    if (track.long) { track.roll(place.i, window.scrollY); track.roll(place.i + 1, window.scrollY); }
    if (director.frame(place, dt)) awake = true;
    wrong.update(strangeNow()); world.turn = wrong.turn; stage.room.u.uInkOn.value = strangeNow() ? 0 : 1;
    let t = place.t; if (world.calm) t = t < .5 ? 0 : 1;
    let n = 363;
    if (t > 0 && t < 1) {
      n = travel(guitar, strings, A.shape, B.shape, t, time); awake = true;
      acts[a.el.id as keyof typeof acts].update(1 - smooth(t / .1), dt, time); acts[b.el.id as keyof typeof acts].update(smooth((t - .92) / .08), dt, time);
    } else {
      const s = t === 1 ? b : a; rest(guitar, strings, t === 1 ? B.shape : A.shape);
      if (acts[s.el.id as keyof typeof acts].update(1, dt, time)) awake = true;
    }
    if (n > locked && place.t > .4) sound.knock(Math.min(1, (n - locked) / 9));
    if (n === 363 && locked < 363 && locked > 0 && place.t > .5) arrive(place.i + 1);
    locked = n;
    const pieces = n + (t > 0 && t < .86 ? 0 : 6); if (pieces !== was) count.textContent = String(was = pieces);

    onGuitar = (t === 0 && A.shape === 'guitar') || (t === 1 && B.shape === 'guitar'); sounding();
    guitar.setWhole(onGuitar); guitar.flush(); strings.update(dt, time);
    canvas.style.opacity = world.calm && place.t ? String(Math.min(1, Math.abs(place.t * 2 - 1) * 1.6)) : '';

    const bend = dock.state.bend, sag = bend * SAG; stage.sag.value = sag; sound.bend(-5 * bend); droop(sag);
    stage.studio.level = smooth(lit); stage.tone(1 - dock.state.tone / 10);
    world.tags.place(director.project); stage.render(dt);
    if (!idle && !document.hidden) { beat += (dt - beat) * .05; if (++since > 40 && beat > .023) relief(); }
  }

  /** The text hangs from the same slack line as the picture. */
  let drooped = false;
  function droop(sag: number) {
    if (!sag && !drooped) return; drooped = !!sag;
    for (const el of bodies) {
      if (!sag) { el.style.transform = ''; continue; }
      const x = (el.getBoundingClientRect().left + el.offsetWidth / 2) / W;
      el.style.transform = `translateY(${(sag * 4 * x * (1 - x) * H).toFixed(2)}px) rotate(${(Math.atan(4 * sag * (1 - 2 * x) * H / W)).toFixed(5)}rad)`;
    }
  }

  /** Every project that lands adds one note. The last scene plays them all. */
  function arrive(i: number) {
    if (i === track.stops.length - 1) { CHORD.forEach((_, s) => { strings.amp[s] = world.calm ? 0 : .05; }); sound.strum(CHORD, .055, 1); wake(); }
    else { const s = (i - 1) % 5; sound.pluck(s, CHORD[s], .8); if (!world.calm) strings.amp[s] = .03; }
  }

  // ------------------------------------------------------------------ go
  root.classList.replace('loading', 'ready');
  layout(true);
  // a link to one project opens on that project
  const first = track.find(location.hash.slice(1)); if (first > 0) window.scrollTo(0, track.stops[first].from + 2);
  y = window.scrollY;
  // coming back from Quick view, the switch should not still say Recruiters
  window.addEventListener('pageshow', (e) => { if (e.persisted) dock.choose(visitor); });
  window.addEventListener('resize', () => layout()); new ResizeObserver(() => { track.measure(vh); wake(); }).observe(main); WIDE.addEventListener('change', () => layout(true));
  window.addEventListener('scroll', wake, { passive: true });
  // for the scripts in tools/, and for anyone who opens the console
  Object.assign(window, { site: { world, track, director, dock, stage, relief, snap: () => { y = window.scrollY; lit = 1; wake(); } } });
  requestAnimationFrame(frame);
}

start().catch((e) => { console.error(e); root.className = 'flat'; });
