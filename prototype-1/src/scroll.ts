export interface Stop {
  el: HTMLElement; panel: HTMLElement; from: number; to: number; stick: number;
  /** how much text does not fit in its window, and where on the track it starts to roll */
  over: number; roll: HTMLElement; start: number;
}
export interface Place { i: number; t: number; h: number }

/**
 * Reads the page as a track. Each section has a stretch where its panel stands
 * still, and the scrolling between two sections is the flight between two shapes.
 */
export class Track {
  stops: Stop[] = [];
  constructor(readonly root: HTMLElement) {}

  measure(vh: number) {
    const y = window.scrollY, all = [...this.root.querySelectorAll<HTMLElement>('.act')], parts = all.map((el) => {
      const panel = el.querySelector<HTMLElement>('.panel')!, text = el.querySelector<HTMLElement>('.text')!, roll = el.querySelector<HTMLElement>('.roll')!;
      const pad = parseFloat(getComputedStyle(text).paddingBottom), over = Math.max(0, roll.offsetHeight + pad - text.clientHeight); el.classList.toggle('long', over > 0);
      // long text needs a longer stop, so that it rolls exactly as fast as the finger
      el.style.setProperty('--hold', !over || el.id === 'deepfake' ? '' : `${over + (el.id === 'contact' ? 0 : vh * .5)}px`);
      return { el, panel, roll, over };
    });
    this.stops = parts.map((p) => {
      const ph = p.panel.offsetHeight, stick = Math.min(0, vh - ph); p.panel.style.top = `${stick}px`;
      const from = p.el.getBoundingClientRect().top + y, to = from + p.el.offsetHeight - ph - stick;
      return { ...p, stick, from, to, start: p.el.id === 'deepfake' ? from + (to - from) * .68 : p.el.id === 'contact' ? from : from + vh * .1 };
    });
    const last = this.stops.at(-1)!, end = document.documentElement.scrollHeight - vh;
    last.from = Math.min(last.from, end - 1); last.to = Math.max(end, last.from + 1);
  }

  /** Move the text of one section inside its window. */
  roll(i: number, y: number) {
    const s = this.stops[i]; if (!s) return;
    const at = Math.min(s.over, Math.max(0, y - s.start)), text = s.roll.parentElement!;
    s.roll.style.transform = at ? `translateY(${-at}px)` : '';
    text.style.setProperty('--above', String(Math.min(1, at / 24))); text.style.setProperty('--below', String(Math.min(1, (s.over - at) / 24)));
  }

  at(y: number): Place {
    const s = this.stops;
    for (let i = s.length - 1; i >= 0; i--) {
      if (y < s[i].from) continue;
      if (y <= s[i].to || i === s.length - 1) return { i, t: 0, h: Math.min(1, (y - s[i].from) / Math.max(1, s[i].to - s[i].from)) };
      return { i, t: (y - s[i].to) / (s[i + 1].from - s[i].to), h: 1 };
    }
    return { i: 0, t: 0, h: 0 };
  }

  get long() { return this.stops.some((s) => s.over > 0); }

  find(id: string) { return this.stops.findIndex((s) => s.el.id === id); }
}
