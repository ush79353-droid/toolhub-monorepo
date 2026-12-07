/**
 * Farm animal mortality from stock records (Omni).
 * deaths = opening + newborns − sold − closing
 * mortality% = deaths / (opening + newborns) × 100
 * cumulative = deaths / closing
 * case% = diseaseDeaths / diseaseCases × 100
 * Source: https://www.omnicalculator.com/biology/animal-mortality-rate
 */

import type { AnimalMortalityRateResult } from './types';

export const SOURCE_NOTE =
  'Omni animal mortality: deaths from stock balance; rate vs available stock; cumulative = deaths/closing; case fatality %.';

export const DISCLAIMER =
  'Herd-record estimate only. Record quality and time window drive accuracy; not a veterinary diagnosis.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateAnimalMortalityRate(input: {
  openingStock: number;
  newborns: number;
  animalsSold: number;
  closingStock: number;
  diseaseCases?: number | null;
  diseaseDeaths?: number | null;
}): AnimalMortalityRateResult {
  const { openingStock, newborns, animalsSold, closingStock } = input;
  for (const [label, value] of [
    ['Opening stock', openingStock],
    ['Newborns', newborns],
    ['Animals sold', animalsSold],
    ['Closing stock', closingStock],
  ] as const) {
    if (!(value >= 0) || !Number.isFinite(value) || !Number.isInteger(value)) {
      throw new Error(`${label} must be a non-negative whole number.`);
    }
  }

  const availableStock = openingStock + newborns;
  const deaths = availableStock - animalsSold - closingStock;
  if (deaths < 0) {
    throw new Error(
      'Closing stock and sales exceed available stock — check counts.',
    );
  }
  if (!(availableStock > 0)) {
    throw new Error('Available stock (opening + newborns) must be positive.');
  }

  const mortalityRatePercent = (deaths / availableStock) * 100;
  const cumulativeMortality =
    closingStock > 0 ? deaths / closingStock : null;

  let caseMortalityPercent: number | null = null;
  const cases = input.diseaseCases;
  const dDeaths = input.diseaseDeaths;
  if (
    cases != null &&
    dDeaths != null &&
    Number.isFinite(cases) &&
    Number.isFinite(dDeaths)
  ) {
    if (!(cases >= 0) || !Number.isInteger(cases)) {
      throw new Error('Disease cases must be a non-negative whole number.');
    }
    if (!(dDeaths >= 0) || !Number.isInteger(dDeaths)) {
      throw new Error(
        'Deaths from disease must be a non-negative whole number.',
      );
    }
    if (dDeaths > cases) {
      throw new Error('Disease deaths cannot exceed disease cases.');
    }
    if (cases > 0) {
      caseMortalityPercent = (dDeaths / cases) * 100;
    }
  }

  const interpretation = `Deaths ${deaths}; mortality ${round(mortalityRatePercent, 4)}% of available stock${
    cumulativeMortality != null
      ? `; cumulative ${round(cumulativeMortality, 6)}`
      : ''
  }.`;

  return {
    availableStock,
    deaths,
    mortalityRatePercent: round(mortalityRatePercent, 6),
    cumulativeMortality:
      cumulativeMortality == null ? null : round(cumulativeMortality, 8),
    caseMortalityPercent:
      caseMortalityPercent == null ? null : round(caseMortalityPercent, 6),
    interpretation,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
