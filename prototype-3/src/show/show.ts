// The director. One red light, two minutes, from the first honk to the last one.
import * as THREE from 'three';
import { G } from '../gfx/shared';
import { lens, type Lens } from '../gfx/pipeline';
import { ACT, BAR, CREW, HOOK, ORDER, ROOTS, STEP, when, type Member } from '../song';
import { MIX, type Loop } from '../sound/mix';
import type { Sound } from '../sound/sound';
import type { City } from '../world/city';
import { SEGMENTS, type Conductor } from '../world/crew';
import { ROW, type Kind, KINDS } from '../world/traffic';
import { CRANK } from '../sound/strokes';
import { blend, over, path, Rig, street, view, type Pose } from './camera';
import { DRIVERS, Jam, LINE, type Driver } from './jam';
import { Leave, PULL, RIDE } from './leave';
import { chase, clamp, fade, Line, mix, smooth, SPAN, spring } from './line';
import { Play } from './play';

/** Everything the show asks of the page around it. */
export interface Page {
  say(text: string, small?: string, secs?: number): void; hush(): void;
  crew(m: Member, state: 'wait' | 'next' | 'in'): void; count(n: number, shown: boolean): void; mode(m: Mode): void; act(a: string): void;
  /** a word painted in the air, at a place in the picture (-1..1); with `before` it ends there */ peep(word: string, x: number, y: number, size: number, before?: boolean): void;
  note(address: string, x: number, y: number, own: boolean): void;
}
export type Mode = 'idle' | 'song' | 'leave' | 'end';
/** between these two seconds every key is a note */ export const SOLO = [ACT.solo * BAR, ACT.all * BAR];
const S = (bar: number) => bar * BAR, CUT = S(ACT.moo), DROP = S(ACT.sky), GREEN = S(ACT.green), LAST = 110.8, DIVE = 114.0, DOWN = 116.6;
/** the light under each of them when they play */
const GLOW: Record<Member, [number, number, number]> = { bullet: [2.2, .22, .10], bus: [.10, .55, 2.0], truck: [2.0, .75, .08], auto: [1.7, 1.25, .08], cow: [1.5, 1.35, 1.1], taxi: [1.9, 1.7, 1.0], scooter: [2.0, .16, .95], pothole: [.75, .25, 2.1] }, /** and the light for whoever is left at the end */ LAST_GLOW: [number, number, number] = [1.9, 1.42, .72];
/** what each kind of horn says */
const WORD: Record<Kind, string[]> = { truck: ['BAAAAM', 'BHOM BHOM'], bus: ['POOONK', 'PAAAAM'], auto: ['PIP PIP', 'KRRRK'], suv: ['PAAAN', 'POM POM'], sedan: ['PEEEP', 'PON PON'], hatch: ['PEEP', 'PEEM PEEM'], scooter: ['TEET', 'MEEP'], bike: ['PEEN', 'PIP PIP'] };
const HORN: Record<Kind, 'truck' | 'bus' | 'auto' | 'taxi' | 'hatch' | 'suv' | 'scooter' | 'bike'> = { truck: 'truck', bus: 'bus', auto: 'auto', suv: 'suv', sedan: 'taxi', hatch: 'hatch', scooter: 'scooter', bike: 'bike' };
const HOOKS = new Line(HOOK), V = new THREE.Vector3();
/** Fireworks over the roofs, for as long as everybody plays: the second, the place, how high, how large, which colour, flat or not, half in gold or not. They keep clear of the guitar. */
const SHELLS: [number, number, number, number, number, number, boolean, boolean][] = ([[48, 0, 250, -84, 1], [48, 0, 60, 118, 1.1], [48, 3, 330, 88, .9], [48, 12, 170, 96, .9], [49, 0, 390, -70, 1], [49, 6, -40, -104, 1], [49, 12, 260, 78, .8], [50, 0, 200, -98, 1.1], [50, 6, 350, 112, 1], [50, 12, 110, -92, .8], [51, 0, 300, -112, 1], [51, 6, 30, 120, 1.1], [51, 12, 420, 66, .8], [52, 0, 230, 110, 1.2], [52, 0, 330, -86, 1.2], [52, 6, -70, 96, 1], [52, 12, 150, -100, .9], [53, 0, 400, -104, 1], [53, 6, 300, 92, 1], [53, 10, 70, -112, 1], [53, 12, 190, 104, .9], [54, 0, 260, -96, 1.2], [54, 0, 120, 112, 1.2], [54, 3, 360, 84, 1.1], [54, 6, 20, -106, 1], [54, 12, 420, -76, 1.1]] as const).map(([b, s, x, z, k], i) => [b * BAR + when(s), x, 46 + (i * 17) % 30, z, 31 * k, (i * .381966) % 1, i % 5 === 3, i % 3 === 1]);

export class Show {
  mode: Mode = 'idle'; /** seconds into the song */ t = -1; now = 0; readonly rig = new Rig(); readonly jam: Jam; readonly play: Play; readonly leave: Leave; readonly lens: Lens = lens(); aspect = 16 / 9;
  /** no swaying, shaking or rushing about */ get calm() { return this.rig.calm; } set calm(v) { this.rig.calm = v; }
  /** the member under the pointer */ over?: Member;
  private cues: { at: number; go: (at: number) => void; heard: boolean }[] = []; private heardTo = 0; private seenTo = 0; private nextIn = S(ACT.join); private leapt = false; private longer = 0; private way!: (t: number) => Pose; private flash = 0; private near = 0; private shapeSaid = ''; private stage = 0; private look_: { x: number; z: number; k: number } = { x: 112, z: 1, k: 0 }; private bands = new Float32Array(8); private point = 0;
  constructor(readonly city: City, readonly sound: Sound, readonly page: Page) {
    this.jam = new Jam(city.traffic, city.plan); this.play = new Play(city, sound); this.leave = new Leave(city); this.frame(16 / 9); this.score();
    this.play.onNote = (address, x, z, force, own) => { const p = this.project(x, 0, z); if (p && own) page.note(address, p.x, p.y, own); city.houses.u.uPulse.value.set(x, z, 0, .5 + force * .6); this.ring = this.now; this.spark(x, z, force, own); };
  }
  private ring = -9;
  /** which band members are in */
  get inn() { return ORDER.filter((m) => this.jam.since[m] <= this.t); }

