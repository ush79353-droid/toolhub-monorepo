/**
 * Baluster calculator (Omni construction worksheet).
 *
 * balustersNeeded = ceil(
 *   (railingLength - posts × postWidth) / (balusterWidth + spacing)
 * )
 *
 * Fixture (Omni article): 20 ft railing, 5 posts × 2 in, baluster 2 in,
 * spacing 3 in → ceil(230/5) = 46.
 *
 * Soft warning when spacing > 4 in (≈99 mm), common code maximum gap.
 *
 * Source: https://www.omnicalculator.com/construction/baluster
 */

import type { BalusterResult, LengthUnit } from './types';

export const MAX_COMMON_SPACING_M = 0.1016; // 4 in

export const SOURCE_NOTE =
  'Balusters needed = ceil((railing length − posts × post width) / (baluster width + spacing)). Round up. Soft warning if spacing exceeds 4 in / ~99 mm.';

export const DISCLAIMER =
  'Educational railing worksheet only. Verify local building codes for maximum clear openings and structural requirements. Buy 10–15% extra material for waste.';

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

export function calculateBalustersNeeded(
  railingLengthM: number,
  postCount: number,
  postWidthM: number,
  balusterWidthM: number,
  spacingM: number,
): number {
  if (
    !(railingLengthM > 0) ||
    !(postCount >= 0) ||
    !(postWidthM >= 0) ||
    !(balusterWidthM > 0) ||
    !(spacingM >= 0)
  ) {
    throw new Error('Invalid baluster inputs');
  }
  const clear = railingLengthM - postCount * postWidthM;
  if (!(clear > 0)) {
    throw new Error('Posts occupy the entire railing length or more');
  }
  const pitch = balusterWidthM + spacingM;
  if (!(pitch > 0)) {
    throw new Error('Baluster width plus spacing must be positive');
  }
  return Math.ceil(clear / pitch - 1e-12);
}

export function calculateBaluster(input: {
  railingLength: number;
  railingUnit: LengthUnit;
  postCount: number;
  postWidth: number;
  postUnit: LengthUnit;
  balusterWidth: number;
  balusterUnit: LengthUnit;
  spacing: number;
  spacingUnit: LengthUnit;
}): BalusterResult {
  const railingLengthM = lengthToMeters(input.railingLength, input.railingUnit);
  const postWidthM = lengthToMeters(input.postWidth, input.postUnit);
  const balusterWidthM = lengthToMeters(
    input.balusterWidth,
    input.balusterUnit,
  );
  const spacingM = lengthToMeters(input.spacing, input.spacingUnit);
  const clearLengthM = railingLengthM - input.postCount * postWidthM;
  const unitPitchM = balusterWidthM + spacingM;
  const balustersNeeded = calculateBalustersNeeded(
    railingLengthM,
    input.postCount,
    postWidthM,
    balusterWidthM,
    spacingM,
  );

  const spacingWarning =
    spacingM > MAX_COMMON_SPACING_M + 1e-12
      ? 'Spacing exceeds the common 4 in / ~99 mm maximum clear opening — check local code.'
      : null;

  return {
    clearLengthM: Math.round(clearLengthM * 1e6) / 1e6,
    unitPitchM: Math.round(unitPitchM * 1e6) / 1e6,
    balustersNeeded,
    spacingWarning,
    interpretation: `Clear run after posts ≈ ${(clearLengthM * 100).toFixed(1)} cm; unit pitch (baluster + gap) ≈ ${(unitPitchM * 100).toFixed(1)} cm → ${balustersNeeded} balusters (rounded up).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
