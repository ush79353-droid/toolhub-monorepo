/**
 * Week Calculator — exclusive elapsed calendar days → complete weeks + remainder.
 * ISO week-number utilities are separate from elapsed-week math.
 */

export const MODEL_NOTE =
  'Elapsed days = calendar-date difference with the starting day excluded (Jan 1→Jan 8 = 7 days). Complete weeks = ⌊D/7⌋; remaining days = D mod 7. Dates use UTC calendar fields (no DST off-by-one). ISO week numbers (Monday-based, week 1 contains Jan 4) are labeled separately and are not the same as elapsed weeks.';

export const DISCLAIMER =
  'Educational calendar helper only—not payroll, contract, or legal date advice.';

export interface WeekCalculatorInput {
  startingDate: string;
  endingDate: string;
}

export interface WeekCalculatorResult {
  totalDays: number;
  completeWeeks: number;
  remainingDays: number;
  formattedResult: string;
  primaryLabel: string;
  secondaryLines: string[];
  startLabel: string;
  endLabel: string;
  startIsoWeek: string;
  endIsoWeek: string;
  modelNote: string;
  disclaimer: string;
}

export interface ISOWeekResult {
  weekNumber: number;
  weekYear: number;
  weekStart: string;
  weekEnd: string;
}

export type WeekFieldErrors = {
  form?: string;
  startingDate?: string;
  endingDate?: string;
};

/** Fixture B: 2026-01-01 → 2026-01-24 = 23 days = 3w 2d */
export function createEmptyInput(): WeekCalculatorInput {
  return {
    startingDate: '2026-01-01',
    endingDate: '2026-01-24',
  };
}

export function createBlankInput(): WeekCalculatorInput {
  return {
    startingDate: '',
    endingDate: '',
  };
}
