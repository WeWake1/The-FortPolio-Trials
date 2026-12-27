import type { Visitor } from '../settings';
import type { Controls } from '../world';
import { PLATE } from './plate';

export const POSITIONS: { id: Visitor; label: string; note?: string }[] = [
  { id: 'recruiters', label: 'Recruiters', note: 'opens Quick view' }, { id: 'clients', label: 'Clients' }, { id: 'founders', label: 'Founders' },
  { id: 'curious', label: 'Just curious' }, { id: 'secret', label: '?', note: 'unmarked position' },
];

const TURN = 30, REST = -150, ticks = Array.from({ length: 11 }, (_, i) => `<path d="M0 -26.5V-30.5" transform="rotate(${REST + i * TURN})"/>`).join('');
const knob = (id: string, label: string, low: string, high: string, value: number) => `
  <label class="knob" data-knob="${id}">
    <svg viewBox="-34 -34 68 68" aria-hidden="true">
      <g class="ticks">${ticks}</g>
      <g class="turn"><circle r="22" class="skirt"/><g class="ribs">${Array.from({ length: 30 }, (_, i) => `<path d="M0 -17.5V-21.4" transform="rotate(${i * 12})"/>`).join('')}</g><circle r="15.4" class="cap"/><path class="mark" d="M0 -8.4V-14.4"/></g>
    </svg>
    <span class="name">${label} <output>${value}</output></span>
    <input type="range" min="0" max="10" step="0.5" value="${value}" name="${id}" aria-label="${label}, 0 is ${low} and 10 is ${high}">
  </label>`;

/**
 * The guitar's own control plate, enlarged. Real form controls sit underneath
 * the drawing, so it works from the keyboard and with a screen reader.
 */
export class Dock {
  readonly state: Controls = { volume: 0, tone: 2, position: 4, bend: 0, lean: 1 };
  private speed = 0; private held = false; readonly root: HTMLFormElement;
  private knobs: Record<'volume' | 'tone', { box: HTMLElement; input: HTMLInputElement; out: HTMLOutputElement; turn: SVGElement }>;
  private hintTimer = 0; private hint: HTMLElement;

  constructor(root: HTMLFormElement, private on: { volume(v: number): void; tone(v: number): void; visitor(v: Visitor, byKey: boolean): void }) {
    this.root = root;
    root.innerHTML = `
      <svg class="plate" viewBox="0 0 ${PLATE.width} ${PLATE.height}" width="${PLATE.width}" height="${PLATE.height}" aria-hidden="true">
        <path class="ply a" d="${PLATE.path}"/><path class="ply b" d="${PLATE.path}"/><path class="ply c" d="${PLATE.path}"/>
        ${PLATE.screws.map(([x, y], i) => `<g class="screw" transform="translate(${x} ${y}) rotate(${i * 37})"><circle r="4.6"/><path d="M-2.7 0H2.7M0 -2.7V2.7"/></g>`).join('')}
      </svg>
      <fieldset class="who"><legend>What brings you here?</legend>
        ${POSITIONS.map((p, i) => `<label><input type="radio" name="visitor" value="${p.id}"${i === 3 ? ' checked' : ''}${p.label === '?' ? ' aria-label="Unmarked position"' : ''}><span>${p.label}${p.note && p.id === 'recruiters' ? ` <small>${p.note}</small>` : ''}</span></label>`).join('')}
      </fieldset>
      <button type="button" class="switch" aria-expanded="false" aria-label="Choose what brings you here"><i></i><b></b></button>
      ${knob('volume', 'Volume', 'silent', 'loud', 0)}${knob('tone', 'Tone', 'a dark stage', 'a bright studio', 2)}
      <label class="arm"><svg viewBox="-34 -46 90 312" aria-hidden="true"><defs><linearGradient id="chrome" x1="0" x2="1"><stop offset="0" stop-color="#6f757b"/><stop offset=".3" stop-color="#f7fafc"/><stop offset=".55" stop-color="#9aa2a9"/><stop offset=".8" stop-color="#e7ecef"/><stop offset="1" stop-color="#565c62"/></linearGradient></defs>
        <g class="bar"><path class="grip" d="M-7 246L-8 196C-8 160 32 120 32 84L26 -30"/><path class="rod dark" d="M-7 246L-8 196C-8 160 32 120 32 84L26 -30"/><path class="rod" d="M-7 246L-8 196C-8 160 32 120 32 84L26 -30"/><path class="rod light" d="M-8.4 240L-9.4 196C-9.4 160 30.6 120 30.6 84L24.8 -26"/></g></svg>
        <span class="name">Pull</span><input type="range" min="0" max="100" value="0" aria-label="Tremolo arm. It bends the page and the sound"></label>
      <p class="hint" role="status"></p>`;
    const get = (id: string) => { const box = root.querySelector<HTMLElement>(`[data-knob=${id}]`)!; return { box, input: box.querySelector('input')!, out: box.querySelector('output')!, turn: box.querySelector<SVGElement>('.turn')! }; };
    this.knobs = { volume: get('volume'), tone: get('tone') };
    this.hint = root.querySelector('.hint')!;
    root.addEventListener('submit', (e) => e.preventDefault());
    this.wireKnob('volume'); this.wireKnob('tone'); this.wireArm(); this.wireSwitch();
    this.paint('volume'); this.paint('tone'); this.slide();
  }

