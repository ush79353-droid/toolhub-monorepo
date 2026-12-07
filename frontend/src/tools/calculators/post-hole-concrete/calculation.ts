/**
 * Post-hole concrete (Omni).
 * Concrete = Hole − Buried post; hole cross-section = 3× post cross-section.
 * Cuboid: post = W×T×D; hole = (3W)×(3T)×D
 * Cylinder: post = πd²D/4; hole = π(3d)²D/4
 * Source: https://www.omnicalculator.com/construction/post-hole-concrete
 */

import type { PostHoleConcreteResult, PostShape } from './types';

export const SOURCE_NOTE =
  'Omni post-hole concrete: hole = 3× post section; concrete = hole − post.';

export const DISCLAIMER =
  'Educational estimate using Omni’s 3× hole recommendation. Verify local code.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculatePostHoleConcrete(input: {
  shape: PostShape;
  widthM?: number;
  thicknessM?: number;
  diameterM?: number;
  depthM: number;
  postCount: number;
}): PostHoleConcreteResult {
  const { shape, depthM, postCount } = input;
  if (!(depthM > 0)) throw new Error('Post depth must be positive.');
  if (!(postCount > 0) || !Number.isInteger(postCount)) {
    throw new Error('Post count must be a positive whole number.');
  }

  let postVolumeM3: number;
  let holeVolumeM3: number;

  if (shape === 'cuboid') {
    const w = input.widthM;
    const t = input.thicknessM;
    if (w == null || t == null || !(w > 0) || !(t > 0)) {
      throw new Error('Post width and thickness must be positive.');
    }
    postVolumeM3 = w * t * depthM;
    holeVolumeM3 = 3 * w * 3 * t * depthM;
  } else {
    const d = input.diameterM;
    if (d == null || !(d > 0)) {
      throw new Error('Post diameter must be positive.');
    }
    postVolumeM3 = (Math.PI * d * d * depthM) / 4;
    const holeD = 3 * d;
    holeVolumeM3 = (Math.PI * holeD * holeD * depthM) / 4;
  }

  const concretePerPostM3 = holeVolumeM3 - postVolumeM3;
  if (!(concretePerPostM3 >= 0)) {
    throw new Error('Concrete volume must be non-negative.');
  }
  const concreteTotalM3 = concretePerPostM3 * postCount;

  return {
    shape,
    postVolumeM3: round(postVolumeM3, 8),
    holeVolumeM3: round(holeVolumeM3, 8),
    concretePerPostM3: round(concretePerPostM3, 8),
    postCount,
    concreteTotalM3: round(concreteTotalM3, 8),
    interpretation: `${round(concretePerPostM3, 6)} m³/post × ${postCount} = ${round(concreteTotalM3, 6)} m³.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