  // --- what is heard, and what is seen, and when. Sounds are handed over a little early so that they are exactly in time
  private score() {
    const s = this.sound, hear = (at: number, go: (when: number) => void) => this.cues.push({ at, go, heard: true }), see = (at: number, go: () => void) => this.cues.push({ at, go, heard: false }), p = this.page, open = (l: Partial<Record<Loop, number>>, at: number, soft?: number) => { for (const [n, k] of Object.entries(l)) s.open(n as Loop, k as number, at, soft); }, town = MIX.town, street = MIX.street;
    // one man has had enough
    hear(S(ACT.whistle), (w) => { s.hush(.012, w); s.shot('tweet', { k: .62, at: w, echo: .5 }); s.open('idle', .05, w, .02); }); see(S(ACT.whistle), () => { p.say('One man has had enough.', '', 2.6); this.later(.10, () => { const q = this.project(114.4, 2.1, -.1); if (q) p.peep('TWEEEEEET', q.x, q.y, this.aspect < .95 ? 1.2 : 1.5, true); }); this.rig.ease(this.now, this.calm ? .001 : .42); this.stage = 1; });
    for (let i = 0; i < 4; i++) hear(S(ACT.count) + i * .5, (w) => s.shot('tap', { k: i === 3 ? .8 : .66, at: w, echo: .35 }));
    hear(S(ACT.groove), (w) => open({ tick: street.tick * 2.6 }, w)); hear(S(ACT.join) + 6, (w) => open({ tick: street.tick }, w, 1.5)); see(S(ACT.count) + 1.2, () => this.rig.ease(this.now, this.calm ? .001 : 2.4)); see(S(ACT.groove), () => { this.stage = 2; p.act('join'); p.say('Tap anyone. They all play something.', '', 0); });
    see(S(ACT.full), () => { this.rig.ease(this.now, 1.6); this.stage = 3; p.act('full'); p.say('Now that’s a jam.', '', 3.2); });
    hear(CUT - 7, (w) => s.shot('climb', { k: .62, at: w })); see(S(ACT.rise) + 1.2, () => p.say('Hold on.', '', 3));
    // somewhere a fuse gives up
    hear(CUT, (w) => { s.close(w, .006); s.open('idle', 0, w, .01); s.shot('thunk', { k: .5, at: w, echo: .3 }); }); see(CUT, () => { this.stage = 4; p.act('dark'); p.say('Power cut.', '', 1.3); }); hear(CUT + .18, (w) => s.shot('moo', { k: .5, at: w, echo: .5, pan: .1 }));
    hear(DROP, (w) => { s.shot('boom', { k: .75, at: w }); open({ drums: town.drums, dhol: town.dhol, bass: town.bass, guitars: town.guitars, lead: town.lead, tick: town.tick }, w); }); see(DROP, () => { this.stage = 5; p.act('sky'); p.say('', '', 0); }); see(DROP + 4, () => p.say('You were inside it all along.', '', 4.2)); see(DROP + 2, () => { this.play.open = true; });
    hear(S(36), (w) => { s.shot('boom', { k: .4, at: w }); open({ brass: town.brass, above: town.above, cow: town.cow }, w); }); see(S(36) + .6, () => p.say(this.touch ? 'Drag across the strings.' : 'The strings work. Drag across them.', '', 5.5));
    hear(S(ACT.solo), (w) => { s.shot('boom', { k: .4, at: w }); open({ lead: 0, above: 0, brass: .10, cow: 0, guitars: .21, drums: .46 }, w); }); see(S(ACT.solo), () => { p.act('solo'); if (this.longer) p.say('The signal likes this.', 'Eight more bars.', 0); else p.say('Your solo.', this.touch ? 'Tap the neck, fast. Any fret is the right one.' : 'Mash the keyboard. Any key is the right one.', 0); });
    hear(S(ACT.all), (w) => { s.shot('boom', { k: .55, at: w }); s.choke(w); open(Object.fromEntries(Object.entries(town).map(([n, k]) => [n, k * 1.24])), w); }); see(S(ACT.all), () => { p.act('all'); p.hush(); this.play.hush(); });
    see(LAST, () => { p.act('last'); }); hear(S(56), (w) => open({ lead: 0, above: 0, scooter: 0 }, w, .05)); see(DIVE - .4, () => { this.play.open = false; this.play.hush(); });
    hear(S(57), (w) => open({ brass: 0, cow: 0, guitars: .2 }, w)); hear(S(58), (w) => { open({ drums: 0, dhol: 0, bass: 0, guitars: 0, bullet: .5, tick: .16, truck: 0 }, w, .02); s.shot('climb', { k: .5, at: w, from: 3 }); }); see(S(58), () => { p.act('three'); });
    hear(GREEN, (w) => { s.close(w, .004); s.open('idle', 0, w, .01); s.hush(.012, w); }); const go = (e: number) => GREEN + e;
    // half a second of nothing, in which somebody small is already impatient
    hear(go(.24), (w) => s.shot('toot-scooter', { k: .2, at: w, echo: .5, pan: -.2 })); hear(go(.5), (w) => { s.shot('boom', { k: .8, at: w }); s.shot('chord', { k: .8, at: w }); s.shot('drive', { k: .85, at: w }); }); see(go(.5), () => { p.hush(); this.flash = 1; this.breeze = 9; });
    hear(go(8), (w) => s.open('night', .4, w, 2.5)); see(go(9.6), () => p.say(`${(this.city.traffic.n - 1).toLocaleString('en-IN')} vehicles leave.`, '', 3.4)); see(go(PULL - .3), () => p.say('One does not.', '', 2.6));
    hear(go(PULL), (w) => s.shot('crank', { k: .6, at: w, echo: .3 })); hear(go(PULL + 3.3), (w) => s.open('putt', .30, w, .5)); see(go(RIDE), () => { p.act('ride'); });
    this.leave.notes().forEach((n, i) => { hear(go(n.at), (w) => { n.low.forEach((m, k) => s.pick(k, m, .62, w + k * .014, true, -.15)); s.pick(5, n.midi, .95, w + n.low.length * .014, true, .1); }); see(go(n.at), () => { this.city.strings.pluck(3, n.x, 1.25); n.low.forEach((_, k) => this.city.strings.pluck([0, 1, 4, 5][k], n.x, .8)); p.act(`note${i}`); }); });
    const nut = this.leave.notes().at(-1)!.at; hear(go(nut + 1.5), (w) => s.open('putt', .10, w, 1.6)); hear(go(this.leave.done - .2), (w) => s.open('putt', 0, w, .25));
    this.cues.sort((a, b) => a.at - b.at);
  }
  touch = false; /** run without drawing, to get somewhere quickly */ blind = false;

