import type { TapWaterResult } from './types';

const DAYS = 365.25;

const DISCLAIMER =
  'Compares drinking-water cost only. Tap quality, filters, and bottle deposits are not included.';

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/**
 * Omni tap-water cost model (PKR):
 * daily_tap = (PKR/m³)/1000 × L/day × people
 * daily_bottle = (L/day / mL_capacity × 1000) × PKR/bottle × people
 * Annual = daily × 365.25. Multi-year savings = (daily_bottle − daily_tap) × 365.25 × years.
 */
export function calculateTapWater(nums: {
  waterLitersPerDay: number;
  peopleInHousehold: number;
  tapCostPkrPerM3: number;
  bottleCapacityMl: number;
  bottleCostPkr: number;
}): TapWaterResult {
  const dailyTap =
    (nums.tapCostPkrPerM3 / 1000) *
    nums.waterLitersPerDay *
    nums.peopleInHousehold;
  const dailyBottle =
    (nums.waterLitersPerDay / nums.bottleCapacityMl) *
    1000 *
    nums.bottleCostPkr *
    nums.peopleInHousehold;

  const tapCostPerYearPkr = dailyTap * DAYS;
  const bottledCostPerYearPkr = dailyBottle * DAYS;
  const dailyDiff = dailyBottle - dailyTap;

  const bottledMoreExpensivePct =
    dailyTap > 0 ? (dailyDiff / dailyTap) * 100 : null;

  return {
    tapCostPerYearPkr: round2(tapCostPerYearPkr),
    bottledCostPerYearPkr: round2(bottledCostPerYearPkr),
    bottledMoreExpensivePct:
      bottledMoreExpensivePct == null
        ? null
        : round2(bottledMoreExpensivePct),
    savings5y: round2(dailyDiff * DAYS * 5),
    savings10y: round2(dailyDiff * DAYS * 10),
    savings20y: round2(dailyDiff * DAYS * 20),
    // Omni JSON used ×150 for the “50 years” field — treat as typo; use 50 years.
    savings50y: round2(dailyDiff * DAYS * 50),
    interpretation:
      bottledMoreExpensivePct != null
        ? `Bottled water is about ${round2(bottledMoreExpensivePct)}% more expensive than tap for this habit.`
        : 'Enter a positive tap tariff to compare percentage markup.',
    disclaimer: DISCLAIMER,
  };
}
