// What there is to hear, in the order it is needed, and how loud each of it is. No arithmetic here, so the page can read it without loading the synth.

/** how loud each loop is in the two arrangements */
export const MIX = {
  street: { tick: .16, bullet: .62, bus: .34, truck: .40, cow: .20, auto: .34, pothole: .34, taxi: .22, scooter: .24, whistle: .06 },
  town: { drums: .52, dhol: .30, bass: .42, guitars: .30, brass: .20, lead: .24, above: .15, scooter: .15, tick: .06, cow: .09 },
};
export const HORNS = ['truck', 'bus', 'auto', 'taxi', 'hatch', 'suv', 'scooter', 'bike'] as const;
/** the notes that are worked out for the visitor to play; the ones between are played a touch faster */
export const NOTES = Array.from({ length: 25 }, (_, i) => 40 + i * 2);
/** loops that keep time with the song, and loops that are only air */
export const LOOPS = ['tick', 'bullet', 'bus', 'truck', 'cow', 'auto', 'pothole', 'taxi', 'scooter', 'whistle', 'drums', 'dhol', 'bass', 'guitars', 'brass', 'lead', 'above'] as const, AIR = ['idle', 'night', 'putt'] as const;
export type Loop = (typeof LOOPS)[number] | (typeof AIR)[number];
const horns = HORNS.map((h) => `toot-${h}` as const);
export const SOUNDS = [...horns, 'chaos', 'tweet', 'hall', 'idle', 'tap', ...LOOPS.slice(0, 10), 'climb', 'moo', 'thunk', 'boom', ...LOOPS.slice(10), ...NOTES.map((m) => `note-${m}` as const), 'chord', 'drive', 'night', 'crank', 'putt', 'printer'] as const;
export type Name = (typeof SOUNDS)[number];
