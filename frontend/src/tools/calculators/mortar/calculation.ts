/**
 * Mortar bags (Omni Mortar Calculator).
 * bags = ceil(count / yieldPerBag)
 * totalWeight = bags × bagWeight
 * FAQ: 5000 utility bricks / yield 24 → ceil(208.333)=209 bags
 * Brick default yield ≈40; block yields are lower (~10–17 for 80 lb bags).
 * Source: https://www.omnicalculator.com/construction/mortar
 */

import type { MortarResult, MortarUnit } from './types';

export const SOURCE_NOTE =
  'Omni mortar: bags=ceil(count/yield); weight=bags×bag weight. Buy ~10% extra.';

export const DISCLAIMER =
  'Educational bag estimate. Confirm manufacturer yield for your unit size.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateMortar(input: {
  unit: MortarUnit;
  count: number;
  yieldPerBag: number;
  bagWeightKg?: number | null;
}): MortarResult {
  const { unit, count, yieldPerBag } = input;
  if (!(count > 0) || !Number.isFinite(count)) {
    throw new Error('Count must be positive.');
  }
  if (!(yieldPerBag > 0)) throw new Error('Yield must be positive.');
  const bags = Math.max(0, Math.ceil(count / yieldPerBag - 1e-12)) + 0;
  const bagWeightKg = input.bagWeightKg ?? null;
  if (bagWeightKg !== null && !(bagWeightKg > 0)) {
    throw new Error('Bag weight must be positive.');
  }
  const totalWeightKg =
    bagWeightKg === null ? null : bags * bagWeightKg;

  return {
    unit,
    count: round(count, 4),
    yieldPerBag: round(yieldPerBag, 4),
    bags,
    bagWeightKg: bagWeightKg === null ? null : round(bagWeightKg, 4),
    totalWeightKg:
      totalWeightKg === null ? null : round(totalWeightKg, 4),
    interpretation:
      totalWeightKg == null
        ? `${bags} bags for ${count} ${unit}.`
        : `${bags} bags · ${round(totalWeightKg, 2)} kg.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
