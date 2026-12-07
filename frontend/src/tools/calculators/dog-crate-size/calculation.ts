/**
 * Omni Dog Crate Size: min crate dim = measured dim + clearance.
 * Clearances: small 5.1 cm (2 in), medium 7.6 cm (3 in) default, large 10.2 cm (4 in).
 * https://www.omnicalculator.com/biology/dog-crate-size
 */

import {
  CLEARANCES,
  type CrateClearanceId,
  type DogCrateSizeResult,
} from './types';

export { CLEARANCES };

export const SOURCE_NOTE =
  'Omni: crate height/length = dog height/length + extra clearance (2/3/4 in).';

export const DISCLAIMER =
  'Sizing estimate for standing room — check manufacturer charts and your dog’s comfort.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateDogCrateSize(input: {
  heightCm: number;
  lengthCm: number;
  clearanceId: CrateClearanceId;
}): DogCrateSizeResult {
  if (!(input.heightCm > 0) || !Number.isFinite(input.heightCm)) {
    throw new Error('Height must be a positive number (cm).');
  }
  if (!(input.lengthCm > 0) || !Number.isFinite(input.lengthCm)) {
    throw new Error('Length must be a positive number (cm).');
  }
  const clearance = CLEARANCES[input.clearanceId];
  const minHeightCm = input.heightCm + clearance.cm;
  const minLengthCm = input.lengthCm + clearance.cm;
  return {
    clearanceCm: clearance.cm,
    minHeightCm: round(minHeightCm, 2),
    minLengthCm: round(minLengthCm, 2),
    interpretation: `Min crate ≈ ${round(minHeightCm, 1)} cm H × ${round(minLengthCm, 1)} cm L (+${clearance.cm} cm).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