  /** The first honk starts everything. Later ones are only honks. */
  honk() {
    this.sound.unlock(); if (this.mode === 'idle') { this.begin(); return; }
    const truck = this.city.traffic.named.get('truck')!; this.toot(truck, .5);
  }
  private begin() {
    const s = this.sound; this.mode = 'song'; this.t = 0; this.heardTo = this.seenTo = 0; this.rig.hurry(this.now, .75); s.begin(.03); s.shot('toot-truck', { k: .75, at: s.when(0), echo: .3 }); s.shot('chaos', { k: 1.25, at: s.when(0) + .16 }); s.open('idle', .16, s.when(0), .3); this.stage = 0; this.page.mode('song'); this.page.act('chaos'); this.page.say('Everyone honks.', '', 1.9); this.onChaos?.(this.now);
    // a narrow window shows few of them, so there the ones beside and behind us make up for it
    let seen: number[] = [], rest: number[] = []; for (let k = 0; k < 30; k++) this.later(.06 + k * .056, () => { if (k % 6 === 0 || !seen.length) { seen = this.inSight(); rest = this.inSight(24, false); } const out = k > 1 && rest.length > 0 && (k * .7549) % 1 < clamp(1 - seen.length / 14, 0, .55), l = out ? rest : seen; this.word(l[Math.floor((k * .618034) % 1 * l.length)], k < 3 ? 1.25 : 1, out); }); this.city.birds.fright(this.now + .05); this.breeze = 13;
  }
  onChaos?: (now: number) => void;
  private waiting: { at: number; go: () => void }[] = []; private later(secs: number, go: () => void) { this.waiting.push({ at: this.now + secs, go }); }

  /** a place in the city, in the picture; undefined if it is behind us */
  project(x: number, y: number, z: number) { V.set(x, y, z).project(this.city.camera); return V.z > 1 || V.z < -1 ? undefined : { x: V.x, y: V.y }; }
  /** vehicles that are close enough to be heard, nearest first: those in the picture, or all the others */
  private inSight(far = 60, inside = true) { const T = this.city.traffic, e = this.city.camera.position, l: [number, number][] = []; for (let i = 0; i < T.n; i++) { const o = i * ROW, d = Math.hypot(T.rows[o] - e.x, T.rows[o + 2] - e.z); if (T.rows[o + 1] < -50 || d > far || d < 3) continue; const p = this.project(T.rows[o], 1.6, T.rows[o + 2]); if (inside === (!!p && Math.abs(p.x) < .9 && Math.abs(p.y) < .9)) l.push([d, i]); } return l.sort((a, b) => a[0] - b[0]).map((q) => q[1]); }
  /** somebody's horn, written the way it sounds. If we cannot see them, it comes in from their side of the window */
  private word(i: number | undefined, size = 1, out = false) { if (i === undefined) return; const T = this.city.traffic, k = KINDS[T.type[i]], o = i * ROW, high = k === 'truck' || k === 'bus' ? 3.3 : 2.1, p = out ? { x: T.rows[o + 2] < this.city.camera.position.z ? -.95 : .95, y: mix(-.42, .34, (i * .381966) % 1) } : this.project(T.rows[o], high, T.rows[o + 2]); if (!p || Math.abs(p.x) > .96 || p.y > .95 || p.y < -.9) return; const d = Math.hypot(T.rows[o] - this.city.camera.position.x, T.rows[o + 2] - this.city.camera.position.z), w = WORD[k]; if (d < 95) this.page.peep(w[(Math.random() * w.length) | 0], p.x, p.y, size * clamp(17 / d, .5, 1.35)); }
  /** Lean on somebody's horn. It lands on the next sixteenth, in a key that suits the song. */
  toot(i: number, k = .42) {
    const T = this.city.traffic, s = this.sound, kind = KINDS[T.type[i]], p = this.project(T.rows[i * ROW], 1, T.rows[i * ROW + 2]), at = this.t >= S(ACT.count) && this.t < GREEN ? s.next() : 0; s.shot(`toot-${HORN[kind]}`, { k, at, echo: .3, pan: clamp((p?.x ?? 0) * .8, -.8, .8), rate: [1, 1, 1.122, .891, 1.335][(Math.random() * 5) | 0] }); this.jam.poke(i, this.now + Math.max(0, at - s.now)); this.word(i);
  }
  /** somebody in the band has been touched while already playing, or before there is a band */
  lean(m: Member) { if (m === 'cow') { const s = this.sound; s.shot('moo', { k: .32, at: this.t >= S(ACT.count) && this.t < GREEN ? s.next(4) : 0, echo: .4, rate: 1.06 }); const p = this.project(111.4, 1.9, 2.2); if (p) this.page.peep('MOOO', p.x, p.y, 1.1); this.mooed = this.now; } else this.toot(this.city.traffic.named.get(m)!); }
  /** the policeman minds being poked */
  whistle() { const s = this.sound; s.shot('tweet', { k: .3, at: this.t >= S(ACT.count) && this.t < GREEN ? s.next(2) : 0, echo: .4, rate: 1.12 }); const p = this.project(114.4, 2.1, .2); if (p) this.page.peep('TWEET', p.x, p.y, 1); }
  /** close enough to the ground to touch somebody */ get inStreet() { return this.stage < 4 || this.stage >= 7 || (this.t > DOWN && this.away < 5) || (this.away > PULL - 1 && this.mode !== 'end'); }
  /** begin somewhere else and come to wherever we should be */
  arrive(from: Pose, secs: number) { this.rig.last = { ...from }; if (secs) this.rig.ease(this.now, this.calm ? .001 : secs); else { this.rig.ease(this.now, 1e9); } }
  /** Ask one of the eight to play. They come in at the next bar, like anyone would. */
  invite(m: Member, own = true) {
    if (this.mode !== 'song' || this.jam.since[m] < Infinity || this.t < S(ACT.count) || this.t > S(ACT.full) - .3) return false; const bar = Math.max(ACT.join, Math.ceil((this.t + .14) / BAR)), at = S(bar); this.jam.since[m] = at; this.sound.open(m, MIX.street[m], this.sound.when(at) - .008, .004); this.page.crew(m, 'next'); this.nextIn = Math.max(at + S(own ? 3 : (this.count8() % 2 ? 3 : 2)), S(ACT.join)); return true;
  }
  private count8() { return ORDER.filter((m) => this.jam.since[m] < Infinity).length; }
  /** Move to another part of the song. The loops do not notice, because they are four bars long and so are the steps. */
  private jump(secs: number) { this.t += secs; this.sound.skipped += secs; this.heardTo = this.seenTo = this.t; this.play.rewind(); for (const m of ORDER) if (this.jam.since[m] < Infinity) this.jam.since[m] = Math.max(0, Math.min(this.jam.since[m], this.jam.since[m] + secs)); }

  /** Nobody has to sit through the last ride. Straight to where the auto stops. */
  ahead() { if (this.mode !== 'leave') return; const s = this.sound; this.jump(GREEN + this.leave.done - .25 - this.t); s.open('putt', 0, 0, .2); s.open('night', .4, 0, 1); this.page.hush(); this.rig.ease(this.now, this.calm ? .001 : 1.6); }

