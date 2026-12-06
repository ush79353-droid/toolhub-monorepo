/**
 * Fence Picket Calculator (Omni).
 * pickets = ceil(L / (width + spacing))
 * Optional extras reuse fence estimate takeoff.
 *
 * FAQ: 200 ft, 5"+1" → 400 pickets
 * Example: 11 ft, 4"+2.5" → 21 pickets
 */

import { calculateFenceEstimate } from '../fence-estimate/calculation';
import type { FencePicketResult, PostFootingShape } from './types';

export const SOURCE_NOTE =
  'Omni fence picket: ceil(L/(width+spacing)); optional posts/rails/concrete.';

export const DISCLAIMER =
  'Educational picket count. Buy ~10% extra for cuts and repairs.';

export function calculateFencePicket(input: {
  lengthM: number;
  picketWidthM: number;
  picketSpacingM: number;
  extras: null | {
    postSpacingM: number;
    heightM: number;
    railsPerSection: number;
    footingShape: PostFootingShape;
    postWidthM: number;
    postThicknessM: number;
    postDiameterM: number;
  };
}): FencePicketResult {
  if (!(input.lengthM > 0)) throw new Error('Fence length must be positive');
  if (!(input.picketWidthM > 0) || input.picketSpacingM < 0) {
    throw new Error('Picket width must be positive; spacing non-negative');
  }
  const pitch = input.picketWidthM + input.picketSpacingM;
  const pickets = Math.ceil(input.lengthM / pitch);

  if (!input.extras) {
    return {
      pickets,
      posts: null,
      sections: null,
      postLengthM: null,
      rails: null,
      concreteVolumeM3: null,
      interpretation: `${pickets} picket${pickets === 1 ? '' : 's'} for the fence length.`,
      sourceNote: SOURCE_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  const full = calculateFenceEstimate({
    lengthM: input.lengthM,
    postSpacingM: input.extras.postSpacingM,
    heightM: input.extras.heightM,
    railsPerSection: input.extras.railsPerSection,
    picketWidthM: input.picketWidthM,
    picketSpacingM: input.picketSpacingM,
    footingShape: input.extras.footingShape,
    postWidthM: input.extras.postWidthM,
    postThicknessM: input.extras.postThicknessM,
    postDiameterM: input.extras.postDiameterM,
  });

  return {
    pickets: full.pickets,
    posts: full.posts,
    sections: full.sections,
    postLengthM: full.postLengthM,
    rails: full.rails,
    concreteVolumeM3: full.concreteVolumeM3,
    interpretation: full.interpretation,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