  // ---------------------------------------------------------------- knobs
  private wireKnob(id: 'volume' | 'tone') {
    const { box, input } = this.knobs[id]; let from = 0, x = 0, y = 0, moved = false;
    input.addEventListener('input', () => this.set(id, Number(input.value)));
    box.addEventListener('click', (e) => e.preventDefault());
    box.addEventListener('pointerdown', (e) => { if (e.button) return; e.preventDefault(); box.setPointerCapture(e.pointerId); input.focus({ preventScroll: true }); from = this.state[id]; x = e.clientX; y = e.clientY; moved = false; box.classList.add('held'); });
    box.addEventListener('pointermove', (e) => {
      if (!box.hasPointerCapture(e.pointerId)) return;
      const d = (e.clientX - x) - (e.clientY - y); if (Math.abs(d) > 3) moved = true;
      if (moved) this.set(id, from + d / 14);
    });
    const drop = (e: PointerEvent) => {
      if (!box.classList.contains('held')) return; box.classList.remove('held');
      // a plain click is a useful step: sound on or off, studio or stage
      if (!moved && e.type === 'pointerup') this.glide(id, id === 'volume' ? (this.state.volume ? 0 : 6) : this.state.tone > 5 ? 2 : 9);
    };
    box.addEventListener('pointerup', drop); box.addEventListener('pointercancel', drop);
    box.addEventListener('wheel', (e) => { e.preventDefault(); this.set(id, this.state[id] - Math.sign(e.deltaY) * .5); }, { passive: false });
  }

  private glides: Partial<Record<'volume' | 'tone', number>> = {};
  private glide(id: 'volume' | 'tone', to: number) { if (id === 'volume') this.set(id, to); else this.glides[id] = to; }

  set(id: 'volume' | 'tone', v: number, keep = false) {
    if (!keep) delete this.glides[id];
    v = Math.min(10, Math.max(0, v)); if (Math.abs(v - this.state[id]) < 1e-3) return;
    this.state[id] = v; this.paint(id); this.on[id](v);
    if (id === 'volume' && v > 0) this.say('');
  }

  private paint(id: 'volume' | 'tone') {
    const k = this.knobs[id], v = this.state[id]; k.input.value = String(v); k.out.value = String(Math.round(v));
    k.turn.setAttribute('transform', `rotate(${REST + v * TURN})`); k.box.style.setProperty('--on', String(v));
    k.box.querySelectorAll('.ticks path').forEach((p, i) => p.classList.toggle('on', i <= v + .01 && v > 0));
  }

