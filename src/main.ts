import { Vector3 } from 'three';
import { AT, clock, Film } from './film';
import { Show, type Beat } from './show';
import { Solo, wanted, type Fret } from './solo';
import { Sound } from './sound/sound';
import { STEP } from './sound/synth';
import { World, type Quality } from './world/world';

const root = document.documentElement, $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T, q = new URLSearchParams(location.search);
const smooth = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); }, clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), frame = () => new Promise<number>((r) => requestAnimationFrame(r)), secs = () => performance.now() / 1000;
type Mode = 'open' | 'pull' | 'film' | 'release' | 'land' | 'jam' | 'blast' | 'after';

/** A guess at what this machine can draw. If it is wrong, the picture gets smaller until it runs smoothly. */
function guess(): Quality | 'none' {
  const ask = q.get('quality'); if (ask === 'high' || ask === 'medium' || ask === 'low') return ask;
  const gl = document.createElement('canvas').getContext('webgl2'), info = gl?.getExtension('WEBGL_debug_renderer_info'), name = info ? String(gl!.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ''; gl?.getExtension('WEBGL_lose_context')?.loseContext();
  if (/swiftshader|llvmpipe|basic render/i.test(name)) return 'none'; if (matchMedia('(pointer: coarse)').matches) return ((navigator as { deviceMemory?: number }).deviceMemory ?? 8) >= 6 ? 'medium' : 'low'; return /intel/i.test(name) && !/arc/i.test(name) ? 'medium' : 'high';
}
const PIXELS: Record<Quality, number> = { high: 3.7e6, medium: 1.5e6, low: 7e5 }, LONG = AT.end - AT.string, BAR = STEP * 16;

async function start() {
  const canvas = $<HTMLCanvasElement>('stage'), bar = $('load').querySelector('i')!, got = (f: number) => bar.style.setProperty('--got', `${Math.round(f * 100)}%`), quality = guess(); if (quality === 'none') { root.className = 'plain'; return; }
  const sound = new Sound(), w = new World(canvas, quality); await w.load('./model/', (f) => got(f * .7));
  const wave = new Float32Array(512).map((_, i) => { const t = i / 512 * Math.PI * 2; return Math.tanh(2.2 * (Math.sin(t) + .5 * Math.sin(2 * t + 1) + .35 * Math.sin(3 * t + 2) + .2 * Math.sin(5 * t))) * .8; });
  const film = new Film(w, wave), show = new Show(film), solo = new Solo(); film.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- the size of the picture
  let share = 1, unit = 1, wide = 0;
  const size = () => {
    const cw = canvas.clientWidth || innerWidth, ch = canvas.clientHeight || innerHeight, dpr = Math.min(devicePixelRatio || 1, 2), k = Math.min(dpr, Math.sqrt(PIXELS[quality] / (cw * ch))) * share, tall = cw / ch < .85;
    w.hold(new Vector3(0, 11, 0), tall ? 1.22 : .3); w.stage.layoutSign(tall); w.resize(cw * k, ch * k); film.frame(cw / ch);
    // phones change height whenever the address bar slides away; that must not move the story
    if (cw !== wide) { const at = scrollY / unit; wide = cw; unit = Math.max(480, innerHeight * 1.08); track(); if (mode === 'film') scrollTo(0, at * unit); }
  };
  const track = () => { $('track').style.height = mode === 'film' ? `${LONG * unit + innerHeight}px` : '100vh'; };

  // --- where we are
  let mode: Mode = 'open', since = secs(), intro = 0, t = 0, pull = 0, drag: { id: number; y: number } | null = null, began = 0, speed = 0, auto = false, clockBase = 0, heat = 0, lastPress = -9, slot = 0, first = true, ghostNext = 0, lean = 0, leanTo = 0, strumY: number | null = null, idleTip = 0;
  const held = new Set<string>(), hits: { at: number; f: Fret; force: number }[] = [];
  const go = (m: Mode) => { mode = m; since = secs(); root.dataset.mode = m; track(); };

  // --- words
  const says = [...document.querySelectorAll<HTMLElement>('.say')].map((el) => { const [a, b] = el.dataset.at!.split(' ').map(Number); return { el, a, b }; }), metres = film.cable.length * .1, total = clock(AT.end, metres), nice = (s: number) => { const m = Math.floor(s / 60), r = Math.round(s % 60), S = (n: number, x: string) => `${n} ${x}${n === 1 ? '' : 's'}`; return m ? `${S(m, 'minute')}${r ? ` ${S(r, 'second')}` : ''}` : S(r, 'second'); };
  const put = (k: string, v: string) => document.querySelectorAll(`[data-say="${k}"]`).forEach((e) => { e.textContent = v; }); put('wave', String(Math.round(2 * .648 * 82.41))); put('cable', metres.toFixed(0)); put('cable-time', String(Math.round(metres / 2e8 * 1e9))); put('total', total.toFixed(4));
  const face = $('clock').querySelector('b')!, cells = Array.from({ length: 11 }, (_, i) => { const e = document.createElement('i'); if (i === 1) { e.className = 'dot'; e.textContent = '.'; } face.append(e); return e; }), digits = cells.filter((_, i) => i !== 1); let shown = '';
  const tell = (s: number) => { const x = s.toFixed(9).replace('.', ''); if (x === shown) return; const lead = x.search(/[1-9]/); digits.forEach((e, i) => { if (x[i] !== shown[i]) e.textContent = x[i]; e.classList.toggle('lit', lead >= 0 && i >= lead); }); shown = x; };
  const dial = $('dial'), marks = Array.from({ length: 12 }, (_, i) => { const e = document.createElement('i'); e.textContent = String(i); dial.append(e); return e; }); let dialed = -1;
  const turn = (h: number) => { const n = Math.floor(h + .001); if (n === dialed) return; dialed = n; marks.forEach((e, i) => { e.classList.toggle('lit', i < n); e.classList.toggle('top', i === n); }); dial.setAttribute('aria-valuenow', String(n)); };
  const tip = (s: string) => { const e = $('tip'); if (e.textContent !== s) e.textContent = s; e.classList.toggle('quiet', !s); };

  // --- sound can only begin with a click, a tap or a key
  const button = $<HTMLButtonElement>('sound'), label = () => { const on = sound.on && (sound.running || mode === 'open'); button.textContent = on ? 'Sound on' : 'Sound off'; button.setAttribute('aria-pressed', String(on)); };
  const wake = () => { if (sound.on) { sound.unlock(); setTimeout(label, 120); } }; for (const e of ['pointerdown', 'pointerup', 'keydown']) addEventListener(e, wake, { capture: true, passive: true });
  button.addEventListener('click', () => { sound.mute(button.getAttribute('aria-pressed') === 'true'); if (sound.on) sound.unlock(); label(); setTimeout(label, 150); });
  document.addEventListener('visibilitychange', () => sound.rest(document.hidden));

  // --- one: the string
  const pluck = () => { if (mode !== 'open' && mode !== 'pull') return; drag = null; film.loose = true; film.flash = film.calm ? .25 : 1; intro = film.calm ? 1 : Math.max(intro, .001); clockBase = intro; far = 0; began = secs(); scrollTo(0, 0); go('film'); wake(); sound.pluck(2.4); (document.activeElement as HTMLElement | null)?.blur(); };
  $('pluck').addEventListener('click', pluck);
  canvas.addEventListener('pointerdown', (e) => { if (mode === 'open' && e.button === 0) { drag = { id: e.pointerId, y: e.clientY }; pull = 0; film.loose = false; go('pull'); try { canvas.setPointerCapture(e.pointerId); } catch { /* the finger has already gone */ } } });
  canvas.addEventListener('pointermove', (e) => { if (drag?.id === e.pointerId) pull = clamp(Math.abs(e.clientY - drag.y) / 130); });
  for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, (e) => { if (drag?.id === (e as PointerEvent).pointerId) pluck(); });
  addEventListener('wheel', (e) => { if (mode === 'open' && e.deltaY > 0) pluck(); auto = false; label2(); }, { passive: true });
  addEventListener('touchstart', () => { auto = false; label2(); }, { passive: true });

  // --- two: scrolling is time
  const run = $<HTMLButtonElement>('run'), label2 = () => { const s = auto ? 'Hold time' : 'Let time run'; if (run.textContent !== s) run.textContent = s; };
  run.addEventListener('click', () => { auto = !auto; autoY = scrollY; label2(); }); run.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
  const mouse = { x: 0, y: 0, on: false }; addEventListener('pointermove', (e) => { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = 1 - e.clientY / innerHeight * 2; mouse.on = e.pointerType === 'mouse'; }, { passive: true });

  // --- three: let it ring
  const RISE = 1.75, WAIT = BAR * 2; let from = 1, begun = 0;
  const release = () => { auto = false; from = t; scrollTo(0, 0); (document.activeElement as HTMLElement | null)?.blur(); if (film.calm) { land(); return; } go('release'); sound.rise(RISE); };
  const land = () => { sound.silence(); sound.land(); sound.startBand(WAIT); begun = secs() + WAIT; heat = 0; slot = 0; first = true; lastPress = -9; ghostNext = 8; hits.length = 0; held.clear(); show.still(); turn(0); tip(''); $('cue').classList.remove('quiet'); go('land'); };
  $('ring').addEventListener('click', release); $('encore').addEventListener('click', () => { show.reset(); sound.hush(); land(); });
  $('rewind').addEventListener('click', () => { show.reset(); sound.hush(); intro = 0; t = 0; film.flash = 0; root.classList.remove('done', 'calmed'); go('open'); scrollTo(0, 0); label(); });

  // --- four: the visitor's solo
  /** seconds since bar one, by whichever clock the ears are on */
  const music = () => sound.running && sound.begun ? sound.now - sound.begun : secs() - begun;
  const note = (want: number, force: number, ghost = false) => {
    const m = music(), grid = STEP / 2; if (m < -.05) return; slot = Math.max(Math.ceil((m + .008) / grid), slot + 1); if (slot * grid - m > .34) { slot--; return; } const at = slot * grid;
    const f = solo.next(want, Math.floor(at / BAR) % 8, m - lastPress > .45, slot % 8 === 0); sound.sing(f.midi, sound.begun + at, 1e9, force); hits.push({ at, f, force });
    const gap = m - lastPress; lastPress = m; heat = ghost ? Math.min(Math.max(heat, 1.6), heat + .05) : heat + .115 * clamp(gap / .2, .22, 1); if (heat >= 11) finale(); return at;
  };
  const press = (id: string, want: number, force = .8) => { if (mode !== 'jam') return; if (first) { first = false; $('cue').classList.add('quiet'); if (sound.running) sound.choke(sound.now); } held.add(id); idleTip = secs(); note(want, force); };
  const lift = (id: string) => { if (!held.delete(id) || held.size || mode !== 'jam') return; sound.choke(Math.max(sound.now + .02, sound.begun + slot * STEP / 2 + .1)); };
  addEventListener('keydown', (e) => {
    if (mode === 'open' && ['ArrowDown', 'PageDown'].includes(e.key)) { e.preventDefault(); pluck(); return; } if (mode === 'film' && ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'].includes(e.key)) { auto = false; label2(); }
    if (mode !== 'jam' || e.ctrlKey || e.metaKey || e.altKey || e.key === 'Tab' || /^F\d+$/.test(e.key)) return; if (e.key === 'Escape') { finale(); return; } if (document.activeElement === $('enough') && ['Enter', ' '].includes(e.key)) return; e.preventDefault(); if (!e.repeat) press(e.code || e.key, wanted(e.code || e.key), .65 + Math.random() * .35);
  });
  addEventListener('keyup', (e) => lift(e.code || e.key)); addEventListener('blur', () => { for (const h of [...held]) lift(h); });
  // tap high for high notes; keep a finger or the mouse down and drag to lean on the tremolo arm
  addEventListener('pointerdown', (e) => { if (mode !== 'jam' || (e.target as HTMLElement).closest('button, a')) return; strumY = e.clientY; press(`p${e.pointerId}`, 88 - 34 * e.clientY / innerHeight + 4 * (e.clientX / innerWidth - .5), .9); });
  addEventListener('pointermove', (e) => { if (mode === 'jam' && strumY !== null && held.has(`p${e.pointerId}`)) leanTo = clamp((strumY - e.clientY) / (innerHeight * .3), -1, .25) * 12; });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, (e) => { leanTo = 0; strumY = null; lift(`p${(e as PointerEvent).pointerId}`); });
  addEventListener('contextmenu', (e) => { if (mode === 'jam') e.preventDefault(); });
  const HOLD = 3.4; let rose = false;
  const finale = () => { if (mode !== 'jam') return; sound.stopBand(1); sound.thump(.9); rose = false; heat = 11; turn(11); held.clear(); leanTo = lean = 0; sound.lean(0); go('blast'); };
  $('enough').addEventListener('click', finale);

  // --- every frame
  const beat = (): Beat => { const m = Math.max(0, music() - sound.lag); return { beat: m / (STEP * 4), bar: Math.floor(m / BAR), heat, loud: sound.running && sound.on ? sound.loud : .35 + .4 * Math.exp(-((m / (STEP * 4)) % 1) * 3) }; };
  let last = secs(), scene = film.scene, piece = 0; const parts = [AT.coil, AT.cable, AT.valves, AT.vacuum, AT.speaker];
  const tick = (dt: number, now: number) => {
    const s = now - since, p = film.pointer, ease = 1 - Math.exp(-dt * 5); p.x += ((mouse.on ? mouse.x : 0) - p.x) * ease; p.y += ((mouse.on ? mouse.y : 0) - p.y) * ease; film.flash *= Math.exp(-dt * 2.6); const was = t;
    const wideScreen = film.aspect > 1, room = mode === 'open' || mode === 'after' ? 1 : mode === 'pull' ? 1 - smooth(0, .3, intro) : mode === 'film' ? 1 - smooth(0, .3, t) + smooth(12, 12.35, t) : 0; film.shift.set(wideScreen ? (.15 + .07 * smooth(1.8, 2.15, film.aspect)) * room : 0, wideScreen ? 0 : (mode === 'after' ? .28 : .16) * room);
    if (mode === 'open') { t = 0; film.set(0, now, 0); show.sign(smooth(0, 1.6, s), now); }
    else if (mode === 'pull') { const k = clamp(s / .9); intro = Math.max(intro, .34 * k * k * (3 - 2 * k)); film.set(intro, now, pull); show.sign(1 - .6 * pull, now); }
    else if (mode === 'film') {
      if (intro < 1) { const k = clamp(s / 2.9); intro = Math.max(clockBase, clockBase + (1 - clockBase) * (1 - (1 - k) ** 2.3)); }
      if (auto) { autoY += unit * .17 * dt; scrollTo(0, autoY); if (autoY >= LONG * unit) { auto = false; label2(); } }
      const to = clamp(scrollY / unit, 0, LONG); far += (to - far) * (1 - Math.exp(-dt * 8)); if (Math.abs(to - far) < .0004) far = to; t = intro + far; speed += ((t - was) / Math.max(dt, .001) - speed) * (1 - Math.exp(-dt * 12)); film.set(t, now, 1); if (t < .5) show.sign(1 - smooth(.02, .22, t), now); tell(clock(t, metres));
      for (const x of says) x.el.classList.toggle('now', t >= x.a && t < x.b); const done = t > 12.32; if (done !== root.classList.contains('done')) { root.classList.toggle('done', done); if (done) $('yours').textContent = `You took ${nice(now - began)}.`; }
      sound.journey(t, intro < 1 ? 0 : speed, clamp((intro - .8) * 5), dt);
    } else if (mode === 'release') { const k = clamp(s / RISE); t = from > 12 ? AT.string + (AT.end - .2 - AT.string) * k ** 1.7 : from + (AT.end - .2 - from) * k ** 1.7; film.set(t, now, 1); film.lens.shutter = 1.3; if (k >= 1) land(); }
    else if (mode === 'land') { show.land(beat(), s, now, dt); if (music() >= -.02 || s > WAIT + 1) { go('jam'); idleTip = now; } }
    else if (mode === 'jam') {
      const m = music(), b = beat(); while (hits.length && hits[0].at <= m - sound.lag) { const h = hits.shift()!; show.play(h.f, h.force); }
      // nobody playing: the guitar shows how it is done
      if ((first || m - lastPress > 9) && m > ghostNext * STEP) { const n = ghostNext % 32, rest = [6, 7, 14, 15, 23, 29, 30, 31].includes(n); if (!rest) note(70 + 11 * Math.sin(ghostNext * .19), .7, true); else if (sound.running) sound.choke(sound.now); ghostNext = Math.max(ghostNext + 1, Math.ceil(m / STEP)); if (!first && m - lastPress < 1) first = true; }
      if (!first) heat = Math.max(0, heat - dt * (m - lastPress > .6 ? .32 : .05)); lean += (leanTo - lean) * (1 - Math.exp(-dt * 14)); sound.lean(lean); sound.layer([1, 1, clamp(.45 + heat / 5)]); turn(heat);
      tip(first && m > 4 * BAR ? '' : !first && now - idleTip > 1.2 && m - lastPress > 1.2 ? 'Don\'t stop now.' : heat > 9 ? 'One more.' : heat > 5 ? 'Louder.' : heat > 2.2 && heat < 4 ? 'Hold a note and drag down to lean on the tremolo arm.' : ''); if (first) $('cue').classList.remove('quiet');
      show.concert(b, now, dt, lean);
    } else if (mode === 'blast') { if (!rose && s > HOLD - 1.15) { rose = true; sound.rise(1.1); } show.blast(beat(), s, HOLD, now, dt); if (s >= HOLD) { sound.silence(); sound.land(1.1); show.still(); go('after'); } }
    else { show.after(s, now, dt); root.classList.toggle('calmed', s > 3.2); }
    if (mode !== 'after') root.classList.remove('calmed'); if (mode !== 'film') root.classList.remove('done');
    if (mode === 'film') film.hold(mouse.x, mouse.y, mouse.on && t > 2.7 && t < 4.25);
    const at = parts.findIndex((x) => t < x); if (film.scene !== scene || at !== piece) { w.pipe.cut(); scene = film.scene; piece = at; } w.draw(film.lens, now, dt, film.scene);
  };
  let far = 0, autoY = 0;

  // --- draw everything once behind the curtain, so that nothing has to be prepared in the middle of the film
  size(); film.set(0, 0, 1); let creep = .7; const inch = setInterval(() => got(creep += (.94 - creep) * .06), 100); await w.pipe.prepare([w.scene, film.coil.scene, film.valves.scene, film.vacuum.scene], w.camera); clearInterval(inch); const looks = [0, 1, 3.4, 4.8, 6.1, 7.5, 8.5, 9.5, 10.8, 12.5]; for (const [i, x] of looks.entries()) { film.set(x, 0, 1); w.draw(film.lens, 0, .016, film.scene); got(creep + (.98 - creep) * (i + 1) / looks.length); await frame(); }
  show.play({ midi: 76, string: 4, fret: 12 }, 1); show.concert({ beat: 0, bar: 0, heat: 6, loud: 0 }, 0, .016, 0); w.draw(film.lens, 0, .016, film.scene); await frame(); show.blast({ beat: 0, bar: 0, heat: 6, loud: 0 }, .5, HOLD, 0, .016); w.draw(film.lens, 0, .016, film.scene); show.reset(); await Promise.all([Promise.race([sound.ready('note'), new Promise((r) => setTimeout(r, 4000))]), document.fonts.ready]); got(1); tell(0); turn(0);
  history.scrollRestoration = 'manual'; scrollTo(0, 0); root.className = 'live'; go('open'); size(); addEventListener('resize', size);

  // --- keep it smooth: if frames are late, draw fewer pixels, but only if that turns out to help
  let sum = 0, n = 0, before = 0, step = .8, settled = false;
  const pace = (raw: number) => { if (settled || raw > 1.5 || document.hidden) return; sum += Math.min(raw, .3); if (++n < 50 && (n < 6 || sum < 1.6)) return; const avg = sum / n; sum = n = 0; if (before && avg > before * .94) { settled = true; share = Math.min(1, share / step); size(); return; } if (avg > 1 / 47 && share > .42) { before = avg; step = Math.min(.8, Math.max(.55, Math.sqrt(.017 / avg))); share *= step; size(); } else before = 0; };
  Object.assign(window, { site: { get mode() { return mode; }, get t() { return t; }, get heat() { return heat; }, get share() { return share; }, quality, sound, film, w, show, hold: false, tick, music } });
  const loop = () => { const now = secs(), raw = now - last; last = now; pace(raw); if (!(window as unknown as { site: { hold: boolean } }).site.hold) tick(Math.min(raw, .05), now); requestAnimationFrame(loop); }; last = secs(); requestAnimationFrame(loop);
  canvas.addEventListener('webglcontextlost', () => { root.className = 'plain'; });
}
start().catch((e) => { console.error(e); root.className = 'plain'; });
