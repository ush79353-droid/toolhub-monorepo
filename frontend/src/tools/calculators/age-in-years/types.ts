/**
 * Age in Years Calculator — chronological Y/M/D via Age Calculator exact age.
 * Decimal years = exclusive elapsed days ÷ 365.2425 (labelled approximate).
 */

export const MODEL_NOTE =
  'Primary age is completed calendar years/months/days from Omega Age Calculator exact-age borrow (UTC date-only; same dates → 0). Decimal age = elapsed days ÷ 365.2425 and is approximate—not a substitute for chronological age. Feb 29 birthdays follow the shared borrow/anniversary conventions. Not a birth-time or DST wall-clock span.';

export const DISCLAIMER =
  'Educational calendar helper only—not legal age verification or medical advice.';

/** Mean Gregorian year length in days. */
export const MEAN_GREGORIAN_YEAR_DAYS = 365.2425;

export interface AgeInYearsInput {
  dateOfBirth: string;
  currentDate: string;
}

export interface AgeInYearsResult {
  totalDays: number;
  totalMonths: number;
  completedYears: number;
  remainingMonths: number;
  remainingDays: number;
  decimalYears: number;
  birthDateLabel: string;
  currentDateLabel: string;
  exactAgeLabel: string;
  primaryLabel: string;
  ageLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type AgeInYearsFieldErrors = {
  form?: string;
  dateOfBirth?: string;
  currentDate?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(
  currentDate = localTodayIso()
): AgeInYearsInput {
  return {
    dateOfBirth: '',
    currentDate,
  };
}

export function createBlankInput(
  currentDate = localTodayIso()
): AgeInYearsInput {
  return {
    dateOfBirth: '',
    currentDate,
  };
}
