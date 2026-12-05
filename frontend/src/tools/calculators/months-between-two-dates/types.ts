/**
 * Months Between Two Dates — calendar complete months + fractional remainder.
 * Convention: M = whole + remainingDays / daysInReferenceMonth.
 * Include end date: compute on To+1 calendar day (UTC date-only).
 */

export const MODEL_NOTE =
  'Complete months use calendar exact-age borrow (same as Omega Month Calculator). Fractional months = remainingDays ÷ days in the reference month after those complete months (the month of From + whole months). Include end date advances To by one UTC calendar day before measuring. Reverse ranges (To before From) are rejected. Not an average-month (30.436875-day) model.';

export const DISCLAIMER =
  'Educational calendar helper only—not legal, contractual, or payroll advice.';

export interface MonthsBetweenTwoDatesInput {
  fromDate: string;
  toDate: string;
  includeEndDate: boolean;
}

export interface MonthsBetweenTwoDatesResult {
  totalMonths: number;
  completeMonths: number;
  remainingDays: number;
  referenceMonthDays: number;
  fractionalMonths: number;
  includeEndDate: boolean;
  effectiveToIso: string;
  fromDateIso: string;
  toDateIso: string;
  fromLabel: string;
  toLabel: string;
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type MonthsBetweenTwoDatesFieldErrors = {
  form?: string;
  fromDate?: string;
  toDate?: string;
};

export function localTodayIso(): string {
  const n = new Date();
  const y = n.getFullYear();
  const m = String(n.getMonth() + 1).padStart(2, '0');
  const d = String(n.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(
  fromDate = ''
): MonthsBetweenTwoDatesInput {
  return {
    fromDate,
    toDate: '',
    includeEndDate: false,
  };
}

export function createBlankInput(): MonthsBetweenTwoDatesInput {
  return {
    fromDate: '',
    toDate: '',
    includeEndDate: false,
  };
}