  // --- the clock
  tick(dt: number) {
    this.now += dt; const s = this.sound; for (let i = this.waiting.length - 1; i >= 0; i--) if (this.waiting[i].at <= this.now) this.waiting.splice(i, 1)[0].go();
    if (this.mode === 'idle' && !this.blind && (this.bored -= dt) < 0) { this.bored = 1.7 + Math.random() * 2.6; const l = this.inSight(46), i = l[Math.floor(Math.random() * l.length)]; if (i !== undefined) { this.jam.poke(i, this.now); this.word(i, .8); } }
    if (this.mode !== 'idle') { this.t += dt; const h = s.heard; if (h !== undefined) { const e = h - this.t; this.t += Math.abs(e) > .2 ? e : e * (1 - Math.exp(-dt * 7)); } this.run(); }
    this.jam.update(this.t, this.now, dt); if (this.away >= 0) this.leave.update(this.away, dt); this.people(dt); this.light(dt); this.airs(dt); const p = this.look(dt); this.rig.apply(this.city.camera, p, this.aspect, this.now); this.glass(dt); this.play.update(this.t, dt); if (!this.blind) this.city.draw(this.lens, this.now);
  }
  /** seconds since the light changed; below zero while it has not */ get away() { return this.mode === 'leave' || this.mode === 'end' ? this.t - GREEN : -1; }
  private run() {
    const t = this.t, early = t + .16 + this.sound.lag; for (const c of this.cues) { if (c.heard ? c.at > this.heardTo && c.at <= early : c.at > this.seenTo && c.at <= t) c.go(this.sound.when(c.at)); } this.heardTo = Math.max(this.heardTo, early); this.seenTo = Math.max(this.seenTo, t);
    // nobody has to be asked. They come in by themselves in the end
    if (t < S(ACT.full) - .5 && t >= this.nextIn - 1.2) { const m = ORDER.find((x) => this.jam.since[x] === Infinity); if (m) this.invite(m, false); }
    for (const m of ORDER) { const at = this.jam.since[m]; if (at <= t && !this.told.has(m)) { this.told.add(m); this.page.crew(m, 'in'); const [x, z] = this.where(m); this.look_ = { x, z, k: 1 }; this.point = this.now; this.page.say(CREW[m].name + '.', CREW[m].part, 2.2); } }
    // everyone is in: no need to wait for the clock
    const all = Math.max(...ORDER.map((m) => this.jam.since[m])); if (!this.leapt && all < Infinity && t < S(ACT.full) - 4.1) { const bar = Math.floor(t / BAR), to = ACT.full + bar % 4; if (t >= all + S(2) && t % BAR < .1 && bar % 4 < 3) { this.leapt = true; this.jump(S(to - bar)); this.cues.find((c) => c.at === S(ACT.full) && !c.heard)?.go(0); } }
    // a solo that is going well gets more time. Signals here have been known to do that
    if (t >= S(ACT.all) - .55 && t < S(ACT.all) - .3 && this.longer < 3 && t - this.play.last < 3 && this.play.heat > 2.2) { this.longer++; this.jump(-S(8)); return; }
    if (t > S(ACT.solo) + 2.2 && t < S(ACT.all) - .4 && t - this.play.last > 3.4) this.play.ghost(t);
    if (t >= GREEN && this.mode === 'song') { this.mode = 'leave'; this.page.mode('leave'); this.page.act('green'); this.onGreen?.(); }
    if (this.mode === 'leave' && t >= GREEN + this.leave.done) { this.mode = 'end'; this.play.open = true; this.page.mode('end'); this.page.act('end'); }
    // the strings show what the lead guitar is playing
    if (t > DROP + when(8) && t < S(56)) { const a = this.strung, b = t; if (b > a && b - a < .5) { const solo = t > S(ACT.solo) && t < S(ACT.all); if (!solo) HOOKS.between(a, b, (_, h) => { const m = h.m! - 12, i = m >= 64 ? 5 : m >= 59 ? 4 : 3, open = [40, 45, 50, 55, 59, 64][i]; this.city.strings.pluck(i, this.play.fretX(m - open + (m - open < 1 ? 5 : 0)), .9 * h.v); }); LINE.chug.between(a, b, (at, h) => { const i = [0, 2, 0, 1][Math.floor(at / BAR) % 4]; this.city.strings.pluck(i, 46 + 14 * (h.s % 3), .5); }); } } this.strung = t;
  }
  private beam = 0; /** how far behind the last one we are, until the camera takes off without our headlights */ private gap = [-8, 2.4]; private strung = 0; private mooed = -9; private told = new Set<Member>(); onGreen?: () => void;
  where(m: Member): [number, number] { if (m === 'cow') return [111.4, 2.6]; const T = this.city.traffic, i = T.named.get(m)! * ROW; return [T.rows[i], T.rows[i + 2]]; }

