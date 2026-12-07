/**
 * Tree basal area from DBH (cm) → m².
 * BA = π (DBH_m / 2)² = 0.00007854 × DBH_cm² (Omni)
 * Source: https://www.omnicalculator.com/biology/basal-area
 */

import type { BasalAreaResult } from './types';

export const SOURCE_NOTE =
  'Omni basal area: BA(m²)=π(DBH_m/2)² = 0.00007854×DBH_cm²; DBH typically ~1.3 m height.';

export const DISCLAIMER =
  'Forestry estimate. Multi-stem and irregular trunks need adjusted DBH methods.';

/** Exact factor: π / 40_000 */
export const CM2_TO_M2_FACTOR = Math.PI / 40_000;

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function basalAreaM2FromDbhCm(dbhCm: number): number {
  if (!(dbhCm > 0) || !Number.isFinite(dbhCm)) {
    throw new Error('DBH must be a positive number (cm).');
  }
  return CM2_TO_M2_FACTOR * dbhCm * dbhCm;
}

export function calculateBasalArea(input: {
  dbhCm: number;
  treeCount: number;
}): BasalAreaResult {
  const { dbhCm, treeCount } = input;
  if (!(treeCount >= 1) || !Number.isInteger(treeCount)) {
    throw new Error('Tree count must be an integer ≥ 1.');
  }
  const perTreeM2 = basalAreaM2FromDbhCm(dbhCm);
  const totalM2 = perTreeM2 * treeCount;
  return {
    perTreeM2: round(perTreeM2, 8),
    totalM2: round(totalM2, 8),
    treeCount,
    interpretation:
      treeCount === 1
        ? `Basal area ≈ ${round(perTreeM2, 6)} m² at DBH ${dbhCm} cm.`
        : `Per tree ≈ ${round(perTreeM2, 6)} m²; total for ${treeCount} trees ≈ ${round(totalM2, 6)} m².`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
