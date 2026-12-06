/**
 * Plywood sheet estimator (Omni construction reference).
 * sheets = ceil(total_area × (1 + waste%/100) / sheet_area)
 * Whole-sheet cost uses purchased area (sheets × sheet_area) × price/m².
 * Area-based cost uses needed area with waste × price/m².
 */

import type { PlywoodResult } from './types';

export const SOURCE_NOTE =
  'Sheets = ceil(area × (1 + waste/100) / sheet area); cost distinguishes whole-sheet vs area pricing.';

export const DISCLAIMER =
  'Educational estimate. Cuts, orientation, and grade may change real sheet count.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculatePlywood(input: {
  areaM2: number;
  sheetLengthCm: number;
  sheetWidthCm: number;
  wastePercent: number;
  pricePerM2: number | null;
}): PlywoodResult {
  if (!(input.areaM2 > 0)) throw new Error('Area must be positive.');
  if (!(input.sheetLengthCm > 0) || !(input.sheetWidthCm > 0)) {
    throw new Error('Sheet dimensions must be positive.');
  }
  if (!(input.wastePercent >= 0)) {
    throw new Error('Waste factor cannot be negative.');
  }

  const sheetAreaM2 =
    (input.sheetLengthCm / 100) * (input.sheetWidthCm / 100);
  const areaWithWasteM2 = input.areaM2 * (1 + input.wastePercent / 100);
  const sheets = Math.ceil(areaWithWasteM2 / sheetAreaM2);
  const purchasedAreaM2 = sheets * sheetAreaM2;

  const costWholeSheets =
    input.pricePerM2 === null
      ? null
      : round(purchasedAreaM2 * input.pricePerM2, 2);
  const costAreaBased =
    input.pricePerM2 === null
      ? null
      : round(areaWithWasteM2 * input.pricePerM2, 2);

  return {
    areaM2: round(input.areaM2, 6),
    sheetAreaM2: round(sheetAreaM2, 6),
    areaWithWasteM2: round(areaWithWasteM2, 6),
    sheets,
    purchasedAreaM2: round(purchasedAreaM2, 6),
    costWholeSheets,
    costAreaBased,
    interpretation: `${round(input.areaM2, 2)} m² + ${input.wastePercent}% waste → ${sheets} sheets (${round(sheetAreaM2, 4)} m² each).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