  // --- the policeman, the cow, and the light under whoever is playing
  private people(dt: number) {
    const { cop, cow, spots, traffic: T } = this.city, t = this.t, now = this.now, [r, l] = cop.arms, song = this.mode === 'song', set = (a: typeof r, up: number, out: number, bend: number, turn: number, k: number) => { a.up = chase(a.up, up, k, dt); a.out = chase(a.out, out, k, dt); a.bend = chase(a.bend, bend, k, dt); a.turn = chase(a.turn, turn, k, dt); };
    if (this.away >= 0) this.wave(this.away, set, dt);
    else if (!song || t < S(ACT.whistle) - .25) { set(l, 1.62, .08, .12, 0, 6); set(r, .35, .16, .5, 0, 6); cop.lean = chase(cop.lean, song ? -.06 : 0, 5, dt); cop.twist = chase(cop.twist, .10 * Math.sin(now * .4), 3, dt); cop.bob = 0; }
    else if (t < S(ACT.count) - .3) { const blow = clamp((t - S(1)) * 9) * clamp((S(1) + .95 - t) * 5); set(r, 1.16, .02, 1.92, .68, 18); set(l, 1.98 + .03 * Math.sin(now * 40) * blow, .62, .22, -.62, 16); cop.lean = chase(cop.lean, .05 - .10 * blow, 14, dt); cop.twist = chase(cop.twist, .02 * Math.sin(now * 40) * blow, 30, dt); }
    else if (t < S(ACT.groove)) { const a = t < S(2) ? 9 : ((t - S(2)) / .5) % 1 * .5, down = fade(a, 9); set(r, 1.75 - .55 * down, .05, .55 - .3 * down, 0, 30); set(l, 1.75 + .1 * down, .30, .75, 0, 12); cop.lean = chase(cop.lean, .02, 8, dt); cop.bob = -.02 * down; }
    else {
      // down, in, out, up: the way it is taught, only larger
      const b = t / .5, i = Math.floor(b) % 4, f = b % 1, k = 1 - (1 - Math.min(1, f * 1.25)) ** 3, P = [[1.02, 0, .22], [1.42, .62, .55], [1.42, -.62, .30], [2.35, 0, .50]], A = P[(i + 3) % 4], B = P[i], big = t < S(ACT.join) ? .7 : 1, up = 1.45 + (mix(A[0], B[0], k) - 1.45) * big, turn = mix(A[1], B[1], k) * big; set(r, up, .06, mix(A[2], B[2], k), turn, 40);
      const who = this.now - this.point; if (who < 1.3) { const a = Math.atan2(this.look_.z - .2, 114.6 - this.look_.x); set(l, 1.5, .1, .05, -a, 12); cop.twist = chase(cop.twist, a * .5, 9, dt); } else { set(l, 1.35 + .35 * (up - 1.45), .22, .75, turn * .6, 14); cop.twist = chase(cop.twist, .16 * Math.sin(b * Math.PI / 2), 9, dt); } cop.bob = -.05 * fade(f * .5, 8); cop.lean = chase(cop.lean, .05 * Math.sin(b * Math.PI / 4), 5, dt);
    }
    cop.whistle.visible = song && t > S(1) - .3 && t < S(2) - .35; cop.baton.visible = t > S(2) - .35;
    const bell = LINE.cow.sum(t, (a, h, j) => h.v * (j % 2 ? 1 : -1) * spring(a, 8, 24), .8, this.jam.since.cow), own = this.now - this.mooed, moo = own < 1.3 ? smooth(0, .2, own) * (1 - smooth(.9, 1.3, own)) : t > CUT && t < DROP ? smooth(CUT + .15, CUT + .4, t) * (1 - smooth(CUT + 1.1, CUT + 1.45, t)) : 0; cow.shake = .24 * bell; cow.nod = chase(cow.nod, moo ? -.34 * moo : .05 * Math.sin(now * .8) + (this.jam.since.cow <= t ? .07 * Math.sin(t * 6.283) : 0), 9, dt);
    // signs that answer to a headlight
    { const e = this.away, S = this.city.signs; S.group.visible = e > 14.4 && this.city.camera.position.y < 60; if (S.group.visible) S.update(this.leave.ride.x, smooth(PULL + 2, RIDE, e)); if (e > RIDE - .6) { this.sound.pace('putt', .82 + .62 * clamp(this.leave.ride.v / 19)); const p = this.project(this.leave.ride.x, 1, this.leave.ride.z); if (p) this.sound.place('putt', clamp(p.x * .7, -.7, .7)); } }
    // whoever is at the front turns a headlight on him
    { const e = this.city.camera.position, k = this.beam = chase(this.beam, song && this.stage === 1 && t < S(2) + 1.4 ? 1 : 0, 9, dt), [at, us] = G.uBeamAt.value, [to, ahead] = G.uBeamTo.value, [lamp, ours] = G.uBeam.value; at.set(e.x - 1, 2.6, e.z - 1.1); to.set(114.6, 1.6, .2).sub(at).normalize(); lamp.setRGB(3.4 * k, 2.8 * k, 2.1 * k); ours.setRGB(0, 0, 0);
      // at night it is our own; later it belongs to the last one on the road, and ours shines on its back, and on what hangs there
      if (t > DIVE) { const a = this.away, own = smooth(DOWN - 1.2, DOWN, t) * (1 - smooth(4.4, 6, a)), ride = smooth(PULL + 1.6, PULL + 3, a) * (1 - smooth(this.leave.done, this.leave.done + 1, a)), q = this.leave.ride; if (a > 9) { at.set(q.x + 1.3, .8, q.z); to.set(1, .07, 0).normalize(); } else { at.set(e.x - .4, 1.0, e.z); to.set(1, .035, 0).normalize(); } const w = a > 9 ? 2.6 * ride : 2.0 * own; lamp.setRGB(w, .86 * w, .64 * w);
        const f = 1.5 * smooth(PULL - 1.7, PULL - .4, a) * (1 - smooth(this.leave.parting + 1.3, this.leave.parting + 4.3, a)); if (a < this.leave.parting) this.gap = [e.x + .4 - q.x, e.z - q.z]; us.set(q.x + this.gap[0], 1.05, q.z + this.gap[1]); ahead.set(q.x - .6, 1.1, q.z).sub(us).normalize(); ours.setRGB(f, .84 * f, .60 * f); } }
    let n = 0; const cold = t < CUT ? 1 : t > S(58) && t < GREEN ? .8 : 0; for (const m of [...DRIVERS, 'cow'] as Member[]) { const [x, z] = this.where(m), hit = this.jam.hit[m] * cold, warm = (this.over === m ? .22 + .08 * Math.sin(now * 7) : 0) + (this.mode === 'song' && this.stage === 2 && this.jam.since[m] === Infinity ? .05 + .05 * Math.max(0, Math.sin(now * 2.6 + n)) : 0), last = m === 'auto' ? 1.1 * smooth(this.leave.parting + 1.2, this.leave.parting + 4, this.away) : 0, k = Math.max(hit * .85, warm, last), g = last ? LAST_GLOW : GLOW[m], i = m === 'cow' ? -1 : T.named.get(m)!, L = i < 0 ? 1.1 : T.len[i] / 2, W = i < 0 ? .5 : T.wide[i] / 2; if (m === 'cow') spots.set(n, x, z, W, L, 0, g[0] * k, g[1] * k, g[2] * k); else spots.set(n, x, z, L, W, T.rows[i * ROW + 3], g[0] * k, g[1] * k, g[2] * k); n++; }
    for (const m of ORDER) { const [x, z] = this.where(m), p = this.project(x, 1, z); if (p) this.sound.place(m as Loop, clamp(p.x * .75, -.8, .8)); }
  }

  /** come on, come on; and then a salute, for the last one */
  private wave(e: number, set: (a: Conductor['arms'][number], up: number, out: number, bend: number, turn: number, k: number) => void, dt: number) {
    const { cop } = this.city, [r, l] = cop.arms, auto = this.leave.ride, s = Math.sin(e * 8.2), gone = smooth(12.5, 14, e), look = auto.x > 101.6 ? Math.atan2(auto.z - .2, 114.6 - auto.x) : 0;
    if (e < .5) { set(r, 1.0, .1, .5, 0, 10); set(l, 1.2, .1, .4, 0, 10); } else if (e < 13) { set(r, 1.45 + .12 * s, .55, .75 + .55 * s, -.75 + .45 * s, 16); set(l, 1.52, .75, .12 + .1 * s, .5, 10); } else if (auto.x > 104 && auto.x < 150) { set(r, 1.62, .62, 2.30, .1, 9); set(l, .06, .08, .1, 0, 7); } else { set(r, .1, .10, .16, 0, 4); set(l, .1, .10, .16, 0, 4); }
    cop.twist = chase(cop.twist, e < 13 ? .16 * Math.sin(e * 4.1) : clamp(look, -1.9, 1.9), 5, dt); cop.lean = chase(cop.lean, .05 * (1 - gone), 5, dt); cop.bob = e < 13 && e > .5 ? -.02 * Math.abs(s) : 0;
  }

