/**
 * Baby's milk intake — educational mL/kg/day × weight.
 *
 * Published age-table factors (mL/kg/day):
 * Newborn 60, <1 month 180, 1–3 months 150, 3–6 months 120,
 * 6–9 months 100, 9–12 months 90.
 *
 * Omni's worked example (2 months, 4 kg → 480 mL) conflicts with the
 * 1–3 month row (150 × 4 = 600). This engine follows the published
 * table factors, not that example.
 *
 * Volume per feed = daily volume / positive feed count.
 * Fixture: 600 mL / 8 feeds → 75 mL per feed.
 */

import type {
  BabysMilkIntakeInput,
  BabysMilkIntakeResult,
  MilkAgeBand,
} from './types';

export const SOURCE_NOTE =
  'Educational age-band mL/kg/day table (Newborn 60; <1 mo 180; 1–3 150; 3–6 120; 6–9 100; 9–12 90). Omni worked example conflict noted — table factors win. Not a prescription.';

export const DISCLAIMER =
  'Approximate educational guide only — feed responsively and follow pediatric advice.';

export const RATE_BY_BAND: Record<MilkAgeBand, number> = {
  newborn: 60,
  under1month: 180,
  months1to3: 150,
  months3to6: 120,
  months6to9: 100,
  months9to12: 90,
};

export function weightToKg(weight: number, unit: 'kg' | 'lb'): number {
  return unit === 'kg' ? weight : weight * 0.45359237;
}

export function calculateBabysMilkIntake(
  input: BabysMilkIntakeInput,
  weightKg: number,
  feedings: number | null,
): BabysMilkIntakeResult {
  const rate = RATE_BY_BAND[input.ageBand];
  const dailyMl = round1(rate * weightKg);
  const perFeedMl =
    feedings != null && feedings > 0 ? round1(dailyMl / feedings) : null;

  return {
    dailyMl,
    perFeedMl,
    rateMlPerKg: rate,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}
