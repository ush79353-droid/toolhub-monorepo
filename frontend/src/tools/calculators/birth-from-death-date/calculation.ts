import {
  calculateExactAge,
  calculateTotalDays,
  compareCalendarDates,
  formatLongDate,
  isValidDate,
} from '../age/calculation';
import {
  subtractDays,
  subtractMonths,
  subtractYears,
} from '../calendar/calculation';
import type {
  AgeUnit,
  BirthFromDeathInput,
  BirthFromDeathResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  isValidDate,
  formatLongDate,
  calculateExactAge,
  calculateTotalDays,
  compareCalendarDates,
};

/** Mean Gregorian year / month lengths for fractional age remainders. */
export const MEAN_YEAR_DAYS = 365.2425;
export const MEAN_MONTH_DAYS = 30.436875;

export const MAX_YEARS = 200;
export const MAX_MONTHS = 2400;
export const MAX_DAYS = 80000;

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

export function unitLabel(unit: AgeUnit, n: number): string {
  if (unit === 'years') return n === 1 ? '1 year' : `${n} years`;
  if (unit === 'months') return n === 1 ? '1 month' : `${n} months`;
  return n === 1 ? '1 day' : `${n} days`;
}

/**
 * Subtract integer years/months/days in order: days → months → years
 * (matches article sequential convention when applied to a combined age).
 */
export function calculateBirthDateFromAgeInYearsMonthsDays(
  deathIso: string,
  years: number,
  months: number,
  days: number
): string {
  let cur = deathIso;
  cur = subtractDays(cur, days);
  cur = subtractMonths(cur, months);
  cur = subtractYears(cur, years);
  return cur;
}

export function calculateBirthDateFromAgeInDays(
  deathIso: string,
  ageInDays: number
): string {
  return subtractDays(deathIso, ageInDays);
}

export function calculateBirthDateFromAgeInMonths(
  deathIso: string,
  ageInMonths: number
): string {
  return subtractMonths(deathIso, ageInMonths);
}

export function calculateBirthDateFromAgeInYears(
  deathIso: string,
  ageInYears: number
): string {
  return subtractYears(deathIso, ageInYears);
}

/**
 * Subtract age with optional fractional remainder converted via mean lengths.
 * Whole units use calendar clamp; fractional years/months → rounded days.
 */
export function subtractAgeFromDeathDate(
  deathIso: string,
  age: number,
  unit: AgeUnit
): string {
  if (unit === 'days') {
    const whole = Math.round(age);
    return calculateBirthDateFromAgeInDays(deathIso, whole);
  }

  if (unit === 'months') {
    const whole = Math.floor(age);
    const frac = age - whole;
    let cur = calculateBirthDateFromAgeInMonths(deathIso, whole);
    if (frac > 0) {
      cur = subtractDays(cur, Math.round(frac * MEAN_MONTH_DAYS));
    }
    return cur;
  }

  // years
  const whole = Math.floor(age);
  const frac = age - whole;
  let cur = calculateBirthDateFromAgeInYears(deathIso, whole);
  if (frac > 0) {
    cur = subtractDays(cur, Math.round(frac * MEAN_YEAR_DAYS));
  }
  return cur;
}

export function calculateAgeAtDeath(birthIso: string, deathIso: string) {
  const exact = calculateExactAge(birthIso, deathIso);
  const days = calculateTotalDays(birthIso, deathIso, false);
  return { exact, days };
}

export function calculateBirthFromDeath(
  deathIso: string,
  age: number,
  ageUnit: AgeUnit
): BirthFromDeathResult {
  const birthDateIso = subtractAgeFromDeathDate(deathIso, age, ageUnit);
  const ageInDays = calculateTotalDays(birthDateIso, deathIso, false);
  const isEstimated = ageUnit === 'years' || ageUnit === 'months';

  return {
    birthDateIso,
    birthDateLabel: formatLongDate(birthDateIso),
    deathDateIso: deathIso,
    deathDateLabel: formatLongDate(deathIso),
    ageValue: age,
    ageUnit,
    ageLabel: unitLabel(ageUnit, age),
    isEstimated,
    calculationLabel: 'Death date minus age',
    ageInDays,
    ageInYearsApprox: ageInDays / MEAN_YEAR_DAYS,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: BirthFromDeathResult,
  pageUrl: string
): string {
  return [
    'Birth From Death Date Calculator — Omega Calculators',
    '',
    `Death date: ${result.deathDateLabel}`,
    `Age at death: ${result.ageLabel}`,
    `${result.isEstimated ? 'Estimated' : 'Calculated'} date of birth: ${result.birthDateLabel}`,
    `Calculation: ${result.calculationLabel}`,
    `Elapsed days (death − birth): ${result.ageInDays.toLocaleString('en-US')}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}

/** Convenience for typed input objects (engine API surface). */
export function calculateBirthDateFromDeathDate(
  input: BirthFromDeathInput & { ageNumber: number }
): BirthFromDeathResult {
  return calculateBirthFromDeath(
    input.deathDate,
    input.ageNumber,
    input.ageUnit
  );
}
