/**
 * How Many Days Have I Been Alive — DOB → as-of date exclusive calendar days.
 * Reuses Age / Days Old UTC calendar-day arithmetic.
 */

export const MODEL_NOTE =
  'Days alive = exclusive UTC calendar-day span (Calculate age on − Date of birth). Same day → 0. Leap days are included automatically. Weeks = floor(days÷7); years/months via exact-age calendar borrow.';

export const DISCLAIMER =
  'Educational calendar helper only—not legal age verification or medical advice.';

export interface DaysAliveInput {
  dateOfBirth: string;
  calculateOn: string;
}

export interface DaysAliveResult {
  totalDays: number;
  completeWeeks: number;
  remainingDays: number;
  calendarYears: number;
  calendarMonths: number;
  calendarDaysRemainder: number;
  totalMonths: number;
  primaryLabel: string;
  exactAgeLabel: string;
  birthDateLabel: string;
  calculateOnLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type DaysAliveFieldErrors = {
  form?: string;
  dateOfBirth?: string;
  calculateOn?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(
  calculateOn = localTodayIso()
): DaysAliveInput {
  return {
    dateOfBirth: '',
    calculateOn,
  };
}

export function createBlankInput(): DaysAliveInput {
  return {
    dateOfBirth: '',
    calculateOn: '',
  };
}
