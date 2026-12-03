/**
 * Age Calculator — calendar age from date of birth to a calculation date.
 * Exact Y/M/D uses calendar arithmetic; totals use date-only day counts (no DST).
 * Feb 29 anniversary in non-leap years is observed on March 1.
 */

export type AgeResultFormat =
  | 'years-months-days'
  | 'years'
  | 'months'
  | 'weeks'
  | 'days'
  | 'hours'
  | 'minutes'
  | 'seconds';

export const RESULT_FORMAT_OPTIONS: readonly {
  value: AgeResultFormat;
  label: string;
}[] = [
  { value: 'years-months-days', label: 'Years / months / days' },
  { value: 'years', label: 'Years (approx decimal)' },
  { value: 'months', label: 'Completed months' },
  { value: 'weeks', label: 'Weeks' },
  { value: 'days', label: 'Days' },
  { value: 'hours', label: 'Hours' },
  { value: 'minutes', label: 'Minutes' },
  { value: 'seconds', label: 'Seconds' },
] as const;

export const MODEL_NOTE =
  'Exact age is calendar years, months, and days (not ms÷year). Total days are date-only UTC differences; hours/minutes/seconds = days×24/1440/86400 (no DST). Inclusive end date adds one day to total-day-based figures only. Feb 29 birthdays use March 1 as the observed anniversary in non-leap years. Zodiac is tropical Western and optional.';

export const DISCLAIMER =
  'Educational calendar age only—not legal age verification, medical advice, or astrology counseling.';

export interface AgeCalculatorInput {
  birthDate: string;
  calculationDate: string;
  includeEndDate: boolean;
  resultFormat: AgeResultFormat;
  detailsOpen: boolean;
}

export interface ExactAge {
  years: number;
  months: number;
  days: number;
}

export interface AgeCalculationResult {
  exactAge: ExactAge;
  totalMonths: number;
  totalDays: number;
  totalWeeks: number;
  weekRemainderDays: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
  decimalYearsApprox: number;
  birthDateLabel: string;
  calculationDateLabel: string;
  weekdayOfBirth: string;
  nextBirthdayIso: string;
  nextBirthdayLabel: string;
  nextBirthdayWeekday: string;
  daysUntilBirthday: number;
  ageOnNextBirthday: number;
  zodiacSign: string;
  primaryLabel: string;
  includeEndDate: boolean;
  resultFormat: AgeResultFormat;
  modelNote: string;
  disclaimer: string;
}

export type AgeFieldErrors = {
  birthDate?: string;
  calculationDate?: string;
  form?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Demo fixture: DOB 1998-06-15, calc date filled by caller (or today). */
export function createEmptyInput(calcDate = localTodayIso()): AgeCalculatorInput {
  return {
    birthDate: '1998-06-15',
    calculationDate: calcDate,
    includeEndDate: false,
    resultFormat: 'years-months-days',
    detailsOpen: true,
  };
}

export function createBlankInput(calcDate = localTodayIso()): AgeCalculatorInput {
  return {
    birthDate: '',
    calculationDate: calcDate,
    includeEndDate: false,
    resultFormat: 'years-months-days',
    detailsOpen: true,
  };
}
