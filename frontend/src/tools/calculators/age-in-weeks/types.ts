/**
 * Age in Weeks Calculator — elapsed calendar days / 7 from DOB to a reference date.
 * Reuses Age Calculator UTC date-only arithmetic. Birth date is day zero.
 */

export const MODEL_NOTE =
  'Decimal weeks = exclusive elapsed calendar days ÷ 7 (UTC date-only; same dates → 0). Completed weeks = floor(days÷7); remaining days = days%7. Calendar Y/M/D uses Age Calculator borrow rules. Approx. months = weeks÷4.345 (labelled approximate). Not a birth-time or DST wall-clock span.';

export const DISCLAIMER =
  'Educational calendar helper only—not legal age verification, pediatric, or pregnancy medical advice.';

/** Approximate Gregorian weeks per average month (365.2425 / 12 / 7). */
export const APPROX_WEEKS_PER_MONTH = 4.345;

export interface AgeInWeeksInput {
  dateOfBirth: string;
  currentDate: string;
}

export interface AgeInWeeksResult {
  totalDays: number;
  decimalWeeks: number;
  completedWeeks: number;
  remainingDays: number;
  totalMonths: number;
  completedYears: number;
  remainingMonths: number;
  remainingDaysInAge: number;
  approxMonths: number;
  birthDateLabel: string;
  currentDateLabel: string;
  exactAgeLabel: string;
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type AgeInWeeksFieldErrors = {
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
): AgeInWeeksInput {
  return {
    dateOfBirth: '',
    currentDate,
  };
}

export function createBlankInput(
  currentDate = localTodayIso()
): AgeInWeeksInput {
  return {
    dateOfBirth: '',
    currentDate,
  };
}
