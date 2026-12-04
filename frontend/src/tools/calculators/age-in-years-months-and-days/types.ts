/**
 * Age in Years, Months, and Days — chronological Y/M/D via Age Calculator exact age.
 * Primary display is the three-part years | months | days breakdown.
 */

export const MODEL_NOTE =
  'Primary age is completed calendar years, months, and days from Omega Age Calculator exact-age borrow (UTC date-only; same dates → 0). Month-end day borrow uses the preceding month’s length. Feb 29 births follow the shared borrow convention. Decimal age = elapsed days ÷ 365.2425 (approximate only). Not a birth-time or DST wall-clock span.';

export const DISCLAIMER =
  'Educational calendar helper only—not legal age verification or medical advice.';

export const MEAN_GREGORIAN_YEAR_DAYS = 365.2425;

export interface AgeInYearsMonthsAndDaysInput {
  dateOfBirth: string;
  currentDate: string;
}

export interface AgeInYearsMonthsAndDaysResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalMonths: number;
  decimalYears: number;
  formattedAge: string;
  birthDateLabel: string;
  currentDateLabel: string;
  exactAgeLabel: string;
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type AgeInYearsMonthsAndDaysFieldErrors = {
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
): AgeInYearsMonthsAndDaysInput {
  return {
    dateOfBirth: '',
    currentDate,
  };
}

export function createBlankInput(
  currentDate = localTodayIso()
): AgeInYearsMonthsAndDaysInput {
  return {
    dateOfBirth: '',
    currentDate,
  };
}
