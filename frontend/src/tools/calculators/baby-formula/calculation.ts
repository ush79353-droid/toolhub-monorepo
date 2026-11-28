/**
 * Baby formula volume guide (educational).
 *
 * Daily ml/kg bands (NHMRC / Stanford Children's style as presented by Omni):
 * - 1–4 days: 30–60 mL/kg/day (range)
 * - 5 days to <3 months: 150 mL/kg/day
 * - 3 months to <6 months: 120 mL/kg/day
 * - 6–12 months inclusive: 100 mL/kg/day
 *
 * Feed-count midpoints from the same feeding-frequency chart; per-feed =
 * daily ÷ mid feed count (range days use both ends).
 *
 * Fixture: 2 months, 5 kg → 750 mL/day.
 */

import type { AgeUnit, BabyFormulaInput, BabyFormulaResult } from './types';

export const SOURCE_NOTE =
  'Educational bands after NHMRC Infant Feeding Guidelines / Stanford Children\'s feeding guide (as tabulated by Omni Calculator). Not a prescription.';

export const DISCLAIMER =
  'Approximate educational guide only — feed responsively and follow pediatric advice. Not medical care.';

/** Mean Gregorian month length for age conversion. */
export const DAYS_PER_MONTH = 365.25 / 12;

export function ageToDays(age: number, unit: AgeUnit): number {
  return unit === 'days' ? age : age * DAYS_PER_MONTH;
}

export function weightToKg(weight: number, unit: 'kg' | 'lb'): number {
  return unit === 'kg' ? weight : weight * 0.45359237;
}

interface RateBand {
  rateLow: number;
  rateHigh: number;
  label: string;
}

export function rateForAgeDays(ageDays: number): RateBand | null {
  if (!(ageDays >= 1) || ageDays > 12 * DAYS_PER_MONTH + 1e-9) {
    return null;
  }
  if (ageDays <= 4) {
    return { rateLow: 30, rateHigh: 60, label: '30–60 mL/kg/day (1–4 days)' };
  }
  if (ageDays < 3 * DAYS_PER_MONTH) {
    return {
      rateLow: 150,
      rateHigh: 150,
      label: '150 mL/kg/day (5 days–<3 months)',
    };
  }
  if (ageDays < 6 * DAYS_PER_MONTH) {
    return {
      rateLow: 120,
      rateHigh: 120,
      label: '120 mL/kg/day (3–<6 months)',
    };
  }
  return {
    rateLow: 100,
    rateHigh: 100,
    label: '100 mL/kg/day (6–12 months)',
  };
}

/** Midpoint feed count + display label from Omni frequency chart. */
export function feedsForAgeDays(ageDays: number): {
  mid: number;
  label: string;
} {
  const months = ageDays / DAYS_PER_MONTH;
  if (months < 1) return { mid: 10, label: '8–12 feeds/day' };
  if (months < 2) return { mid: 7, label: '6–8 feeds/day' };
  if (months < 4) return { mid: 6.5, label: '6–7 feeds/day' };
  if (months < 7) return { mid: 5.5, label: '5–6 feeds/day' };
  if (months < 10) return { mid: 4, label: '3–5 feeds/day' };
  return { mid: 3.5, label: '3–4 feeds/day' };
}

export function calculateBabyFormula(
  input: BabyFormulaInput,
): BabyFormulaResult | null {
  const age = Number(input.ageRaw);
  const weight = Number(input.weightRaw);
  if (!Number.isFinite(age) || !Number.isFinite(weight)) return null;
  if (age <= 0 || weight <= 0) return null;

  const ageDays = ageToDays(age, input.ageUnit);
  const kg = weightToKg(weight, input.weightUnit);
  const band = rateForAgeDays(ageDays);
  if (!band) return null;

  const feeds = feedsForAgeDays(ageDays);
  const low = round1(band.rateLow * kg);
  const high = round1(band.rateHigh * kg);
  const isRange = band.rateLow !== band.rateHigh;

  return {
    dailyMl: isRange ? null : low,
    dailyMlLow: isRange ? low : null,
    dailyMlHigh: isRange ? high : null,
    rateLabel: band.label,
    feedsLabel: feeds.label,
    feedsMid: feeds.mid,
    perFeedMl: isRange ? null : round1(low / feeds.mid),
    perFeedMlLow: isRange ? round1(low / feeds.mid) : null,
    perFeedMlHigh: isRange ? round1(high / feeds.mid) : null,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}
