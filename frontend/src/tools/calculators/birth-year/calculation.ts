import {
  formatLongDate,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import { subtractDays } from '../calendar/calculation';
import type {
  BirthYearAgeUnit,
  BirthYearResult,
  BirthdateRelation,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export { isValidDate, formatLongDate, parseDateOnly };

export const MAX_YEARS = 200;
export const MAX_MONTHS = 2400;
export const MAX_DAYS = 80000;

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

export function unitLabel(unit: BirthYearAgeUnit, n: number): string {
  if (unit === 'years') return n === 1 ? '1 year' : `${n} years`;
  if (unit === 'months') return n === 1 ? '1 month' : `${n} months`;
  return n === 1 ? '1 day' : `${n} days`;
}

export function relationLabel(relation: BirthdateRelation): string {
  return relation === 'before-birthday'
    ? 'before their birthday'
    : 'on or after their birthday';
}

/**
 * Completed age in years + birthday relation → birth year.
 * before: year − age − 1; on/after: year − age.
 */
export function calculateBirthYearFromCompletedAge(
  referenceYear: number,
  age: number,
  relation: BirthdateRelation
): number {
  const completed = Math.floor(age);
  if (relation === 'before-birthday') {
    return referenceYear - completed - 1;
  }
  return referenceYear - completed;
}

export function calculateBirthYearFromMonths(
  referenceYear: number,
  ageInMonths: number,
  relation: BirthdateRelation
): number {
  const completedYears = Math.floor(ageInMonths / 12);
  return calculateBirthYearFromCompletedAge(
    referenceYear,
    completedYears,
    relation
  );
}

export function calculateBirthYearFromDays(
  referenceIso: string,
  ageInDays: number
): { birthYear: number; estimatedBirthDateIso: string } {
  const estimatedBirthDateIso = subtractDays(
    referenceIso,
    Math.round(ageInDays)
  );
  const p = parseDateOnly(estimatedBirthDateIso)!;
  return { birthYear: p.year, estimatedBirthDateIso };
}

export function calculateBirthYear(
  referenceIso: string,
  age: number,
  ageUnit: BirthYearAgeUnit,
  birthdayRelation: BirthdateRelation
): BirthYearResult {
  const parsed = parseDateOnly(referenceIso)!;
  const referenceYear = parsed.year;

  if (ageUnit === 'days') {
    const { birthYear, estimatedBirthDateIso } = calculateBirthYearFromDays(
      referenceIso,
      age
    );
    return {
      birthYear,
      referenceYear,
      referenceDateIso: referenceIso,
      referenceDateLabel: formatLongDate(referenceIso),
      ageValue: age,
      ageUnit,
      ageLabel: unitLabel(ageUnit, age),
      birthdayRelation,
      relationLabel: relationLabel(birthdayRelation),
      methodLabel:
        'Reference date minus age in days (calendar); year taken from estimated birth date',
      isApproximate: false,
      estimatedBirthDateIso,
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  let birthYear: number;
  let methodLabel: string;
  let isApproximate: boolean;

  if (ageUnit === 'months') {
    birthYear = calculateBirthYearFromMonths(
      referenceYear,
      age,
      birthdayRelation
    );
    methodLabel =
      'floor(months ÷ 12) as completed years, then birthday relation (approximate)';
    isApproximate = true;
  } else {
    birthYear = calculateBirthYearFromCompletedAge(
      referenceYear,
      age,
      birthdayRelation
    );
    methodLabel =
      birthdayRelation === 'before-birthday'
        ? 'Reference year − age − 1 (before birthday)'
        : 'Reference year − age (on or after birthday)';
    isApproximate = !Number.isInteger(age);
  }

  return {
    birthYear,
    referenceYear,
    referenceDateIso: referenceIso,
    referenceDateLabel: formatLongDate(referenceIso),
    ageValue: age,
    ageUnit,
    ageLabel: unitLabel(ageUnit, age),
    birthdayRelation,
    relationLabel: relationLabel(birthdayRelation),
    methodLabel,
    isApproximate,
    estimatedBirthDateIso: null,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: BirthYearResult,
  pageUrl: string
): string {
  return [
    'Birth Year Calculator — Omega Calculators',
    '',
    `On: ${result.referenceDateLabel}`,
    `Age: ${result.ageLabel}`,
    `Chosen date is: ${result.relationLabel}`,
    `Birth year: ${result.birthYear}`,
    `Method: ${result.methodLabel}`,
    result.estimatedBirthDateIso
      ? `Estimated birth date (days mode): ${formatLongDate(result.estimatedBirthDateIso)}`
      : null,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