  // --- what is in the air: smoke, steam, petals, sparks
  private aired = -1; private steam = 0; private breeze = 0; private strums: number[] = []; private lastShell = -9; private bored = 3;
  private spark(x: number, z: number, force: number, own: boolean) {
    const { city, now } = this, solo = this.t > SOLO[0] && this.t < SOLO[1], size = (solo ? 9 : 6) + 5 * force; city.sparks.fire(x, 2.4, z, now, own ? size : size * .8, (x * .0091 + z * .031 + 4) % 1, !own, true); if (this.mode !== 'end' || !own) return;
    // the road is empty, but there is still somebody in town with a box of matches
    this.strums = this.strums.filter((a) => now - a < .4); this.strums.push(now); if (this.strums.length > 4 && now - this.lastShell > .55) { this.lastShell = now; this.strums.length = 0; const p = this.rig.last, r = (k: number) => Math.sin(now * k * 91.7), w = p.d * .30; city.sky.fire(p.x + r(1) * w * Math.min(1.6, this.aspect), Math.min(46, p.d * .16), p.z + r(1.7) * w, now, clamp(p.d * .085, 7, 34), (now * .37) % 1, false, r(3) > 0); }
  }
  private airs(dt: number) {
    const { city, now } = this, { puffs, petals } = city, T = city.traffic, t = this.t, was = this.aired, e = this.away, step = t > was && t - was < .5, R = (m: Driver) => T.named.get(m)! * ROW; this.aired = t; city.train.update(this.mode === 'idle' ? now : t);
    if (step && t > SHELLS[0][0] - 1 && t < LAST) for (const [at, x, y, z, size, hue, ring, gold] of SHELLS) if (at > was && at <= t) city.sky.fire(x, y, z, now - (t - at), size, hue, ring, gold);
    this.breeze = chase(this.breeze, 0, .9, dt); petals.u.uGust.value += this.breeze * dt; petals.u.uMany.value = chase(petals.u.uMany.value, this.mode === 'idle' ? .4 : e > PULL ? .75 : this.stage < 2 ? .9 : .6, .7, dt); if (city.camera.position.y > 40) return;
    // tea is always on
    if ((this.steam -= dt) < 0) { this.steam = .3; const z = -(city.plan.neckHalf(128) + 2.7); puffs.blow(127.5, 1.5, z, now, [.1, .5, .12], .15, .34, 2.3, .3); puffs.blow(128.1, 1.45, z + .1, now, [.05, .4, .1], .12, .28, 2, .3); }
    if (!step) return; const out = (x: number, y: number, z: number, v: [number, number, number], r: number, k: number, life: number) => puffs.blow(x, y, z, now, v, r, k, life);
    if (this.mode === 'song' && t < CUT) {
      const { rows: r } = T, a = R('bus'), b = R('bullet'), c = R('truck'), d = R('pothole'); LINE.pothole.between(was, t, (at, h) => { if (at >= this.jam.since.pothole) for (const [vx, vz] of [[.6, 1.5], [-.7, 1.1], [.1, 2.0]]) out(r[d] + 1.1, .16, r[d + 2] + .95, [vx, 2.6 * h.v, vz], .15, .6, .75); }); LINE.bus.between(was, t, (at, h) => { if (at < this.jam.since.bus) return; for (const x of [-2.7, 2.9]) out(r[a] + x, .32, r[a + 2] - 1.32, [-.5, .15, -3.4 * h.v], .42, .62, 1.1); }); LINE.bullet.between(was, t, (at, h) => { if (at >= this.jam.since.bullet) out(r[b] - 1.0, .34, r[b + 2] - .2, [-2.2 * h.v, .2, -.2], .15, .55, .9); }); LINE.truck.between(was, t, (at) => { if (at >= this.jam.since.truck) out(r[c] - 2.4, .42, r[c + 2] + 1.28, [-.6, .1, 1.5], .2, .4, 1.1); });
    }
    if (e >= 0) { const r = T.rows, p = this.leave.ride; for (const c of CRANK) if (PULL + c > e - dt && PULL + c <= e) { out(p.x - 1.5, .36, p.z + .35, [-1.7, .3, .5], .30, .85, 1.9); out(p.x - 1.5, .36, p.z + .35, [-2.3, .5, .9], .22, .7, 1.5); } if (e > PULL + CRANK[9] && e < RIDE + 2.2 && Math.floor(e * 9) !== Math.floor((e - dt) * 9)) out(p.x - 1.5, .36, p.z + .35, [-1.4, .2, .4], .20, .5, 1.3);
      if (e > .55 && e < 3.6 && Math.floor(e * 11) !== Math.floor((e - dt) * 11)) for (const m of ['truck', 'bus', 'bullet', 'pothole'] as Driver[]) { const o = R(m), L = T.len[o / ROW] / 2; if (r[o] < 150) out(r[o] - L, .4, r[o + 2] + (m === 'bus' ? -.8 : .7), [-1.2, .15, 0], m === 'truck' || m === 'bus' ? .38 : .18, .5, 1.5); } }
  }

