/**
 * Retaining wall blocks + gravel backfill (Omni Retaining Wall Calculator).
 *
 * rows = ceil(hWall / hBlock); columns = ceil(lWall / lBlock)
 * no cap: wallBlocks = columns × rows; capBlocks = 0
 * with cap: wallBlocks = columns × (rows − 1); capBlocks = columns
 * V = thickness × length × height; mass = 1346 kg/m³ × V
 */

import type { RetainingWallResult } from './types';

export const GRAVEL_DENSITY_KG_M3 = 1346;

export const SOURCE_NOTE =
  'Omni retaining wall: ceil rows/cols; cap subtracts one wall row; gravel ρ=1346 kg/m³.';

export const DISCLAIMER =
  'Educational material takeoff. Not a structural or drainage design.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateRetainingWall(input: {
  includeCap: boolean;
  wallHeightM: number;
  wallLengthM: number;
  blockHeightM: number;
  blockLengthM: number;
  backfillThicknessM: number;
  backfillLengthM: number;
  backfillHeightM: number;
  wallBlockPricePkr: number;
  capBlockPricePkr: number;
  gravelPricePerKgPkr: number;
}): RetainingWallResult {
  if (!(input.wallHeightM > 0) || !(input.wallLengthM > 0)) {
    throw new Error('Wall height and length must be positive');
  }
  if (!(input.blockHeightM > 0) || !(input.blockLengthM > 0)) {
    throw new Error('Block height and length must be positive');
  }
  if (!(input.backfillThicknessM > 0)) {
    throw new Error('Backfill thickness must be positive');
  }
  if (!(input.backfillLengthM > 0) || !(input.backfillHeightM > 0)) {
    throw new Error('Backfill length and height must be positive');
  }

  const rows = Math.ceil(input.wallHeightM / input.blockHeightM);
  const columns = Math.ceil(input.wallLengthM / input.blockLengthM);

  let wallBlocks: number;
  let capBlocks: number;
  if (input.includeCap) {
    if (rows < 1) throw new Error('Wall needs at least one row');
    wallBlocks = columns * Math.max(rows - 1, 0);
    capBlocks = columns;
  } else {
    wallBlocks = columns * rows;
    capBlocks = 0;
  }

  const backfillVolumeM3 =
    input.backfillThicknessM * input.backfillLengthM * input.backfillHeightM;
  const backfillWeightKg = GRAVEL_DENSITY_KG_M3 * backfillVolumeM3;

  const wallBlocksCostPkr = round(wallBlocks * input.wallBlockPricePkr, 2);
  const capBlocksCostPkr = round(capBlocks * input.capBlockPricePkr, 2);
  const gravelCostPkr = round(backfillWeightKg * input.gravelPricePerKgPkr, 2);
  const totalCostPkr = round(
    wallBlocksCostPkr + capBlocksCostPkr + gravelCostPkr,
    2,
  );

  return {
    rows,
    columns,
    wallBlocks,
    capBlocks,
    backfillVolumeM3: round(backfillVolumeM3, 4),
    backfillWeightKg: round(backfillWeightKg, 2),
    wallBlocksCostPkr,
    capBlocksCostPkr,
    gravelCostPkr,
    totalCostPkr,
    interpretation: `${wallBlocks} wall blocks` +
      (capBlocks ? ` + ${capBlocks} caps` : '') +
      ` · backfill ${round(backfillVolumeM3, 2)} m³ (${round(backfillWeightKg, 1)} kg) · ${totalCostPkr} PKR.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
