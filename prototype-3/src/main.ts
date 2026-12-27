import { street, view } from './show/camera';
import { Show, SOLO } from './show/show';
import { wanted } from './show/solo';
import type { Quality } from './gfx/pipeline';
import { ORDER } from './song';
import { Sound } from './sound/sound';
import { digits, Hud, Loader } from './ui/hud';
import { pick } from './ui/pick';
import { City } from './world/city';

const root = document.documentElement, $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T, q = new URLSearchParams(location.search), frame = () => new Promise<number>((r) => requestAnimationFrame(r)), secs = () => performance.now() / 1000, wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** A guess at what this machine can draw. If it is wrong, the picture gets smaller until it runs smoothly. */
function guess(): Quality | 'none' {
  const ask = q.get('quality'); if (ask === 'high' || ask === 'medium' || ask === 'low') return ask;
  const gl = document.createElement('canvas').getContext('webgl2'), info = gl?.getExtension('WEBGL_debug_renderer_info'), name = info ? String(gl!.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ''; gl?.getExtension('WEBGL_lose_context')?.loseContext(); if (!gl) return 'none';
  if (/swiftshader|llvmpipe|basic render/i.test(name)) return 'none'; if (matchMedia('(pointer: coarse)').matches) return ((navigator as { deviceMemory?: number }).deviceMemory ?? 8) >= 6 ? 'medium' : 'low'; return /intel/i.test(name) && !/arc/i.test(name) ? 'medium' : 'high';
}
const PIXELS: Record<Quality, number> = { high: 3.7e6, medium: 1.5e6, low: 7e5 };

async function start() {
  const quality = guess(); if (quality === 'none') { root.className = 'plain'; return; }
  const loader = new Loader(), canvas = $<HTMLCanvasElement>('stage'), sound = new Sound(48000, (navigator.hardwareConcurrency ?? 4) > 4 ? 3 : 2), city = new City(canvas, quality); let creep = .04; const inch = setInterval(() => loader.got(creep += (.9 - creep) * .035), 90);
  await Promise.all([document.fonts.load("800 40px 'Baloo Tamma 2 Variable'"), document.fonts.load("600 40px 'Baloo Tamma 2 Variable'", 'ವಿವೇಕ್'), document.fonts.load('400 40px Shrikhand')]); await city.load('./');
  const hud = new Hud(), show = new Show(city, sound, hud), coarse = matchMedia('(pointer: coarse)').matches; show.touch = coarse; show.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- the size of the picture
  let share = 1; const size = () => { const cw = canvas.clientWidth || innerWidth, ch = canvas.clientHeight || innerHeight, dpr = Math.min(devicePixelRatio || 1, 2), k = Math.min(dpr, Math.sqrt(PIXELS[quality] / (cw * ch))) * share; city.resize(cw * k, ch * k); if (Math.abs(show.aspect - cw / ch) > .001) show.frame(cw / ch); root.style.setProperty('--tall', `${$('band').offsetHeight}px`); show.leave.foot = ($('bye').offsetHeight + 24) / ch; };

  // --- sound can only begin with a click, a tap or a key
  const button = $<HTMLButtonElement>('sound'), label = () => { button.setAttribute('aria-pressed', String(sound.on)); button.title = sound.on ? 'Sound is on' : 'Sound is off'; }, wake = () => { if (sound.on && show.mode !== 'idle') sound.unlock(); }; for (const e of ['pointerdown', 'pointerup', 'keydown']) addEventListener(e, wake, { capture: true, passive: true });
  button.addEventListener('click', () => { sound.mute(sound.on); if (sound.on && show.mode !== 'idle') sound.unlock(); label(); }); label();

  // --- the tab: its light changes with ours, and while nobody is looking the light waits
  const icon = document.querySelector<HTMLLinkElement>('link[rel=icon]')!, red = icon.href, name = document.title, title = () => { document.title = document.hidden && show.mode === 'song' ? `Still red | ${name}` : name; }; document.addEventListener('visibilitychange', () => { sound.rest(document.hidden); title(); });

  // --- hands. In the street they lean on horns; from the sky they play a guitar
  const drop = () => (document.activeElement as HTMLElement | null)?.blur(), honk = () => { drop(); show.honk(); }, solo = () => show.mode === 'song' && show.t > SOLO[0] && show.t < SOLO[1], strings = () => show.play.open, mouse = { x: 0, y: 0, on: false, down: false }, fingers = new Set<number>(), at = (e: PointerEvent): [number, number] => [e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2];
  $('horn').addEventListener('click', honk);
  hud.onAsk = (m) => { if (!show.invite(m)) show.lean(m); }; hud.onHover = (m) => { show.over = m; };
  const poke = (nx: number, ny: number, slack: number) => {
    const f = pick(city, nx, ny, slack); if (!f) return false; if (f.what === 'cop') { show.whistle(); return true; } if (f.what === 'signal') { hud.say('It has made up its mind.', '', 2); return true; }
    if (f.member) { if (!show.invite(f.member)) show.lean(f.member); } else show.toot(f.i!); return true;
  };
  canvas.addEventListener('pointerdown', (e) => { if (e.button) return; const [x, y] = at(e); mouse.x = x; mouse.y = y; if (show.mode === 'idle') { honk(); return; } if (strings()) { mouse.down = true; fingers.add(e.pointerId); try { canvas.setPointerCapture(e.pointerId); } catch { /* the finger has already gone */ } show.play.forget(); if (solo() && coarse) show.play.key(`p${e.pointerId}`, 73 - 13 * y, .9, show.t); // nearer frets are higher notes, as on the real thing
     else show.play.press(x, y, show.t); return; } if (!poke(x, y, e.pointerType === 'mouse' ? .004 : .02)) show.honk(); });
  addEventListener('pointermove', (e) => { const [x, y] = at(e); mouse.x = x; mouse.y = y; mouse.on = e.pointerType === 'mouse'; if (strings() && e.target === canvas && (mouse.on || fingers.has(e.pointerId))) for (const c of e.getCoalescedEvents?.() ?? [e]) show.play.move(...at(c), show.t, mouse.down); }, { passive: true });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, (e) => { const id = (e as PointerEvent).pointerId; fingers.delete(id); mouse.down = fingers.size > 0; show.play.forget(); show.play.lift(`p${id}`, show.t); });
  document.addEventListener('pointerleave', () => { mouse.on = false; }); canvas.addEventListener('contextmenu', (e) => { if (strings()) e.preventDefault(); });
  let turned = 0; addEventListener('wheel', (e) => { turned += Math.max(0, e.deltaY); if (turned > 120 && show.mode === 'song') { turned = -260; const m = ORDER.find((x) => show.jam.since[x] === Infinity); if (m) show.invite(m); } }, { passive: true });
  addEventListener('keydown', (e) => {
    if ($<HTMLDialogElement>('fine').open || e.ctrlKey || e.metaKey || e.altKey || e.key === 'Tab' || e.key === 'Escape' || /^F\d+$/.test(e.key)) return; const on = document.activeElement?.closest('button, a'), press = ['Enter', ' '].includes(e.key); if (on && press) return;
    if (solo()) { e.preventDefault(); if (!e.repeat) show.play.key(e.code || e.key, wanted(e.code || e.key), .65 + Math.random() * .35, show.t); return; } if (e.repeat) { if (press) e.preventDefault(); return; }
    if (strings()) { if (e.key.length === 1 || press) { e.preventDefault(); show.play.strum(wanted(e.code || e.key), show.t); } return; }
    if (press || e.key === 'ArrowDown') { e.preventDefault(); honk(); return; } const n = '12345678'.indexOf(e.key); if (n >= 0) hud.onAsk?.(ORDER[n]);
  });
  addEventListener('keyup', (e) => show.play.lift(e.code || e.key, show.t)); addEventListener('blur', () => show.play.hush());

  // --- the short way out, and the way back in. A button that was clicked lets go at once, so that the space bar stays a horn; one that was reached by keyboard keeps its place
  addEventListener('click', (e) => { if (e.detail && (e.target as Element).closest?.('button')) drop(); }, true);
  const fine = $<HTMLDialogElement>('fine'); $('jump').addEventListener('click', () => { if (show.mode === 'leave') { drop(); show.ahead(); return; } $('left').textContent = String(hud.left); fine.showModal(); fine.scrollTop = 0; if (sound.on) { sound.unlock(); sound.shot('printer', { k: .5 }); } }); fine.addEventListener('click', (e) => { if (e.target === fine) fine.close(); });
  $('again').addEventListener('click', () => { drop(); show.reset(); });
  hud.onMode = (m) => { const green = m === 'leave' || m === 'end', href = green ? red.replace('favicon', 'favicon-green') : red; if (icon.href !== href) icon.href = href; $('jump').textContent = m === 'leave' ? 'Skip the ride' : 'Jump the signal'; }; hud.onAct = (a) => { document.querySelector('.shade')!.classList.toggle('off', ['dark', 'sky', 'all', 'last'].includes(a)); if (a === 'join') root.style.setProperty('--tall', `${$('band').offsetHeight}px`); if (a === 'end') { hud.say('The road is yours.', '', 2.9); setTimeout(() => { if (show.mode === 'end') root.classList.add('there'); }, 3400); } };

  // --- draw everything once behind the curtain, so that nothing has to be prepared in the middle of the song
  size(); show.tick(1e-4); await city.pipe.prepare([city.scene], city.camera); clearInterval(inch); const L = show.lens, far = view([186, 420, 12.1], [186, 0, 12], 46), close = view([150, 2.4, 6], [170, 3, 4], 44); city.signs.group.visible = true;
  for (const [i, p] of [far, close, street(show.aspect)].entries()) { show.rig.apply(city.camera, p, show.aspect, 0); L.trail = i ? 0 : 1; L.blur = i ? .006 : 0; for (let k = 0; k < 2; k++) city.draw(L, i + k * .02); loader.got(creep = Math.max(creep, .9) + .02); await frame(); } city.signs.group.visible = false; L.trail = 0;
  await Promise.race([Promise.all((['chaos', 'toot-truck', 'tweet', 'hall', 'idle'] as const).map((n) => sound.ready(n))), wait(6000)]);

  // --- the lamp in the middle of the screen turns out to be the one over the road
  const lamp = view([116.42, 6.66, 1.25], [118.245, 6.66, 1.25], 38); show.arrive(lamp, 0); show.tick(1e-4); root.className = 'live'; hud.mode('idle'); size(); show.tick(1e-4); digits($<HTMLCanvasElement>('count').getContext('2d')!, '120');
  { const a = show.project(118.245, 6.885, 1.25)!, b = show.project(118.245, 6.435, 1.25)!, h = canvas.clientHeight; await loader.done(Math.abs(a.y - b.y) / 2 * h, (a.x + b.x) / 4 * innerWidth, -(a.y + b.y) / 4 * h, show.calm); } show.arrive(lamp, 3.4); addEventListener('resize', size);

  // --- keep it smooth: if frames are late, draw fewer pixels, but only if that turns out to help
  let sum = 0, n = 0, before = 0, step = .8, settled = false; const pace = (raw: number) => { if (settled || raw > 1.5 || document.hidden) return; sum += Math.min(raw, .3); if (++n < 50 && (n < 6 || sum < 1.6)) return; const avg = sum / n; sum = n = 0; if (before && avg > before * .94) { settled = true; share = Math.min(1, share / step); size(); return; } if (avg > 1 / 47 && share > .42) { before = avg; step = Math.min(.8, Math.max(.55, Math.sqrt(.017 / avg))); share *= step; size(); } else before = 0; };
  const site = { show, city, sound, hud, quality, hold: false, get share() { return share; } }; Object.assign(window, { site }); let last = secs(), look = 0, hot = '';
  const loop = () => {
    const now = secs(), raw = now - last; last = now; requestAnimationFrame(loop); if (site.hold) return; pace(raw); const dt = Math.min(raw, .1), ease = 1 - Math.exp(-dt * 4), rig = show.rig; rig.px += ((mouse.on ? mouse.x : 0) - rig.px) * ease; rig.py += ((mouse.on ? mouse.y : 0) - rig.py) * ease;
    // what the pointer is on, a few times a second
    if (mouse.on && !coarse && (look += dt) > .06) { look = 0; const f = show.inStreet ? pick(city, mouse.x, mouse.y, .004) : undefined, want = strings() ? 'crosshair' : f || show.mode === 'idle' ? 'pointer' : 'default'; if (want !== hot) canvas.style.cursor = hot = want; if (!document.querySelector('.plate:hover, .plate:focus-visible')) show.over = f?.member; }
    show.tick(dt); hud.beat(show.jam.hit);
  }; requestAnimationFrame(loop); canvas.addEventListener('webglcontextlost', () => { root.className = 'plain'; });
}
start().catch((e) => { console.error(e); root.className = 'plain'; });
