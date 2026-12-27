import type { ShapeId } from './stage/guitar';

type V3 = [number, number, number];

/** Where the camera stands for each section. How far it zooms is worked out from the free space on the page. */
export interface SceneDef {
  shape: ShapeId;
  eye: V3; at: V3;
  /** distance from the middle of the stage to the back wall */
  wall: number;
  key: V3; cone: number; aim: V3;
  /** `centre`: the shape hangs between the two halves of its name. `beside`: it stands next to the text. */
  layout: 'centre' | 'beside';
  /** parts that may cross the lettering but have to stay on the page */
  reach?: string[];
  /** gap left between the two halves, in letter heights */
  gap?: number; gapTall?: number;
  /** how far the camera follows the pointer, in radians */
  follow: number;
}

export const SCENES: Record<string, SceneDef> = {
  'top': { shape: 'guitar', eye: [0, 7.1, 17], at: [0, 6.9, 0], wall: 2.2, key: [-7, 14, 10], cone: .5, aim: [0, 6.8, 0], layout: 'centre', gap: 1.1, follow: .035 },
  'pallet-maker': { shape: 'pallet', eye: [3, 5.5, 10], at: [.2, .2, -.6], wall: 10, key: [-7, 12, 10], cone: .4, aim: [0, .4, 0], layout: 'beside', follow: .05 },
  'orderflow': { shape: 'conveyor', eye: [-3.6, 4.6, 8.4], at: [.1, .9, -.4], wall: 9, key: [-7, 12, 10], cone: .4, aim: [0, 1.1, 0], layout: 'beside', follow: .05 },
  'deepfake': { shape: 'face', eye: [0, 10, 12], at: [0, 9.34, 0], wall: 23, key: [0, 10.6, 12.6], cone: .5, aim: [0, 9.04, -5.4], layout: 'centre', gap: 3.4, gapTall: 5.2, follow: .012 },
  'sentinel': { shape: 'vault', eye: [3, 3.2, 12.5], at: [.6, 2.7, 0], wall: 9, key: [-7, 12, 10], cone: .4, aim: [0, 2.47, 0], layout: 'beside', reach: ['neck'], follow: .05 },
  'flight-ai': { shape: 'plane', eye: [5.8, 6.8, 9.2], at: [.2, 2.1, 0], wall: 8.6, key: [-7, 12, 10], cone: .44, aim: [0, 2.2, 0], layout: 'beside', follow: .06 },
  'contact': { shape: 'guitar', eye: [0, 7.1, 17], at: [0, 6.9, 0], wall: 2.2, key: [7, 14, 10], cone: .5, aim: [0, 6.8, 0], layout: 'centre', gap: 1.1, follow: .035 },
};
