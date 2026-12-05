/**
 * Month Calculator / Month Counter — calendar months between two dates.
 * Uses exact calendar arithmetic (not fixed 30-day months).
 */

export const MODEL_NOTE =
  'Complete months and remaining days use calendar arithmetic (same month-end borrowing as Omega age/date tools). Calendar-month index difference counts year×12 + month without day remainder. Reverse ranges keep your dates and mark that the end is before the start. Leap years follow Gregorian rules.';

export const DISCLAIMER =
  'Educational calendar helper only—not legal, contractual, or payroll advice.';

export interface MonthInput {
  startDate: string;
  endDate: string;
}

export interface MonthCalculationResult {
  totalMonths: number;
  completeMonths: number;
  remainingDays: number;
  totalCalendarMonths: number;
  isReverse: boolean;
  startDate: string;
  endDate: string;
  startLabel: string;
  endLabel: string;
  primaryLabel: string;
  secondaryLines: string[];
  modelNote: string;
  disclaimer: string;
}

export type MonthFieldErrors = {
  form?: string;
  startDate?: string;
  endDate?: string;
};

export function localTodayIso(): string {
  const n = new Date();
  const y = n.getFullYear();
  const m = String(n.getMonth() + 1).padStart(2, '0');
  const d = String(n.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(): MonthInput {
  return {
    startDate: '',
    endDate: '',
  };
}

export function createBlankInput(): MonthInput {
  return createEmptyInput();
}
