/**
 * Omni Dry Matter Calculator.
 * others_as_fed = 100 − (protein + fat + fiber + moisture)
 * dryMatterNutrient% = asFed% × 100 / (100 − moisture%)
 * https://www.omnicalculator.com/biology/dry-matter
 */

import type { DryMatterNutrientResult, DryMatterResult } from './types';

export const SOURCE_NOTE =
  'Omni: DM nutrient % = as-fed % × 100 / (100 − moisture %); others as-fed fills to 100%.';

export const DISCLAIMER =
  'Label math only — not a dietary prescription. Guaranteed analysis rounding can leave residual “others.”';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function convertProductToDryMatter(input: {
  proteinPct: number;
  fatPct: number;
  fiberPct: number;
  moisturePct: number;
}): DryMatterNutrientResult {
  const { proteinPct, fatPct, fiberPct, moisturePct } = input;
  for (const [label, v] of [
    ['Protein', proteinPct],
    ['Fat', fatPct],
    ['Fiber', fiberPct],
    ['Moisture', moisturePct],
  ] as const) {
    if (!(v >= 0) || !Number.isFinite(v)) {
      throw new Error(`${label} must be a non-negative percent.`);
    }
  }
  if (moisturePct >= 100) {
    throw new Error('Moisture must be less than 100%.');
  }
  const sumKnown = proteinPct + fatPct + fiberPct + moisturePct;
  if (sumKnown > 100) {
    throw new Error('Protein + fat + fiber + moisture cannot exceed 100%.');
  }

  const othersAsFedPct = 100 - sumKnown;
  const dryMatterPct = 100 - moisturePct;
  const scale = 100 / dryMatterPct;

  const proteinDmPct = proteinPct * scale;
  const fatDmPct = fatPct * scale;
  const fiberDmPct = fiberPct * scale;
  const othersDmPct = othersAsFedPct * scale;
  const finalTotalDmPct =
    proteinDmPct + fatDmPct + fiberDmPct + othersDmPct;

  return {
    proteinDmPct: round(proteinDmPct, 4),
    fatDmPct: round(fatDmPct, 4),
    fiberDmPct: round(fiberDmPct, 4),
    othersDmPct: round(othersDmPct, 4),
    othersAsFedPct: round(othersAsFedPct, 4),
    dryMatterPct: round(dryMatterPct, 4),
    finalTotalDmPct: round(finalTotalDmPct, 4),
  };
}

export function calculateDryMatter(input: {
  mode: 'check' | 'compare';
  product1: {
    proteinPct: number;
    fatPct: number;
    fiberPct: number;
    moisturePct: number;
  };
  product2?: {
    proteinPct: number;
    fatPct: number;
    fiberPct: number;
    moisturePct: number;
  } | null;
}): DryMatterResult {
  const product1 = convertProductToDryMatter(input.product1);
  const product2 =
    input.mode === 'compare' && input.product2
      ? convertProductToDryMatter(input.product2)
      : null;

  return {
    mode: input.mode,
    product1,
    product2,
    interpretation:
      input.mode === 'compare' && product2
        ? `Product 1 DM protein ${product1.proteinDmPct.toFixed(1)}% vs Product 2 ${product2.proteinDmPct.toFixed(1)}%.`
        : `Dry-matter protein ${product1.proteinDmPct.toFixed(1)}%, fat ${product1.fatDmPct.toFixed(1)}%, fiber ${product1.fiberDmPct.toFixed(1)}%.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
