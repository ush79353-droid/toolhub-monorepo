import {
  calculateExactAge,
  calculateTotalDays,
  calculateTotalHours,
  calculateTotalMinutes,
  calculateTotalWeeks,
  compareCalendarDates,
  formatExactAge,
  formatLongDate,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import {
  subtractDays,
  subtractMonths,
  subtractWeeks,
  subtractYears,
} from '../calendar/calculation';
import type {
  AgeUnit,
  DateOfBirthResult,
  ExactAgeParts,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  isValidDate,
  formatLongDate,
  parseDateOnly,
  compareCalendarDates,
  calculateExactAge,
  calculateTotalDays,
  formatExactAge,
};

/** Mean Gregorian lengths for fractional year/month remainders. */
export const MEAN_YEAR_DAYS = 365.2425;
export const MEAN_MONTH_DAYS = 30.436875;

export const MAX_YEARS = 200;
export const MAX_MONTHS = 2400;
export const MAX_WEEKS = 11000;
export const MAX_DAYS = 80000;

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

export function unitLabel(unit: AgeUnit, n: number): string {
  if (unit === 'years') return n === 1 ? '1 year' : `${n} years`;
  if (unit === 'months') return n === 1 ? '1 month' : `${n} months`;
  if (unit === 'weeks') return n === 1 ? '1 week' : `${n} weeks`;
  return n === 1 ? '1 day' : `${n} days`;
}

/**
 * Subtract years → months → days (brief / FAQ order).
 * Month-end clamp via shared calendar helpers.
 */
export function estimateDateOfBirthFromYearsMonthsDays(
  referenceIso: string,
  years: number,
  months: number,
  days: number
): string {
  let cur = subtractYears(referenceIso, years);
  cur = subtractMonths(cur, months);
  cur = subtractDays(cur, days);
  return cur;
}

/**
 * Subtract a single-unit age from the reference date.
 * Whole years/months use calendar clamp; fractional remainder → rounded days.
 * Weeks/days use calendar day arithmetic (weeks = ×7).
 */
export function estimateDateOfBirth(
  referenceIso: string,
  age: number,
  ageUnit: AgeUnit
): string {
  if (ageUnit === 'days') {
    return subtractDays(referenceIso, Math.round(age));
  }

  if (ageUnit === 'weeks') {
    const whole = Math.floor(age);
    const frac = age - whole;
    let cur = subtractWeeks(referenceIso, whole);
    if (frac > 0) {
      cur = subtractDays(cur, Math.round(frac * 7));
    }
    return cur;
  }

  if (ageUnit === 'months') {
    const whole = Math.floor(age);
    const frac = age - whole;
    let cur = subtractMonths(referenceIso, whole);
    if (frac > 0) {
      cur = subtractDays(cur, Math.round(frac * MEAN_MONTH_DAYS));
    }
    return cur;
  }

  const whole = Math.floor(age);
  const frac = age - whole;
  let cur = subtractYears(referenceIso, whole);
  if (frac > 0) {
    cur = subtractDays(cur, Math.round(frac * MEAN_YEAR_DAYS));
  }
  return cur;
}

export function calculateAgeFromDateOfBirth(
  dateOfBirthIso: string,
  referenceIso: string,
  countHoursAndMinutes: boolean
): DateOfBirthResult {
  const exactAge = calculateExactAge(dateOfBirthIso, referenceIso);
  const totalDays = calculateTotalDays(dateOfBirthIso, referenceIso, false);
  const { weeks, remainderDays } = calculateTotalWeeks(totalDays);
  const formattedAge = formatExactAge(exactAge);

  return {
    mode: 'age',
    exactAge,
    formattedAge,
    totalDays,
    totalWeeks: weeks,
    weekRemainderDays: remainderDays,
    totalHours: countHoursAndMinutes ? calculateTotalHours(totalDays) : null,
    totalMinutes: countHoursAndMinutes
      ? calculateTotalMinutes(totalDays)
      : null,
    countHoursAndMinutes,
    referenceDateIso: referenceIso,
    referenceDateLabel: formatLongDate(referenceIso),
    dateOfBirthIso,
    dateOfBirthLabel: formatLongDate(dateOfBirthIso),
    estimatedDateOfBirthIso: null,
    estimatedDateOfBirthLabel: null,
    ageValue: null,
    ageUnit: null,
    ageLabel: null,
    isEstimated: false,
    primaryLabel: formattedAge,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function calculateEstimatedDateOfBirth(
  referenceIso: string,
  age: number,
  ageUnit: AgeUnit,
  countHoursAndMinutes: boolean
): DateOfBirthResult {
  const estimatedIso = estimateDateOfBirth(referenceIso, age, ageUnit);
  const exactAge = calculateExactAge(estimatedIso, referenceIso);
  const totalDays = calculateTotalDays(estimatedIso, referenceIso, false);
  const { weeks, remainderDays } = calculateTotalWeeks(totalDays);
  const formattedAge = formatExactAge(exactAge);
  const isEstimated = ageUnit === 'years' || ageUnit === 'months';
  const ageLbl = unitLabel(ageUnit, age);
  const primaryLabel = isEstimated
    ? `Estimated DOB: ${formatLongDate(estimatedIso)}`
    : formatLongDate(estimatedIso);

  return {
    mode: 'birth-date-estimate',
    exactAge,
    formattedAge,
    totalDays,
    totalWeeks: weeks,
    weekRemainderDays: remainderDays,
    totalHours: countHoursAndMinutes ? calculateTotalHours(totalDays) : null,
    totalMinutes: countHoursAndMinutes
      ? calculateTotalMinutes(totalDays)
      : null,
    countHoursAndMinutes,
    referenceDateIso: referenceIso,
    referenceDateLabel: formatLongDate(referenceIso),
    dateOfBirthIso: null,
    dateOfBirthLabel: null,
    estimatedDateOfBirthIso: estimatedIso,
    estimatedDateOfBirthLabel: formatLongDate(estimatedIso),
    ageValue: age,
    ageUnit,
    ageLabel: ageLbl,
    isEstimated,
    primaryLabel,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DateOfBirthResult,
  pageUrl: string
): string {
  const lines = [
    'Date of Birth Calculator — Omega Calculators',
    '',
    `On: ${result.referenceDateLabel}`,
  ];

  if (result.mode === 'age' && result.dateOfBirthLabel) {
    lines.push(`Date of birth: ${result.dateOfBirthLabel}`);
    lines.push(`Your age: ${result.formattedAge}`);
  } else if (result.estimatedDateOfBirthLabel) {
    lines.push(`Age supplied: ${result.ageLabel}`);
    lines.push(
      `${result.isEstimated ? 'Estimated' : 'Calculated'} date of birth: ${result.estimatedDateOfBirthLabel}`
    );
    lines.push(`Age implied by estimate: ${result.formattedAge}`);
  }

  lines.push(`Total days: ${result.totalDays.toLocaleString('en-US')}`);
  lines.push(
    `Total weeks: ${result.totalWeeks.toLocaleString('en-US')}` +
      (result.weekRemainderDays
        ? ` (+ ${result.weekRemainderDays} day${result.weekRemainderDays === 1 ? '' : 's'})`
        : '')
  );

  if (result.countHoursAndMinutes) {
    lines.push(
      `Total hours: ${result.totalHours?.toLocaleString('en-US') ?? '—'}`
    );
    lines.push(
      `Total minutes: ${result.totalMinutes?.toLocaleString('en-US') ?? '—'}`
    );
  }

  lines.push('', result.modelNote, result.disclaimer, '', pageUrl);
  return lines.join('\n');
}

/** Exported for tests — empty ExactAge helper. */
export function emptyExactAge(): ExactAgeParts {
  return { years: 0, months: 0, days: 0 };
}
