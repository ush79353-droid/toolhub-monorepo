/**
 * Birthday Calculator — exact age, next birthday, optional birth-time precision.
 * Feb 29 birthdays observe February 28 in non-leap years (Birthday Calculator policy).
 */

export type AgeUnit =
  | 'years-months-days'
  | 'years'
  | 'months'
  | 'weeks'
  | 'days'
  | 'hours'
  | 'minutes'
  | 'seconds';

export const AGE_UNIT_OPTIONS: readonly { value: AgeUnit; label: string }[] = [
  { value: 'years-months-days', label: 'Years / months / days' },
  { value: 'years', label: 'Years' },
  { value: 'months', label: 'Months' },
  { value: 'weeks', label: 'Weeks' },
  { value: 'days', label: 'Days' },
  { value: 'hours', label: 'Hours' },
  { value: 'minutes', label: 'Minutes' },
  { value: 'seconds', label: 'Seconds' },
];

export const MODEL_NOTE =
  'Exact age uses calendar years/months/days (shared Age Calculator arithmetic). Total weeks/days use date-only UTC day counts; without time precision, hours/minutes/seconds = days×24/1440/86400. With time precision, elapsed totals use local birth time vs local noon on the as-of date (or the current local clock when as-of is today). Feb 29 birthdays are observed on February 28 in non-leap years.';

export const DISCLAIMER =
  'Educational birthday and chronological age tool only—not legal age verification or medical advice.';

export interface BirthdayInput {
  birthDate: string;
  referenceDate: string;
  birthTime: string;
  includeTime: boolean;
  outputUnit: AgeUnit;
  detailsOpen: boolean;
}

export interface BirthdayResult {
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  totalWeeks: number;
  weekRemainderDays: number;
  totalDays: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
  primaryLabel: string;
  birthDateLabel: string;
  referenceDateLabel: string;
  weekdayOfBirth: string;
  nextBirthdayIso: string;
  nextBirthdayLabel: string;
  nextBirthdayWeekday: string;
  daysUntilNextBirthday: number;
  monthsUntilNextBirthday: number;
  daysPartUntilNextBirthday: number;
  countdownLabel: string;
  ageTurning: number;
  isBirthdayToday: boolean;
  includeTime: boolean;
  outputUnit: AgeUnit;
  timePrecisionNote: string;
  modelNote: string;
  disclaimer: string;
}

export type BirthdayFieldErrors = {
  birthDate?: string;
  referenceDate?: string;
  birthTime?: string;
  form?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(
  referenceDate = localTodayIso()
): BirthdayInput {
  return {
    birthDate: '2000-01-15',
    referenceDate,
    birthTime: '09:30',
    includeTime: false,
    outputUnit: 'years-months-days',
    detailsOpen: true,
  };
}

export function createBlankInput(
  referenceDate = localTodayIso()
): BirthdayInput {
  return {
    birthDate: '',
    referenceDate,
    birthTime: '',
    includeTime: false,
    outputUnit: 'years-months-days',
    detailsOpen: true,
  };
}
