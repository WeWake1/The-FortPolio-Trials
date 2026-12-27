// Works out every sound away from the page, so that nothing stutters while it does.
import * as S from './synth';

const R = 48000, send = (name: string, ch: S.Mono[]) => { const own = ch.map((c, i) => (ch.indexOf(c) < i ? c.slice() : c)); (self as unknown as Worker).postMessage({ name, ch: own }, own.map((c) => c.buffer)); };
send('note', [S.note(R)]); send('hall', S.hall(R));
for (const [name, make] of Object.entries(S.loops)) send(name, [make(R)]);
send('boom', [S.boom(R)]); send('chord', S.chord(R)); send('crowd', S.crowd(R));
for (const [name, make] of Object.entries(S.band)) send(name, make(R));
for (const m of S.LEAD) send(`lead${m}`, [S.lead(R, m)]);
send('done', []);
