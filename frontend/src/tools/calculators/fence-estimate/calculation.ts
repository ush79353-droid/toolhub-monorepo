/**
 * Fence Estimate — material quantities (no prices).
 * Reuses fence layout + fence-cost concrete footing formulas.
 */

import { calculateFence } from '../fence/calculation';
import { concreteVolumePerPostM3 } from '../fence-cost/calculation';
import type { FenceEstimateResult, PostFootingShape } from './types';

export const SOURCE_NOTE =
  'Omni fence estimate: posts/rails/pickets + footing concrete volume.';

export const DISCLAIMER =
  'Educational material estimate only. Not a contractor quote; no labor or tax.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateFenceEstimate(input: {
  lengthM: number;
  postSpacingM: number;
  heightM: number;
  railsPerSection: number;
  picketWidthM: number;
  picketSpacingM: number;
  footingShape: PostFootingShape;
  postWidthM: number;
  postThicknessM: number;
  postDiameterM: number;
}): FenceEstimateResult {
  const layout = calculateFence({
    lengthM: input.lengthM,
    postSpacingM: input.postSpacingM,
    heightM: input.heightM,
    railsPerSection: input.railsPerSection,
    picketWidthM: input.picketWidthM,
    picketSpacingM: input.picketSpacingM,
  });
  const concreteVolumeM3 =
    concreteVolumePerPostM3({
      footingShape: input.footingShape,
      postLengthM: layout.postLengthM,
      postWidthM: input.postWidthM,
      postThicknessM: input.postThicknessM,
      postDiameterM: input.postDiameterM,
    }) * layout.posts;

  return {
    posts: layout.posts,
    sections: layout.sections,
    postLengthM: layout.postLengthM,
    rails: layout.rails,
    pickets: layout.pickets,
    concreteVolumeM3: round(concreteVolumeM3, 6),
    interpretation: `${layout.posts} posts, ${layout.rails} rails, ${layout.pickets} pickets, ${round(concreteVolumeM3, 3)} m³ concrete.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
