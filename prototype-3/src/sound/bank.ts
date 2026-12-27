// Every sound by name. The worker and the checking tools share this list.
import { HORNS, NOTES, type Name } from './mix.ts';
import * as S from './synth.ts';

type Make = (rate: number) => S.Mono[];
const one = (f: (rate: number) => S.Mono): Make => (r) => [f(r)], each = <T extends string | number, P extends string>(list: readonly T[], pre: P, f: (r: number, x: T) => S.Mono) => Object.fromEntries(list.map((x) => [`${pre}-${x}`, one((r) => f(r, x))])) as Record<`${P}-${T}`, Make>;
export const BANK = {
  ...each(HORNS, 'toot', S.toot), ...each(NOTES, 'note', S.string), ...(Object.fromEntries(Object.entries(S.street).map(([k, f]) => [k, one(f)])) as Record<keyof typeof S.street, Make>), ...S.town,
  chaos: S.chaos, tweet: one((r) => S.whistle(r, .9)), hall: (r: number) => S.hall(r), idle: S.idle, tap: one((r) => S.kit.stick(r, .9)), climb: S.climb, moo: one(S.moo), thunk: one(S.thunk), boom: one(S.boom), chord: (r: number) => S.chord(r), drive: S.drive, night: S.night, crank: one(S.crank), putt: one(S.putt), printer: one(S.printer),
} as Record<Name, Make>;
