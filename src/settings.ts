import type { FinishId } from './stage/materials';

/** Which GRX40 this is: MLB metallic light blue, CA candy apple, MGN metallic light green, BKN black night. */
export const FINISH: FinishId = 'MLB';

export type Visitor = 'recruiters' | 'clients' | 'founders' | 'curious' | 'secret';

/** The order the projects come in, for each position of the five-way switch. */
export const ORDER: Record<Visitor, string[]> = {
  recruiters: ['pallet-maker', 'orderflow', 'deepfake', 'sentinel', 'flight-ai'],
  clients: ['pallet-maker', 'orderflow', 'sentinel', 'flight-ai', 'deepfake'],
  founders: ['orderflow', 'pallet-maker', 'sentinel', 'deepfake', 'flight-ai'],
  curious: ['pallet-maker', 'orderflow', 'deepfake', 'sentinel', 'flight-ai'],
  secret: ['pallet-maker', 'orderflow', 'deepfake', 'sentinel', 'flight-ai'],
};
