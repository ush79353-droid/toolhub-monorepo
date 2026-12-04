/**
 * 120 Day Calculator — add/subtract calendar duration with inclusive/exclusive counting.
 * Default duration is 120 days. UTC civil-date arithmetic (no DST off-by-one).
 */

export type TimeUnit = 'days' | 'weeks' | 'months' | 'years';
export type EditFocus = 'from' | 'to';

export const TIME_UNIT_OPTIONS: readonly {
  value: TimeUnit;
  label: string;
}[] = [
  { value: 'days', label: 'days' },
  { value: 'weeks', label: 'weeks' },
  { value: 'months', label: 'months' },
  { value: 'years', label: 'years' },
];

export const MODEL_NOTE =
  'Exclusive counting treats the From date as day 0 (add N calendar days for days/weeks). Inclusive treats From as day 1 (add N−1 days). Months and years use calendar arithmetic with end-of-month clamping; inclusive then shifts by −1 day. Reverse mode solves From from To.';

export const DISCLAIMER =
  'Educational calendar helper only—not legal deadline, pregnancy, or contractual advice. Confirm critical dates independently.';

export interface OneTwentyDayInput {
  amount: string;
  unit: TimeUnit;
  fromDate: string;
  toDate: string;
  includeStartDate: boolean;
  /** Which date field the user last edited — drives forward vs reverse. */
  lastEdited: EditFocus;
}

export interface OneTwentyDayResult {
  startDate: string;
  endDate: string;
  amount: number;
  unit: TimeUnit;
  includeStartDate: boolean;
  calculationDirection: 'forward' | 'reverse';
  resultDate: string;
  resultLong: string;
  appliedDayOffset: number | null;
  calendarDaysBetweenExclusive: number;
  modelNote: string;
  disclaimer: string;
}

export type OneTwentyDayFieldErrors = {
  form?: string;
  amount?: string;
  fromDate?: string;
  toDate?: string;
};

export function createEmptyInput(fromDate = '2026-01-01'): OneTwentyDayInput {
  return {
    amount: '120',
    unit: 'days',
    fromDate,
    toDate: '',
    includeStartDate: false,
    lastEdited: 'from',
  };
}

export function createBlankInput(): OneTwentyDayInput {
  return {
    ...createEmptyInput(''),
    amount: '',
    fromDate: '',
    toDate: '',
  };
}
