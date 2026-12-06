/**
 * Board-on-board fence calculator (Omni construction worksheet).
 *
 * Conventional layout:
 *   sections = ceil(fenceLength / postSpacing)
 *   posts = sections + 1
 *   rails = sections × railsPerSection
 *
 * Board-on-board pickets (overlap coverage):
 *   pickets = ceil( (L − w) / (w − overlap) + 1 )
 *
 * Recommended overlap ≈ 0.24 × picket width (Omni rule of thumb).
 *
 * Fixture: 8 ft section, w=5.5 in, overlap=1.5 in → 24 pickets.
 *
 * Source: https://www.omnicalculator.com/construction/board-on-board-fence
 */

import type { BoardOnBoardFenceResult, LengthUnit } from './types';

export const SOURCE_NOTE =
  'Posts/sections/rails follow conventional fence layout. Board-on-board pickets = ceil((L − w)/(w − overlap) + 1). Recommended overlap ≈ 24% of picket width.';

export const DISCLAIMER =
  'Educational fence takeoff only. Verify local codes, post embedment, and lumber sizes. Buy extra pickets for waste and cuts.';

export function lengthToMeters(value: number, unit: LengthUnit): number {
  switch (unit) {
    case 'm':
      return value;
    case 'cm':
      return value / 100;
    case 'mm':
      return value / 1000;
    case 'ft':
      return value * 0.3048;
    case 'in':
      return value * 0.0254;
    default:
      throw new Error('Invalid length unit');
  }
}

export function recommendedOverlap(picketWidth: number): number {
  return picketWidth * 0.24;
}

export function countSections(fenceLength: number, postSpacing: number): number {
  if (!(fenceLength > 0) || !(postSpacing > 0)) {
    throw new Error('Invalid fence length or post spacing');
  }
  return Math.ceil(fenceLength / postSpacing - 1e-12);
}

export function countPosts(sections: number): number {
  return sections + 1;
}

export function countRails(sections: number, railsPerSection: number): number {
  if (!(railsPerSection >= 0) || !Number.isFinite(railsPerSection)) {
    throw new Error('Invalid rails per section');
  }
  return sections * railsPerSection;
}

export function countBoardOnBoardPickets(
  fenceLength: number,
  picketWidth: number,
  overlap: number,
): number {
  if (!(fenceLength > 0) || !(picketWidth > 0)) {
    throw new Error('Invalid picket inputs');
  }
  if (!(overlap >= 0) || overlap >= picketWidth) {
    throw new Error('Overlap must be ≥ 0 and less than picket width');
  }
  const step = picketWidth - overlap;
  const raw = (fenceLength - picketWidth) / step + 1;
  return Math.ceil(raw - 1e-12);
}

export function calculateBoardOnBoardFence(input: {
  fenceLengthM: number;
  postSpacingM: number;
  fenceHeightM: number;
  postLengthM: number;
  railsPerSection: number;
  picketWidthM: number;
  picketOverlapM: number;
}): BoardOnBoardFenceResult {
  const sections = countSections(input.fenceLengthM, input.postSpacingM);
  const posts = countPosts(sections);
  const rails = countRails(sections, input.railsPerSection);
  const pickets = countBoardOnBoardPickets(
    input.fenceLengthM,
    input.picketWidthM,
    input.picketOverlapM,
  );
  const recommendedOverlapM = recommendedOverlap(input.picketWidthM);
  const postLengthTotalM = posts * input.postLengthM;

  return {
    sections,
    posts,
    rails,
    pickets,
    recommendedOverlapM: Math.round(recommendedOverlapM * 1e6) / 1e6,
    postLengthTotalM: Math.round(postLengthTotalM * 1000) / 1000,
    interpretation: `${sections} sections · ${posts} posts · ${rails} rails · ${pickets} pickets (board-on-board). Recommended overlap ≈ ${(recommendedOverlapM * 100).toFixed(2)} cm for this picket width.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
