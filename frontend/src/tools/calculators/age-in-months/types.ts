/**
 * Age in Months Calculator — completed calendar months via Age Calculator exact age.
 * Never divides days by 30. Birth date is month/day zero for the borrow convention.
 */

export const MODEL_NOTE =
  'Completed months = years×12 + months from Omega Age Calculator exact-age borrow (UTC date-only; month-end days borrow from shorter months). Same dates → 0. Day/hour/minute/second totals are elapsed calendar days × 1/24/1440/86400 — not calendar-month measures. Not a birth-time or DST wall-clock span.';

export const DISCLAIMER =
  'Educational calendar helper only—not legal age verification or medical advice.';

export interface AgeInMonthsInput {
  dateOfBirth: string;
  currentDate: string;
}

export interface AgeInMonthsResult {
  totalMonths: number;
  completedYears: number;
  remainingMonths: number;
  remainingDays: number;
  totalDays: number;
  totalWeeks: number;
  weekRemainderDays: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
  birthDateLabel: string;
  currentDateLabel: string;
  exactAgeLabel: string;
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type AgeInMonthsFieldErrors = {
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
): AgeInMonthsInput {
  return {
    dateOfBirth: '',
    currentDate,
  };
}

export function createBlankInput(
  currentDate = localTodayIso()
): AgeInMonthsInput {
  return {
    dateOfBirth: '',
    currentDate,
  };
}
