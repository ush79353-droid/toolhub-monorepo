/**
 * Stair carpet length/width/area (Omni construction reference).
 * No nosing: L = n·R + (n−1)·T + D + extraL
 * With nosing: V = R − t + P_shape; L = n·V + (n−1)·T + D + extraL
 * W = stairWidth + extraW; area_m² = (L·W)/10_000
 */

export type NosingShape = 'rounded' | 'rectangular' | 'triangular';

export interface StairCarpetResult {
  carpetLengthCm: number;
  carpetWidthCm: number;
  carpetAreaM2: number;
  totalCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export const SOURCE_NOTE =
  'Omni stair-carpet path: risers (± nosing perimeter) + treads + landing + allowances.';

export const DISCLAIMER =
  'Educational estimate. Pattern matching, seams, and underlay are not included.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function exposedNosingPerimeterCm(
  shape: NosingShape,
  overhangCm: number,
  thicknessCm: number,
): number {
  if (!(overhangCm >= 0) || !(thicknessCm > 0)) {
    throw new Error('Nosing overhang and thickness must be valid.');
  }
  switch (shape) {
    case 'rounded':
      return 2 * (overhangCm - thicknessCm / 2) + (Math.PI * thicknessCm) / 2;
    case 'rectangular':
      return 2 * overhangCm + thicknessCm;
    case 'triangular':
      return overhangCm + Math.sqrt(overhangCm ** 2 + thicknessCm ** 2);
  }
}

export function calculateStairCarpet(input: {
  steps: number;
  riserCm: number;
  treadCm: number;
  landingCm: number;
  widthCm: number;
  withNosing: boolean;
  nosingShape: NosingShape;
  nosingThicknessCm: number;
  nosingOverhangCm: number;
  extraLengthCm: number;
  extraWidthCm: number;
  pricePerM2: number | null;
}): StairCarpetResult {
  if (!(input.steps >= 1) || !Number.isInteger(input.steps)) {
    throw new Error('Step count must be a positive integer.');
  }
  if (!(input.riserCm > 0) || !(input.treadCm > 0) || !(input.widthCm > 0)) {
    throw new Error('Riser, tread, and width must be positive.');
  }
  if (!(input.landingCm >= 0) || !(input.extraLengthCm >= 0) || !(input.extraWidthCm >= 0)) {
    throw new Error('Landing and allowances cannot be negative.');
  }

  let perStepPath = input.riserCm;
  if (input.withNosing) {
    const p = exposedNosingPerimeterCm(
      input.nosingShape,
      input.nosingOverhangCm,
      input.nosingThicknessCm,
    );
    perStepPath = input.riserCm - input.nosingThicknessCm + p;
  }

  const carpetLengthCm =
    input.steps * perStepPath +
    (input.steps - 1) * input.treadCm +
    input.landingCm +
    input.extraLengthCm;
  const carpetWidthCm = input.widthCm + input.extraWidthCm;
  const carpetAreaM2 = (carpetLengthCm * carpetWidthCm) / 10_000;
  const totalCost =
    input.pricePerM2 === null
      ? null
      : round(carpetAreaM2 * input.pricePerM2, 2);

  return {
    carpetLengthCm: round(carpetLengthCm, 4),
    carpetWidthCm: round(carpetWidthCm, 4),
    carpetAreaM2: round(carpetAreaM2, 6),
    totalCost,
    interpretation: `${round(carpetLengthCm, 2)} cm × ${round(carpetWidthCm, 2)} cm → ${round(carpetAreaM2, 3)} m².`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
