import type { PlasticFootprintResult } from './types';

/** Omni average lifetime horizon (years). */
export const LIFETIME_YEARS = 75;

/** Omni item masses (grams each). */
export const ITEM_GRAMS = {
  petBottles: 36,
  bags: 8,
  foodWrappers: 15,
  straws: 0.5,
  takeAwayBox: 32,
  takeAwayCup: 20,
  cottonSwabs: 1,
  yogurt: 15,
  refill: 17,
  bathBottles: 80,
  toothbrush: 20,
  toothpaste: 15,
  detergent: 120,
  cutlery: 4,
  plates: 24,
} as const;

const DAYS_PER_YEAR = 365.25;

const DISCLAIMER =
  'Only common plastic items are counted — your actual footprint may be higher. Masses are Omni’s average factors, not product-specific weigh-ins.';

export interface PlasticFootprintNums {
  petBottlesPerWeek: number;
  bagsPerWeek: number;
  foodWrappersPerWeek: number;
  yogurtPerWeek: number;
  cottonSwabsPerWeek: number;
  detergentPerHalfYear: number;
  bathBottlesPerHalfYear: number;
  refillPerHalfYear: number;
  toothbrushesPerYear: number;
  toothpastePerYear: number;
  takeAwayBoxPerWeek: number;
  takeAwayCupPerWeek: number;
  strawsPerMonth: number;
  cutleryPerMonth: number;
  platesPerMonth: number;
  otherKgPerYear: number;
}

function perDayFromWeek(n: number): number {
  return n / 7;
}

function perDayFromMonth(n: number): number {
  return (n * 12) / DAYS_PER_YEAR;
}

function perDayFromHalfYear(n: number): number {
  return (n * 2) / DAYS_PER_YEAR;
}

function perDayFromYear(n: number): number {
  return n / DAYS_PER_YEAR;
}

function round3(n: number): number {
  return Math.round(n * 1000) / 1000;
}

/**
 * Omni Plastic Footprint: convert UI frequencies → per-day, then
 * grams/year = 365.25 × Σ(count/day × g) + other_kg×1000.
 */
export function calculatePlasticFootprint(
  n: PlasticFootprintNums,
): PlasticFootprintResult {
  const dailyGramRate =
    perDayFromWeek(n.petBottlesPerWeek) * ITEM_GRAMS.petBottles +
    perDayFromWeek(n.bagsPerWeek) * ITEM_GRAMS.bags +
    perDayFromWeek(n.foodWrappersPerWeek) * ITEM_GRAMS.foodWrappers +
    perDayFromWeek(n.yogurtPerWeek) * ITEM_GRAMS.yogurt +
    perDayFromWeek(n.cottonSwabsPerWeek) * ITEM_GRAMS.cottonSwabs +
    perDayFromHalfYear(n.detergentPerHalfYear) * ITEM_GRAMS.detergent +
    perDayFromHalfYear(n.bathBottlesPerHalfYear) * ITEM_GRAMS.bathBottles +
    perDayFromHalfYear(n.refillPerHalfYear) * ITEM_GRAMS.refill +
    perDayFromYear(n.toothbrushesPerYear) * ITEM_GRAMS.toothbrush +
    perDayFromYear(n.toothpastePerYear) * ITEM_GRAMS.toothpaste +
    perDayFromWeek(n.takeAwayBoxPerWeek) * ITEM_GRAMS.takeAwayBox +
    perDayFromWeek(n.takeAwayCupPerWeek) * ITEM_GRAMS.takeAwayCup +
    perDayFromMonth(n.strawsPerMonth) * ITEM_GRAMS.straws +
    perDayFromMonth(n.cutleryPerMonth) * ITEM_GRAMS.cutlery +
    perDayFromMonth(n.platesPerMonth) * ITEM_GRAMS.plates;

  const sumaGrams = DAYS_PER_YEAR * dailyGramRate + n.otherKgPerYear * 1000;
  const kgPerYear = sumaGrams / 1000;
  const lbPerYear = (sumaGrams * 2.20462262185) / 1000;
  const lifetimeKg = kgPerYear * LIFETIME_YEARS;

  return {
    kgPerYear: round3(kgPerYear),
    lbPerYear: round3(lbPerYear),
    lifetimeKg: round3(lifetimeKg),
    interpretation: `About ${round3(kgPerYear)} kg/year (~${round3(lifetimeKg)} kg over ${LIFETIME_YEARS} years).`,
    disclaimer: DISCLAIMER,
  };
}
