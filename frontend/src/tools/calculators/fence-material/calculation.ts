/**
 * Fence Material takeoff (Omni) — same layout + concrete as fence estimate.
 * FAQ: 100 ft, 5.5"+2.5" → 150 pickets.
 */

import { calculateFenceEstimate } from '../fence-estimate/calculation';
import type { FenceMaterialResult, PostFootingShape } from './types';

export const SOURCE_NOTE =
  'Omni fence material: posts/rails/pickets + footing concrete.';

export const DISCLAIMER =
  'Educational takeoff. Buy ~10% extra for waste and repairs.';

export function calculateFenceMaterial(input: {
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
}): FenceMaterialResult {
  const r = calculateFenceEstimate(input);
  return {
    ...r,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
