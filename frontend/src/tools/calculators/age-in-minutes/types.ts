/**
 * Age in Minutes Calculator — elapsed calendar days × 1440 from DOB to a reference date.
 * Reuses Age Calculator UTC date-only arithmetic. Birth date is day zero.
 */

export const MODEL_NOTE =
  'Total minutes = exclusive elapsed calendar days × 1,440 (UTC date-only; same dates → 0). Hours = minutes÷60; seconds = minutes×60. Calendar Y/M/D uses the shared Age Calculator borrow rules. Not a birth-time or DST wall-clock span.';

export const DISCLAIMER =
  'Educational calendar helper only—not legal age verification or medical advice.';

export interface AgeInMinutesInput {
  dateOfBirth: string;
  currentDate: string;
}

export interface AgeInMinutesResult {
  totalDays: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
  totalWeeks: number;
  remainingDays: number;
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  birthDateLabel: string;
  currentDateLabel: string;
  exactAgeLabel: string;
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type AgeInMinutesFieldErrors = {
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
): AgeInMinutesInput {
  return {
    dateOfBirth: '',
    currentDate,
  };
}

export function createBlankInput(
  currentDate = localTodayIso()
): AgeInMinutesInput {
  return {
    dateOfBirth: '',
    currentDate,
  };
}