  // --- lamps
  private light(dt: number) {
    const { city, jam } = this, t = this.t, B = city.lamps.u.uBeats.value, pop = (at: number, k = 1.5) => t < at ? 0 : 1 + k * fade(t - at, 5), step = (s: number) => DROP + when(s), song = this.mode === 'song'; G.uBeat.value = Math.max(0, t) * 2; const board = city.signal;
    if (this.mode === 'idle' || t < CUT) {
      G.uDusk.value = t < 0 ? 1 : 1 - .30 * smooth(S(6), S(28), t) - .66 * smooth(S(27), CUT - .4, t); G.uLamp.value = 1; G.uTown.value = 1; jam.guitar = 0; jam.power = [1, 1]; jam.beat = 0; jam.panic = song ? (this.calm ? .12 : 1) * smooth(.1, .3, t) * (1 - smooth(S(1) - .06, S(1), t)) : 0; jam.sync = song && t > S(2) ? 1 : 0; const near = this.count8() / 8; jam.hop = t < S(ACT.join) ? 0 : .30 * near + .75 * smooth(S(23), S(27), t); jam.spread = t < S(23) ? 16 + 34 * near : 60 + 420 * smooth(S(23), S(28), t); city.strings.u.uBase.value = .16; city.strings.u.uBody.value = 0; B[1] = B[2] = B[6] = 1; B[7] = 0; B[3] = 1; city.flows.u.uShow.value = 1;
      board.red.uOn.value = 1; board.board.uOn.value = 1; this.count(120 - Math.max(0, t));
    } else if (t < DROP) { // it does not go quietly
      const a = t - CUT, k = this.calm ? 0 : a < .05 ? 0 : a < .10 ? .5 : a < .15 ? .08 : a < .19 ? .28 : 0; G.uLamp.value = k; G.uTown.value = k; jam.power = [k, 0]; jam.guitar = k ? 0 : 1; jam.beat = jam.hop = jam.sync = 0; B[1] = B[2] = B[3] = B[6] = B[7] = 0; city.flows.u.uShow.value = 0; city.strings.u.uBase.value = 0; city.strings.quiet(); G.uDusk.value = .04 * (1 - smooth(0, .5, a)); board.red.uOn.value = k; board.board.uOn.value = k; this.page.count(0, false);
    } else {
      // three, three, two: the body, the pickguard, the frets, the strings, the name, the town
      const on = 1, back = smooth(DIVE + 1, DOWN - .6, t); jam.guitar = 1 - back; jam.power = [mix(Math.min(2.4, pop(step(0), 1.8)), 1, back), mix(Math.min(2.4, pop(step(3), 1.4)), 1, back)]; jam.beat = smooth(step(16), step(24), t) * (this.calm ? .35 : 1); jam.hop = this.away >= 0 ? 0 : .8 * (1 - back) + .35 * back; jam.spread = 1e4; jam.sync = this.away >= 0 ? 0 : 1; jam.panic = 0; G.uDusk.value = 0; G.uLamp.value = Math.min(1.7, pop(step(6), .7)) * (t < step(6) ? 0 : on);
      const kick = LINE.kick.sum(t, (a, h) => h.v * fade(a, 6), .8), hat = LINE.hat.sum(t, (a, h) => h.v * fade(a, 9), .5), hook = HOOKS.sum(t, (a, h) => h.v * fade(a, 5), .8), wild = smooth(S(36), S(37), t); B[3] = t < step(6) ? 0 : (.85 + (this.calm ? .15 : .55) * hat) * Math.min(1.6, pop(step(6), .8)); city.strings.u.uBody.value = Math.max(1 - .9 * back, smooth(6, 9, this.away)); city.strings.u.uBase.value = t < step(8) ? 0 : (.62 - .28 * smooth(16, 21, this.away)) * Math.min(2.2, pop(step(8), 2)); B[1] = t < step(11) ? 0 : (.72 + .55 * hook * wild + .3 * (1 - wild)) * Math.min(2, pop(step(11), 1.2)); B[2] = t < step(14) ? 0 : .30 + 1.1 * kick; B[6] = t < step(12) ? 0 : 1; B[7] = smooth(step(14), step(20), t); G.uTown.value = t < step(14) ? 0 : Math.min(1.5, pop(step(14), .8)); city.flows.u.uShow.value = t < step(14) ? 0 : 1;
      city.strings.u.uSwing.value = 1.15 * smooth(20, 60, city.camera.position.y); if (t < step(14) + 2.6 && t > step(14)) city.houses.u.uPulse.value.set(150, 0, (t - step(14)) * 330, 1.6); else city.houses.u.uPulse.value.z = (this.now - this.ring) * 190;
      if (t > step(8) && !this.rung) { this.rung = true; for (let i = 0; i < 6; i++) city.strings.pluck(i, 30, 1.2, this.now + i * .03); }
      board.red.uOn.value = 1; board.board.uOn.value = 1; if (this.away < 0) this.count(GREEN - t); this.write(t);
    }
    const party = smooth(S(36), S(38), t) * (1 - smooth(DIVE, DOWN, t)); city.houses.u.uParty.value = party; city.trees.u.uShine.value = t < 0 ? .25 : t >= CUT && t < DROP ? 0 : .25 + .75 * smooth(S(28), S(31), t);
    const V8 = city.houses.u.uBands.value, own = this.play.bands, lines: [Line, number][] = [[LINE.kick, 5], [LINE.chug, 6], [LINE.dhol, 6], [LINE.snare, 6], [LINE.chug, 9], [LINE.stick, 10], [HOOKS, 5], [LINE.hat, 10]]; for (let i = 0; i < 8; i++) { const [L, q] = lines[i], v = party > 0 ? L.sum(t, (a, h) => h.v * fade(a, q), .9) : 0; this.bands[i] = chase(this.bands[i], clamp(.14 + .72 * v + own[i] * .8, 0, .98), v > this.bands[i] ? 40 : 11, dt); V8[i] = this.bands[i]; }
    if (this.away >= 0) { board.red.uOn.value = 0; board.board.uOn.value = 0; board.green.uOn.value = 1; city.traffic.u.uBye.value = 1; }
  }
  private rung = false; private saidN = -1;
  private count(left: number) { const n = Math.max(0, Math.ceil(left - .02)); if (n === this.saidN) return; this.saidN = n; this.city.signal.say(String(n).padStart(n < 100 ? 2 : 3, '0')); this.page.count(n, this.stage >= 3 && this.t < DOWN); }
  /** The last seconds, written across the body in brake lights. */
  private write(t: number) {
    const k = smooth(LAST, LAST + .35, t) * (1 - smooth(DIVE + .1, DIVE + .8, t)); this.jam.ink = k; if (k <= 0) return; const n = Math.ceil(GREEN - t - .02), id = `${n}/${this.aspect < .95}`; if (id === this.shapeSaid) return; this.shapeSaid = id;
    const on = SEGMENTS[n % 10], tall = this.aspect < .95, W = tall ? 26 : 25, H = tall ? 33 : 50, T = tall ? 11.5 : 14; // the same seven strokes as on the board over the road
    this.jam.draw((x, z) => { const u = tall ? z : x + 47, v = tall ? -(x + 48) : z, a = Math.abs(u), b = Math.abs(v); if (a > W || b > H) return .02; const side = a > W - T ? (u < 0 ? (v < 0 ? 1 : 4) : v < 0 ? 2 : 5) : -1, bar = b > H - T ? (v < 0 ? 0 : 6) : b < T / 2 ? 3 : -1; return (side >= 0 && on[side] === '1') || (bar >= 0 && on[bar] === '1') ? 1 : .02; });
  }

