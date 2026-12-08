import type { VeganFootprintResult } from './types';

/** Omni imperial daily factors. */
export const OMNI_PER_DAY = {
  animals: 1,
  waterGallons: 1100,
  grainPounds: 40,
  forestSqFt: 30,
  co2Lb: 20,
} as const;

const LB_TO_KG = 0.45359237;
const SQFT_TO_M2 = 0.09290304;
const GAL_TO_L = 3.785411784;

const DISCLAIMER =
  'Illustrative Omni global averages (converted to metric). Individual diets and supply chains vary widely.';

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Omni vegan footprint: days × per-day avoided impacts (metric display). */
export function calculateVeganFootprint(days: number): VeganFootprintResult {
  const animalLives = days * OMNI_PER_DAY.animals;
  const co2Kg = days * OMNI_PER_DAY.co2Lb * LB_TO_KG;
  const forestM2 = days * OMNI_PER_DAY.forestSqFt * SQFT_TO_M2;
  const grainKg = days * OMNI_PER_DAY.grainPounds * LB_TO_KG;
  const waterL = days * OMNI_PER_DAY.waterGallons * GAL_TO_L;

  return {
    animalLives: round2(animalLives),
    co2Kg: round2(co2Kg),
    forestM2: round2(forestM2),
    grainKg: round2(grainKg),
    waterL: round2(waterL),
    interpretation: `Over ${days} vegan day(s): ~${round2(animalLives)} animal lives, ~${round2(co2Kg)} kg CO₂, ~${round2(waterL)} L water (Omni averages).`,
    disclaimer: DISCLAIMER,
  };
}
