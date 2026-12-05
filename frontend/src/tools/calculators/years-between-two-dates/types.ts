/**
 * Years Between Two Dates — decimal years via calendar days ÷ 365.25.
 * Include end date uses inclusive day count (same as Working Days).
 */

export const AVERAGE_GREGORIAN_YEAR_DAYS = 365.25;

export const MODEL_NOTE =
  'Decimal years = total calendar days ÷ 365.25 (average Gregorian year). Completed calendar years use Omega exact-age borrow and are shown separately. Include end date counts the ending calendar day in the day total before converting. Reverse ranges (To before From) are rejected.';

export const DISCLAIMER =
  'Educational date helper only—not legal, contractual, or actuarial advice. Decimal years are not the same as completed birthday years.';

export interface YearsBetweenTwoDatesInput {
  fromDate: string;
  toDate: string;
  includeEndDate: boolean;
  otherUnitsOpen: boolean;
}

export interface YearsBetweenTwoDatesResult {
  totalDays: number;
  decimalYears: number;
  completedYears: number;
  completedMonths: number;
  remainingDaysAfterAge: number;
  totalMonthsApprox: number;
  totalWeeks: number;
  remainingDaysAfterWeeks: number;
  totalHours: number;
  includeEndDate: boolean;
  fromDateIso: string;
  toDateIso: string;
  fromLabel: string;
  toLabel: string;
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type YearsBetweenTwoDatesFieldErrors = {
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
): YearsBetweenTwoDatesInput {
  return {
    fromDate,
    toDate: '',
    includeEndDate: false,
    otherUnitsOpen: false,
  };
}

export function createBlankInput(): YearsBetweenTwoDatesInput {
  return {
    fromDate: '',
    toDate: '',
    includeEndDate: false,
    otherUnitsOpen: false,
  };
}
