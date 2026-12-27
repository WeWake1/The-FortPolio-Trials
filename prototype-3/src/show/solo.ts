import { OPEN, ROOTS } from '../song';

/** One note: where it is on the neck and what it sounds like. */
export interface Fret { midi: number; string: number; fret: number }
const FRETS = 22, LOW = 52, HIGH = 86;
const inKey = (set: number[]) => { const o: number[] = []; for (let m = LOW; m <= HIGH; m++) if (set.includes((m - 40 + 120) % 12)) o.push(m); return o; };
/** E minor: five notes that cannot go wrong, and seven for running through quickly */
const FIVE = inKey([0, 3, 5, 7, 10]), SEVEN = inKey([0, 2, 3, 5, 7, 8, 10]);
/** Licks, as steps along the scale. Each ends somewhere new, so they chain. */
const LICKS = [
  { up: 1, scale: SEVEN, steps: [0, 1, 2, 3, 1, 2, 3, 4, 2, 3, 4, 5] }, { up: 1, scale: FIVE, steps: [0, 1, 2, 1, 2, 3, 2, 3, 4] }, { up: 1, scale: FIVE, steps: [0, 2, 1, 3, 2, 4, 3, 5] },
  { up: -1, scale: FIVE, steps: [0, -1, -2, -1, -2, -3, -2, -3, -4] }, { up: -1, scale: SEVEN, steps: [0, -1, -2, -3, -1, -2, -3, -4, -2, -3, -4, -5] }, { up: -1, scale: SEVEN, steps: [0, 1, 0, -1, -2, -1, -2, -3] },
  { up: 0, scale: FIVE, steps: [0, 2, 1, 0, 2, 1, 0, 2, 1, 0, -1, 0] }, { up: 0, scale: FIVE, steps: [0, 3, 0, 2, 0, 1, 0, -1] }, { up: 0, scale: SEVEN, steps: [0, 1, 0, 1, 2, 1, 0, -1, 0] },
];
const near = (list: number[], m: number) => list.reduce((b, x, i) => Math.abs(x - m) < Math.abs(list[b] - m) ? i : b, 0);
/** the closest note that suits the song */
export const kind = (m: number) => { const s = [0, 3, 5, 7, 10]; for (const d of [0, 1, -1, 2, -2]) if (s.includes((m + d - 40 + 120) % 12)) return m + d; return m; };

/** Turns any mashing into a solo. The visitor chooses when to play and roughly how high; the notes come from licks that fit the chord. The idea is from prototype 2. */
export class Solo {
  private lick = LICKS[0]; private step = 99; private base = 0; private last = 64; private hand = 12; private turn = 0;
  constructor(private rand: () => number = Math.random) {}
  /** @param want the pitch the key asks for @param bar which chord is under it @param fresh true after a breath, when a new idea should start @param strong on the beat */
  next(want: number, bar: number, fresh: boolean, strong: boolean): Fret {
    if (fresh || this.step >= this.lick.steps.length) {
      const from = fresh ? want : this.last, gap = want - from, dir = Math.abs(gap) < 4 ? 0 : Math.sign(gap), pool = LICKS.filter((l) => l.up === dir), pick = pool[(this.turn++ + Math.floor(this.rand() * 2)) % pool.length]; this.lick = pick; this.step = 0; this.base = near(pick.scale, fresh ? this.chordTone(want, bar) : from + (dir || (this.rand() < .5 ? 1 : -1)));
    }
    const s = this.lick.scale, i = Math.max(0, Math.min(s.length - 1, this.base + this.lick.steps[this.step++])); let m = s[i];
    if (strong && (fresh || this.step === this.lick.steps.length)) m = this.chordTone(m, bar); if (m === this.last && !fresh) m = s[Math.max(0, Math.min(s.length - 1, i + (this.lick.up || 1)))]; this.last = m; return this.place(m);
  }
  /** the nearest note of the chord the band is on */
  private chordTone(m: number, bar: number) { const r = ROOTS[bar % ROOTS.length], third = r === 40 ? 3 : 4, ok = SEVEN.filter((x) => [0, 7, third].includes((x - r + 120) % 12)); return ok[near(ok, m)]; }
  /** Play it wherever the hand already is. */
  place(m: number): Fret { let best = { midi: m, string: 5, fret: Math.max(0, m - 64) }, cost = 1e9; OPEN.forEach((o, s) => { const f = m - o; if (f < 1 || f > FRETS) return; const c = Math.abs(f - this.hand) + (f < 5 ? 2 : 0) + (s < 2 ? 1.5 : 0); if (c < cost) { cost = c; best = { midi: m, string: s, fret: f }; } }); this.hand += (best.fret - this.hand) * .35; return best; }
}

const ROWS = ['ZXCVBNM', 'ASDFGHJKL', 'QWERTYUIOP', '1234567890'];
/** Keys further right and further up the keyboard ask for higher notes. */
export function wanted(code: string) { const c = code.replace(/^(Key|Digit)/, ''); for (let r = 0; r < 4; r++) { const i = ROWS[r].indexOf(c); if (c.length === 1 && i >= 0) return 55 + r * 6 + i * 1.3; } return 64 + (code.length * 7 + code.charCodeAt(code.length - 1)) % 14; }
