/**
 * Wood fence materials (Omni Wood Fence Calculator).
 * sections = ceil(L / spacing); posts = sections + 1
 * postLength = 1.5 × height; rails = railsPerSection × sections
 * pickets = ceil(L / (width + spacing))
 */

import type { WoodFenceResult } from './types';

export const SOURCE_NOTE =
  'Omni wood fence: sections=ceil(L/s); posts=sections+1; postLength=1.5H; rails=r×sections; pickets=ceil(L/(w+g)).';

export const DISCLAIMER =
  'Educational wood-fence takeoff. Not a wind or code design.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateWoodFence(input: {
  lengthM: number;
  postSpacingM: number;
  heightM: number;
  railsPerSection: number;
  picketWidthM: number;
  picketSpacingM: number;
}): WoodFenceResult {
  if (!(input.lengthM > 0) || !(input.postSpacingM > 0)) {
    throw new Error('Fence length and post spacing must be positive');
  }
  if (!(input.heightM > 0)) throw new Error('Fence height must be positive');
  if (
    !(input.railsPerSection > 0) ||
    !Number.isInteger(input.railsPerSection)
  ) {
    throw new Error('Rails per section must be a positive whole number');
  }
  if (!(input.picketWidthM > 0) || input.picketSpacingM < 0) {
    throw new Error('Picket width must be positive; spacing non-negative');
  }

  const sections = Math.ceil(input.lengthM / input.postSpacingM);
  const posts = sections + 1;
  const postLengthM = 1.5 * input.heightM;
  const rails = input.railsPerSection * sections;
  const pickets = Math.ceil(
    input.lengthM / (input.picketWidthM + input.picketSpacingM),
  );

  return {
    posts,
    sections,
    postLengthM: round(postLengthM, 4),
    rails,
    pickets,
    interpretation: `${posts} posts · ${sections} sections · ${rails} rails · ${pickets} pickets.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
