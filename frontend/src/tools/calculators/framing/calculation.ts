/**
 * Wall stud framing count (Omni Construction Framing).
 *
 * Studs needed = ceil(wallLength / OC spacing) + 1
 * (Omni writes (L/OC)+1; ceiling covers non-exact spans so both ends close.)
 *
 * Purchase count = ceil(studs × (1 + waste%/100))
 * Total cost = purchase count × price per stud
 *
 * Prompt defaults: OC 40 cm; waste 15%. Example: 8 m / 0.4 m → 20+1 = 21 studs;
 * +15% → ceil(24.15) = 25 purchase studs.
 */

import type { FramingResult } from './types';

export const SOURCE_NOTE =
  'Omni framing: studs = ceil(L/OC)+1; purchase applies waste, then × price.';

export const DISCLAIMER =
  'Educational stud count for a straight wall. Corners, openings, and plates need extra lumber.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateFraming(input: {
  wallLengthM: number;
  ocSpacingCm: number;
  wastePercent: number;
  pricePerStud: number | null;
}): FramingResult {
  if (!(input.wallLengthM > 0)) throw new Error('Wall length must be positive');
  if (!(input.ocSpacingCm > 0)) throw new Error('OC spacing must be positive');
  if (!(input.wastePercent >= 0)) {
    throw new Error('Waste cannot be negative');
  }
  const ocSpacingM = input.ocSpacingCm / 100;
  if (ocSpacingM > input.wallLengthM) {
    throw new Error('OC spacing cannot exceed wall length');
  }
  const studsNeeded = Math.ceil(input.wallLengthM / ocSpacingM) + 1;
  const purchaseStuds = Math.ceil(
    studsNeeded * (1 + input.wastePercent / 100),
  );
  const totalCostPkr =
    input.pricePerStud === null
      ? null
      : round(purchaseStuds * input.pricePerStud, 2);
  return {
    wallLengthM: round(input.wallLengthM, 6),
    ocSpacingM: round(ocSpacingM, 6),
    studsNeeded,
    purchaseStuds,
    wastePercent: input.wastePercent,
    pricePerStud: input.pricePerStud,
    totalCostPkr,
    interpretation: `${studsNeeded} studs on ${input.ocSpacingCm} cm OC; buy ${purchaseStuds} with ${input.wastePercent}% waste${
      totalCostPkr === null ? '' : ` · ${totalCostPkr} PKR`
    }.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
