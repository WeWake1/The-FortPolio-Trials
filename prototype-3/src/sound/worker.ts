// Works out the sounds away from the page, one after another, so that nothing stutters while it does.
import { BANK } from './bank.ts';
import type { Name } from './mix.ts';

self.onmessage = (e: MessageEvent<{ name: Name; rate: number }>) => { const { name, rate } = e.data, ch = BANK[name](rate), own = ch.map((c, i) => (ch.indexOf(c) < i ? c.slice() : c)); (self as unknown as Worker).postMessage({ name, rate, ch: own }, own.map((c) => c.buffer)); };
