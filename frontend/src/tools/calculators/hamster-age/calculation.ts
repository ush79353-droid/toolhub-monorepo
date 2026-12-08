/**
 * Omni Hamster Age → human years (get_age).
 * hamster_age is in months. Piecewise intermediate years, then ×12 months
 * (display years = intermediate). Caps at 36 hamster months.
 * https://www.omnicalculator.com/biology/hamster-age
 */

import type { HamsterAgeResult } from './types';

export const SOURCE_NOTE =
  'Omni get_age(months): piecewise human-year map through 36 months (≤1:×14; … ≤36:+30/12).';

export const DISCLAIMER =
  'Fun comparison only — not a veterinary lifespan or health assessment.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

/** Omni customJs get_age — returns human years (pre ×12 unit scaling). */
export function hamsterMonthsToHumanYears(hamsterAgeMonths: number): number {
  if (!(hamsterAgeMonths >= 0) || !Number.isFinite(hamsterAgeMonths)) {
    throw new Error('Hamster age must be a non-negative number.');
  }
  if (hamsterAgeMonths > 36) {
    throw new Error('Omni chart supports hamster ages up to 36 months.');
  }

  let age = 0;
  if (hamsterAgeMonths <= 1) {
    age = hamsterAgeMonths * 14;
  } else if (hamsterAgeMonths <= 2) {
    age = 14 + 6 * (hamsterAgeMonths - 1);
  } else if (hamsterAgeMonths <= 4) {
    age = 14 + (6 * hamsterAgeMonths) / 2;
  } else if (hamsterAgeMonths <= 6) {
    age = 20 + (14 * (hamsterAgeMonths - 2)) / 4;
  } else if (hamsterAgeMonths <= 12) {
    age = 34 + (24 * (hamsterAgeMonths - 6)) / 6;
  } else if (hamsterAgeMonths <= 24) {
    age = 58 + (12 * (hamsterAgeMonths - 12)) / 12;
  } else {
    age = 70 + (30 * (hamsterAgeMonths - 24)) / 12;
  }
  return age;
}

export function calculateHamsterAge(input: {
  hamsterAgeMonths: number;
}): HamsterAgeResult {
  const { hamsterAgeMonths } = input;
  const humanAgeYears = hamsterMonthsToHumanYears(hamsterAgeMonths);
  return {
    hamsterAgeMonths: round(hamsterAgeMonths, 4),
    humanAgeYears: round(humanAgeYears, 0),
    interpretation: `${round(hamsterAgeMonths, 2)} hamster months ≈ ${round(humanAgeYears, 0)} human years.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function toMonths(
  value: number,
  unit: 'months' | 'years' | 'days',
): number {
  if (unit === 'months') return value;
  if (unit === 'years') return value * 12;
  if (unit === 'days') return value / (365.25 / 12);
  throw new Error('Unsupported age unit.');
}
