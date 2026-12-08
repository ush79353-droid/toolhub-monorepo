/**
 * Omni Horse Weight.
 * estimated = girth^1.486 × length^0.554 × height^0.599 × neck^0.173 / divisor[type]
 * ideal = length×2.8 + height×4.2 − subtract[type]
 * Types: Arabian 0, Pony 1, Stock horse 2
 * divisors [3596, 3606, 3441]; subtract [611, 606, 577]
 * Inputs in cm; weights in kg.
 * https://www.omnicalculator.com/biology/horse-weight
 */

import type { HorseType, HorseWeightResult } from './types';

export const DIVISORS: Record<HorseType, number> = {
  arabian: 3596,
  pony: 3606,
  stock: 3441,
};

export const IDEAL_SUBTRACT: Record<HorseType, number> = {
  arabian: 611,
  pony: 606,
  stock: 577,
};

export const SOURCE_NOTE =
  'Omni: weight = girth^1.486×length^0.554×height^0.599×neck^0.173/divisor; ideal = 2.8L+4.2H−c (cm→kg).';

export const DISCLAIMER =
  'Tape-measure estimate only — not a clinical body-condition score. Confirm with a scale or veterinarian when accuracy matters.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateHorseWeight(input: {
  horseType: HorseType;
  heightCm: number;
  neckCm: number;
  girthCm: number;
  lengthCm: number;
}): HorseWeightResult {
  const { horseType, heightCm, neckCm, girthCm, lengthCm } = input;
  for (const [label, v] of [
    ['Height', heightCm],
    ['Neck circumference', neckCm],
    ['Girth circumference', girthCm],
    ['Body length', lengthCm],
  ] as const) {
    if (!(v > 0) || !Number.isFinite(v)) {
      throw new Error(`${label} must be a positive number of cm.`);
    }
  }

  const divisor = DIVISORS[horseType];
  const subtract = IDEAL_SUBTRACT[horseType];
  if (!divisor || subtract == null) {
    throw new Error('Select Arabian, Pony, or Stock horse.');
  }

  const actualWeightKg =
    (girthCm ** 1.486 *
      lengthCm ** 0.554 *
      heightCm ** 0.599 *
      neckCm ** 0.173) /
    divisor;
  const idealWeightKg = lengthCm * 2.8 + heightCm * 4.2 - subtract;

  return {
    horseType,
    actualWeightKg: round(actualWeightKg, 2),
    idealWeightKg: round(idealWeightKg, 2),
    interpretation: `Estimated ≈ ${round(actualWeightKg, 1)} kg; ideal ≈ ${round(idealWeightKg, 1)} kg (${horseType}).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
