/**
 * Concrete driveway cost (Omni Concrete Driveway Cost Calculator).
 * concrete = L × W × depth_m
 * gravel = L × W × gravel_depth_m
 * rebar_rows = ((L − 2e) / s) × (W − 2e)
 * rebar_cols = ((W − 2e) / s) × (L − 2e)
 * total rebar = rows + cols; pieces = total / single_length
 * forms = 2L + 2W
 * Source: https://www.omnicalculator.com/construction/concrete-driveway-cost
 * Example: 100×4 m, 15 cm slab, 8 cm gravel, e=8 cm, s=30 cm, bar=6 m
 * → 60 m³, 32 m³, 2556 m rebar, 426 pcs, 208 m forms.
 */

import type { ConcreteDrivewayCostResult } from './types';

export const SOURCE_NOTE =
  'Omni concrete driveway cost: slab/gravel volumes, grid rebar length, perimeter forms.';

export const DISCLAIMER =
  'Educational material estimate. Not a structural or bidding design.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function optionalCost(
  qty: number,
  price: number | undefined,
): number | null {
  if (price === undefined) return null;
  return round(qty * price, 2);
}

export function calculateConcreteDrivewayCost(input: {
  lengthM: number;
  widthM: number;
  depthM: number;
  gravelDepthM: number;
  edgeRebarSpacingM: number;
  rebarSpacingM: number;
  singleRebarLengthM: number;
  priceConcretePkrM3?: number;
  priceGravelPkrM3?: number;
  priceRebarPkrM?: number;
  priceFormsPkrM?: number;
}): ConcreteDrivewayCostResult {
  if (!(input.lengthM > 0) || !(input.widthM > 0) || !(input.depthM > 0)) {
    throw new Error('Length, width, and depth must be positive.');
  }
  if (!(input.gravelDepthM >= 0)) {
    throw new Error('Gravel depth must be non-negative.');
  }
  if (!(input.edgeRebarSpacingM >= 0)) {
    throw new Error('Edge spacing must be non-negative.');
  }
  if (!(input.rebarSpacingM > 0)) {
    throw new Error('Rebar spacing must be positive.');
  }
  if (!(input.singleRebarLengthM > 0)) {
    throw new Error('Single rebar length must be positive.');
  }

  const e = input.edgeRebarSpacingM;
  const s = input.rebarSpacingM;
  const clearL = input.lengthM - 2 * e;
  const clearW = input.widthM - 2 * e;
  if (!(clearL > 0) || !(clearW > 0)) {
    throw new Error('Edge spacing is too large for the driveway size.');
  }

  const concreteM3 = input.lengthM * input.widthM * input.depthM;
  const gravelM3 = input.lengthM * input.widthM * input.gravelDepthM;
  const rebarRows = (clearL / s) * clearW;
  const rebarCols = (clearW / s) * clearL;
  const rebarLengthM = rebarRows + rebarCols;
  const rebarPieces = rebarLengthM / input.singleRebarLengthM;
  const formsLengthM = 2 * input.lengthM + 2 * input.widthM;

  const costConcretePkr = optionalCost(
    concreteM3,
    input.priceConcretePkrM3,
  );
  const costGravelPkr = optionalCost(gravelM3, input.priceGravelPkrM3);
  const costRebarPkr = optionalCost(rebarLengthM, input.priceRebarPkrM);
  const costFormsPkr = optionalCost(formsLengthM, input.priceFormsPkrM);

  const costs = [
    costConcretePkr,
    costGravelPkr,
    costRebarPkr,
    costFormsPkr,
  ];
  const totalCostPkr = costs.every((c) => c === null)
    ? null
    : round(
        costs.reduce<number>((sum, c) => sum + (c ?? 0), 0),
        2,
      );

  return {
    concreteM3: round(concreteM3, 6),
    gravelM3: round(gravelM3, 6),
    rebarLengthM: round(rebarLengthM, 4),
    rebarPieces: round(rebarPieces, 4),
    formsLengthM: round(formsLengthM, 4),
    costConcretePkr,
    costGravelPkr,
    costRebarPkr,
    costFormsPkr,
    totalCostPkr,
    interpretation: `${round(concreteM3, 3)} m³ concrete · ${round(rebarLengthM, 1)} m rebar · forms ${round(formsLengthM, 1)} m.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
