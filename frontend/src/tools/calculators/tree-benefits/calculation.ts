import { getBiomassKg } from './presets';
import type { TreeBenefitsResult } from './types';

const DISCLAIMER =
  'Illustrative Omni urban-tree factors. Species, climate, and site conditions change real benefits — not an offset guarantee.';

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function calculateTreeBenefits(nums: {
  treeType: number;
  circumferenceCm: number;
  treeNumber: number;
  timeYears: number;
}): TreeBenefitsResult {
  const diameterCm = nums.circumferenceCm / Math.PI;
  const biomass = getBiomassKg(diameterCm, nums.treeType);
  const carbonKg = 0.5 * biomass * nums.treeNumber * nums.timeYears;
  const oxygenKg = carbonKg * (32 / 12);
  const waterL = nums.treeNumber * 450 * nums.timeYears;
  const airConditionerHours = nums.treeNumber * 20 * nums.timeYears;
  const moneyUsd = nums.treeNumber * nums.timeYears * 23.56;
  const planeDistanceKm = (carbonKg / 90) * 1000;
  const peopleDailyOxygen = oxygenKg / 0.84;

  return {
    diameterCm: round2(diameterCm),
    carbonKg: round2(carbonKg),
    oxygenKg: round2(oxygenKg),
    waterL: round2(waterL),
    airConditionerHours: round2(airConditionerHours),
    moneyUsd: round2(moneyUsd),
    planeDistanceKm: round2(planeDistanceKm),
    peopleDailyOxygen: round2(peopleDailyOxygen),
    interpretation: `About ${round2(carbonKg)} kg carbon stored/sequestered equivalent over the period (Omni model).`,
    disclaimer: DISCLAIMER,
  };
}
