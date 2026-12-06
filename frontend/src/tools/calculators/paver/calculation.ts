/**
 * Paver quantity estimator.
 * Area = W×L (× count for several identical rectangles)
 * Pavers/m² = 1 / (paverW×paverL) when derived from brick size, else entered
 * Count = ceil(area × paversPerM²) — no hidden waste
 */

import type { PaverResult } from './types';

export const SOURCE_NOTE =
  'Project area from rectangle(s); paver count = ceil(area × pavers per m²).';

export const DISCLAIMER =
  'Educational estimate. Patterns, cuts, and waste may increase real purchases.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function paversPerSquareMeterFromMm(
  widthMm: number,
  lengthMm: number,
): number {
  const areaM2 = (widthMm * lengthMm) / 1_000_000;
  if (!(areaM2 > 0)) throw new Error('Paver dimensions must be positive');
  return 1 / areaM2;
}

export function calculatePaver(input: {
  widthM: number;
  lengthM: number;
  count: number;
  paversPerM2: number;
  pricePerPaver: number | null;
  installPricePerM2: number | null;
}): PaverResult {
  if (!(input.widthM > 0) || !(input.lengthM > 0)) {
    throw new Error('Width and length must be positive');
  }
  if (!(input.count >= 1) || !Number.isInteger(input.count)) {
    throw new Error('Rectangle count must be a positive integer');
  }
  if (!(input.paversPerM2 > 0)) {
    throw new Error('Pavers per m² must be positive');
  }

  const projectAreaM2 = input.widthM * input.lengthM * input.count;
  const paverCount = Math.ceil(projectAreaM2 * input.paversPerM2);
  const materialCost =
    input.pricePerPaver === null
      ? null
      : paverCount * input.pricePerPaver;
  const installCost =
    input.installPricePerM2 === null
      ? null
      : projectAreaM2 * input.installPricePerM2;
  const totalCost =
    materialCost === null && installCost === null
      ? null
      : (materialCost ?? 0) + (installCost ?? 0);

  return {
    projectAreaM2: round(projectAreaM2, 4),
    paversPerM2: round(input.paversPerM2, 4),
    paverCount,
    materialCost: materialCost === null ? null : round(materialCost, 2),
    installCost: installCost === null ? null : round(installCost, 2),
    totalCost: totalCost === null ? null : round(totalCost, 2),
    interpretation: `${round(projectAreaM2, 2)} m² → ${paverCount} pavers at ${round(input.paversPerM2, 2)} /m².`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
