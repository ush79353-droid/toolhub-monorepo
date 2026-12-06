/**
 * Siding area estimator (Omni construction reference).
 * Wall gross = W×H; gable gross = W×H/2.
 * Net = gross − doors − windows; needed = net×(1+waste%/100).
 */

import type { SidingResult, SidingSurface } from './types';

export const SOURCE_NOTE =
  'Net wall/gable area minus openings, then apply waste factor for purchase area.';

export const DISCLAIMER =
  'Educational estimate. Trim, corners, and starter strips are not included.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateSiding(input: {
  surface: SidingSurface;
  heightM: number;
  widthM: number;
  doorCount: number;
  doorHeightM: number;
  doorWidthM: number;
  windowCount: number;
  windowHeightM: number;
  windowWidthM: number;
  wastePercent: number;
  unitPricePerM2: number | null;
}): SidingResult {
  if (!(input.heightM > 0) || !(input.widthM > 0)) {
    throw new Error('Height and width must be positive.');
  }
  if (
    !(input.doorCount >= 0) ||
    !(input.windowCount >= 0) ||
    !Number.isInteger(input.doorCount) ||
    !Number.isInteger(input.windowCount)
  ) {
    throw new Error('Door and window counts must be non-negative integers.');
  }
  if (!(input.wastePercent >= 0)) {
    throw new Error('Waste factor cannot be negative.');
  }

  const grossAreaM2 =
    input.surface === 'gable'
      ? (input.widthM * input.heightM) / 2
      : input.widthM * input.heightM;

  const doorAreaM2 =
    input.doorCount * input.doorHeightM * input.doorWidthM;
  const windowAreaM2 =
    input.windowCount * input.windowHeightM * input.windowWidthM;
  const netAreaM2 = grossAreaM2 - doorAreaM2 - windowAreaM2;
  if (!(netAreaM2 > 0)) {
    throw new Error('Openings leave no positive siding area.');
  }

  const sidingNeededM2 = netAreaM2 * (1 + input.wastePercent / 100);
  const totalPrice =
    input.unitPricePerM2 === null
      ? null
      : round(sidingNeededM2 * input.unitPricePerM2, 2);

  return {
    grossAreaM2: round(grossAreaM2, 6),
    doorAreaM2: round(doorAreaM2, 6),
    windowAreaM2: round(windowAreaM2, 6),
    netAreaM2: round(netAreaM2, 6),
    sidingNeededM2: round(sidingNeededM2, 6),
    totalPrice,
    interpretation: `${round(netAreaM2, 2)} m² net + ${input.wastePercent}% waste → ${round(sidingNeededM2, 2)} m² siding.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