  // --- where the camera is. Two sets of views: one for wide windows, one for tall ones, where the guitar stands upright
  frame(aspect: number) {
    this.aspect = aspect; const tall = aspect < .95, A = aspect, top = (k = 1, tilt = 89.9, turn = 0) => tall ? over(188, 8, tilt, turn, 128 * k, 296 * k, 46, A) : over(186, 12, tilt, -90 + turn, 306 * k, 137 * k, 46, A), up = (b: number) => S(b);
    const rise: [number, Pose][] = [[up(24), view([94.4, 9.4, 1.2], [111, .9, 1.0], 47, .0055)], [up(26), view([95, 16, 9], [113, 0, 1], 46, .005)], [up(28), view([97, 27, 17], [116, 0, 0], 44, .004)], [up(29.6), view([107, 47, 22], [125, 0, 0], 42, .002)], [CUT, view([143, 86, 12], [150, 0, 0], 42, 0)], [CUT + .7, view([147, 96, 10], [153, 0, 0], 42, 0)]];
    if (tall) for (const [, p] of rise) { p.turn *= .35; p.d *= 1.12; }
    const sky: [number, Pose][] = tall
      ? [[DROP, top(.90)], [DROP + 1.6, top(1.0)], [up(36) - .6, top(1.03)], [up(38), over(150, 0, 56, -14, 74, 190, 46, A)], [up(40) + .5, over(96, 0, 40, 0, 34, 110, 48, A)], [up(44), over(130, 0, 44, 6, 36, 110, 48, A)], [up(48) - .6, over(110, 0, 48, 0, 40, 130, 48, A)], [up(50), top(.96, 78, 10)], [up(54) - 1, top(1.0)], [DIVE, top(1.0)]]
      : [[DROP, top(.86)], [DROP + 1.6, top(1.0)], [up(36) - .6, top(1.03)], [up(37.4), over(150, -4, 40, -62, 178, 76, 44, A, .004)], [up(40) - .4, over(150, -4, 34, -112, 168, 76, 44, A, .004)], [up(41), over(150, 0, 60, -90, 104, 48, 42, A)], [up(43.6), over(158, 0, 56, -90, 98, 46, 42, A)], [up(44.8), over(156, 0, 25, 0, 62, 34, 46, A, .003)], [up(47.2), over(178, 0, 23, 0, 58, 32, 46, A, .003)], [up(48) + 1.2, over(120, 0, 38, -52, 190, 84, 46, A)], [up(51), over(170, 0, 58, -90, 250, 112, 46, A)], [up(53.6), top(1.0)], [DIVE, top(.98)]];
    sky.push([DOWN, street(A)]); this.leave.frame(aspect); const a = path(rise), b = path(sky); this.way = (t) => t < CUT + .66 ? a(t) : b(t);
  }
  /** The same places one after the other, each of them standing still, with a blink in between. For those who asked for less motion. */
  private still(t: number) {
    this.stills ??= [[0, S(24)], [53.5, S(28)], [59, 62], [DROP, DROP + 1.6], [72.6, 76], [80, 84], [88, 91], [96, 97.2], [101.5, 102], [106.5, 107.2], [DOWN - 1.2, DOWN], ...this.leave.stills().map(([a, b]) => [GREEN + a, GREEN + b] as [number, number])];
    let a = this.stills[0]; for (const s of this.stills) if (s[0] <= t) a = s; if (a !== this.held) { if (this.held) { this.blink = this.now; this.city.pipe.cut(); } this.held = a; } return a[1];
  }
  private stills?: [number, number][]; private held?: [number, number]; private blink = -9;
  private look(dt: number): Pose {
    const t = this.t, here = street(this.aspect), u = this.calm && (this.stage > 2 || this.away >= 0) ? this.still(t) : t; let p: Pose; this.rig.shake = this.jam.panic * .5 + .35 * this.flash;
    if (this.away >= 0) p = this.leave.pose(u - GREEN); else if (this.stage === 0) p = here; else if (this.stage === 1) p = view([108.5 + .5 * smooth(S(1), S(2) + 1, t), 1.72, .34], [114.6, 1.98, .2], 25, .011);
    else if (this.stage === 2) { // step back as more of them come in, and lean towards whoever has just started
      const n = this.count8() / 8; this.near = chase(this.near, n, .55, dt); const k = this.near, back = blend(view([93.2, 3.6, .4], [112, 2.0, .7], 44, .0055), view([94.2, 8.8, 1.1], [111, 1.0, 1.0], 47, .0055), k), e = (this.now - this.point) / 2.6; p = back; if (e < 1 && !this.calm) { const w = Math.sin(Math.PI * clamp(e)) ** 1.5 * .8; const [x, z] = [this.look_.x, this.look_.z], c = { ...back, x: x + .5, y: 1.2, z, d: Math.hypot(x - 90, 5) * .82, tilt: back.tilt + 2, turn: back.turn * .3 + Math.atan2(z - .8, x - 90) / (Math.PI / 180) * .7, fov: 33 }; c.focus = c.d; p = blend(back, c, w); } }
    else if (this.stage < 7) p = this.way(u); else p = here;
    return this.onLook?.(p, t) ?? p;
  }
  onLook?: (p: Pose, t: number) => Pose | undefined;
  /** the lens */
  private glass(dt: number) {
    const L = this.lens, p = this.rig.last, y = this.city.camera.position.y, high = smooth(18, 110, y), t = this.t; L.focus = p.focus; L.blur = p.blur; L.soft = 1 - smooth(40, 120, y); L.bloom = mix(.5, .85, high); L.streak = mix(.06, .10, high); L.exposure = mix(1, 1.18, high); L.vignette = mix(.45, .30, high); L.grain = .03; L.split = mix(.3, .15, high); L.shutter = this.calm ? 0 : mix(.4, .25, high); L.rich = mix(1.08, 1.12, high); L.trail = this.away > 0 ? smooth(5.2, 7.4, this.away) * (1 - smooth(14.6, 15.8, this.away)) : 0; L.linger = 1.5; this.flash = chase(this.flash, 0, 5, dt);
    L.black = Math.max(t > CUT && t < DROP ? smooth(CUT + .42, CUT + .62, t) : 0, 1 - smooth(0, .4, this.now - this.blink)); if (t >= DROP && t < DROP + .3 && !this.dropped) { this.dropped = true; this.city.pipe.cut(); }
  }
  private dropped = false;

  /** Back to the red light. */
  reset() { this.mode = 'idle'; this.t = -1; this.heardTo = this.seenTo = 0; this.nextIn = S(ACT.join); this.leapt = this.rung = this.dropped = false; this.held = undefined; this.longer = 0; this.near = 0; this.stage = 0; this.saidN = -1; this.shapeSaid = ''; this.told.clear(); this.waiting.length = 0; this.point = -9; this.leave.restore(); this.city.traffic.u.uBye.value = 0; this.jam.reset(); this.play.reset(); for (const l of ['putt', 'night', 'idle'] as const) this.sound.open(l, 0, 0, .3); this.sound.stop(); this.sound.hush(); this.city.strings.quiet(); this.city.sky.reset(); this.city.sparks.reset(); this.city.birds.back(); this.aired = -1; this.bored = 4; this.city.signal.green.uOn.value = 0; for (const m of ORDER) this.page.crew(m, 'wait'); this.page.mode('idle'); this.page.act('idle'); this.rig.ease(this.now, 1.2); }
}
export { SPAN, ROOTS, STEP };
export type { Driver };
