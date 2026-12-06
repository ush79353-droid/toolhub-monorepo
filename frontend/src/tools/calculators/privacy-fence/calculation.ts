/**
 * Fence material counts (Omni Fence Calculator).
 *
 * posts = ceil(L / spacing) + 1
 * sections = posts − 1
 * postLength = 1.5 × fenceHeight
 * rails = railsPerSection × sections
 * pickets = ceil(L / (picketWidth + picketSpacing))
 *
 * FAQ: 8 m fence, 2 m spacing → 5 posts, 4 sections.
 */

import type { PrivacyFenceResult } from './types';

export const SOURCE_NOTE =
  'Omni privacy fence: posts=ceil(L/s)+1; post length=1.5H; rails=r×sections; pickets=ceil(L/(w+g)).';

export const DISCLAIMER =
  'Educational privacy fence takeoff. Buy ~10% extra; verify codes and post embedment.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculatePrivacyFence(input: {
  lengthM: number;
  postSpacingM: number;
  heightM: number;
  railsPerSection: number;
  picketWidthM: number;
  picketSpacingM: number;
}): PrivacyFenceResult {
  if (!(input.lengthM > 0) || !(input.postSpacingM > 0)) {
    throw new Error('Fence length and post spacing must be positive');
  }
  if (!(input.heightM > 0)) {
    throw new Error('Fence height must be positive');
  }
  if (
    !(input.railsPerSection > 0) ||
    !Number.isInteger(input.railsPerSection)
  ) {
    throw new Error('Rails per section must be a positive whole number');
  }
  if (!(input.picketWidthM > 0) || input.picketSpacingM < 0) {
    throw new Error('Picket width must be positive; spacing non-negative');
  }

  const posts = Math.ceil(input.lengthM / input.postSpacingM) + 1;
  const sections = posts - 1;
  const postLengthM = 1.5 * input.heightM;
  const rails = input.railsPerSection * sections;
  const pitch = input.picketWidthM + input.picketSpacingM;
  const pickets = Math.ceil(input.lengthM / pitch);

  return {
    posts,
    sections,
    postLengthM: round(postLengthM, 4),
    rails,
    pickets,
    interpretation: `${posts} posts (${sections} sections), ${rails} rails, ${pickets} pickets; post length ${round(postLengthM, 2)} m.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