  // ---------------------------------------------------------------- tremolo arm
  private wireArm() {
    const arm = this.root.querySelector<HTMLElement>('.arm')!, input = arm.querySelector('input')!; let x = 0, y = 0;
    arm.addEventListener('pointerdown', (e) => { if (e.button) return; e.preventDefault(); arm.setPointerCapture(e.pointerId); x = e.clientX; y = e.clientY; this.held = true; arm.classList.add('held'); });
    arm.addEventListener('click', (e) => e.preventDefault());
    arm.addEventListener('pointermove', (e) => { if (!this.held || !arm.hasPointerCapture(e.pointerId)) return; const dx = e.clientX - x, dy = e.clientY - y; this.pull(Math.max(Math.abs(dx), dy) / 95, dx < 0 ? -1 : 1); });
    const up = () => { this.held = false; arm.classList.remove('held'); input.value = '0'; };
    arm.addEventListener('pointerup', up); arm.addEventListener('pointercancel', up);
    input.addEventListener('input', () => { this.held = true; this.pull(Number(input.value) / 100, 1); }); input.addEventListener('keyup', up); input.addEventListener('blur', up);
  }

  pull(v: number, lean: number) { this.state.bend = Math.min(1, Math.max(0, v)); this.state.lean = lean; this.speed = 0; this.held = true; }
  release() { this.held = false; }

  // ---------------------------------------------------------------- five-way switch
  private wireSwitch() {
    const sw = this.root.querySelector<HTMLButtonElement>('.switch')!, who = this.root.querySelector<HTMLElement>('.who')!; let key = false;
    const open = (on: boolean) => { this.root.classList.toggle('open', on); sw.setAttribute('aria-expanded', String(on)); };
    sw.addEventListener('click', () => { open(!this.root.classList.contains('open')); if (this.root.classList.contains('open')) who.querySelector<HTMLInputElement>('input:checked')!.focus({ preventScroll: true }); });
    document.addEventListener('pointerdown', (e) => { if (!this.root.contains(e.target as Node)) open(false); });
    this.root.addEventListener('keydown', (e) => { key = true; if (e.key === 'Escape') { open(false); sw.focus(); } if (e.key === 'Enter' && (e.target as HTMLInputElement).value === 'recruiters') this.on.visitor('recruiters', false); });
    this.root.addEventListener('pointerdown', () => { key = false; }, true);
    who.addEventListener('change', (e) => {
      const id = (e.target as HTMLInputElement).value as Visitor; this.state.position = POSITIONS.findIndex((p) => p.id === id) + 1; this.slide();
      if (!key) open(false);
      if (id === 'recruiters' && key) this.say('Press Enter to open Quick view.');
      this.on.visitor(id, key);
    });
  }

  /** Bring out the list of visitors, as if the switch had been pressed. */
  open() { const sw = this.root.querySelector<HTMLButtonElement>('.switch')!; if (!this.root.classList.contains('open')) sw.click(); }

  choose(id: Visitor) { this.root.querySelector<HTMLInputElement>(`input[value=${id}]`)!.checked = true; this.state.position = POSITIONS.findIndex((p) => p.id === id) + 1; this.slide(); }

  private slide() {
    this.root.style.setProperty('--at', String(this.state.position - 1));
    this.root.querySelector('.switch b')!.textContent = POSITIONS[this.state.position - 1].label;
  }

  /** A short note beside the controls. */
  say(text: string) {
    clearTimeout(this.hintTimer); this.hint.textContent = text; this.hint.classList.toggle('on', !!text);
    if (text) this.hintTimer = window.setTimeout(() => this.say(''), 6000);
  }

  /** Let go of the arm and the springs pull it back past zero a few times. True while anything moves. */
  step(dt: number): boolean {
    const s = this.state; let busy = false;
    for (const id of ['volume', 'tone'] as const) { const to = this.glides[id]; if (to === undefined) continue; busy = true; const v = s[id] + (to - s[id]) * (1 - Math.exp(-dt * 6)); if (Math.abs(v - to) < .03) { this.set(id, to); } else this.set(id, v, true); }
    if (!this.held && (s.bend || this.speed)) {
      for (let left = Math.min(dt, .05); left > 0; left -= .004) { this.speed += (-520 * s.bend - 7.5 * this.speed) * .004; s.bend += this.speed * .004; }
      if (Math.abs(s.bend) < .0015 && Math.abs(this.speed) < .05) s.bend = this.speed = 0;
    }
    this.root.style.setProperty('--pull', (s.bend * s.lean).toFixed(4));
    return busy || this.held || s.bend !== 0;
  }
}
