/**
 * Age in Seconds Calculator — elapsed calendar days × 86,400 from DOB to a reference date.
 * Reuses Age Calculator UTC date-only arithmetic. Birth date is day zero.
 */

export const MODEL_NOTE =
  'Total seconds = exclusive elapsed calendar days × 86,400 (UTC date-only; same dates → 0). Minutes/hours/days/weeks derive from that second total. Calendar Y/M/D uses Age Calculator borrow rules. Approx. years/months use mean Gregorian seconds and are labelled approximate. Not a birth-time or DST wall-clock span.';

export const DISCLAIMER =
  'Educational calendar helper only—not legal age verification or medical advice.';

/** Mean Gregorian year in seconds (365.2425 × 86,400). */
export const AVG_GREGORIAN_YEAR_SECONDS = 31_556_952;

/** Mean Gregorian month in seconds (AVG_GREGORIAN_YEAR_SECONDS / 12). */
export const AVG_GREGORIAN_MONTH_SECONDS = 2_629_746;

export interface AgeInSecondsInput {
  dateOfBirth: string;
  currentDate: string;
}

export interface AgeInSecondsResult {
  totalDays: number;
  totalSeconds: number;
  totalMilliseconds: number;
  totalMinutes: number;
  totalHours: number;
  totalWeeks: number;
  weekRemainderDays: number;
  approxMonths: number;
  approxYears: number;
  completedYears: number;
  remainingMonths: number;
  remainingDays: number;
  totalMonths: number;
  birthDateLabel: string;
  currentDateLabel: string;
  exactAgeLabel: string;
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type AgeInSecondsFieldErrors = {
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
): AgeInSecondsInput {
  return {
    dateOfBirth: '',
    currentDate,
  };
}

export function createBlankInput(
  currentDate = localTodayIso()
): AgeInSecondsInput {
  return {
    dateOfBirth: '',
    currentDate,
  };
}
