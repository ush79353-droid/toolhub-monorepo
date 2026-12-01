/**
 * Pack-years = (cigarettes per day ÷ cigarettes per pack) × years smoked.
 * Standard pack size = 20 cigarettes.
 * Fixture: 10/day × 20 years ÷ 20 = 10 pack-years.
 */

import type { PackYearResult } from './types';

export const DEFAULT_CIGARETTES_PER_PACK = 20;

export const DISCLAIMER =
  'Educational smoking-history arithmetic. Not a diagnosis or cancer-risk model.';

export function calculatePackYears(
  cigarettesPerDay: number,
  years: number,
  cigarettesPerPack: number,
): PackYearResult {
  const packYears =
    Math.round((cigarettesPerDay / cigarettesPerPack) * years * 1000) / 1000;
  return {
    packYears,
    cigarettesPerPack,
    disclaimer: DISCLAIMER,
    formulaNote: `(cigarettes/day ÷ ${cigarettesPerPack}) × years`,
  };
}
