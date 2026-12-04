/**
 * 60 Day Calculator — duration forward/reverse/difference with include-end counting.
 * UTC civil-date arithmetic. Empty dates do not fabricate results.
 */

export type TimeUnit = 'days' | 'weeks' | 'months' | 'years';
export type EditFocus = 'from' | 'to' | 'amount' | 'both';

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
  'Exclusive end: elapsed days = To − From. Inclusive end adds 1 so both endpoints count. Forward exclusive adds N calendar days; inclusive adds N−1. When both dates are entered, the calculator reports the span difference and whether it matches the selected duration—neither date is overwritten.';

export const DISCLAIMER =
  'Educational calendar helper only—not legal deadline, medical, or contractual advice. Official waiting periods may use different counting rules.';

export interface SixtyDayInput {
  amount: string;
  unit: TimeUnit;
  fromDate: string;
  toDate: string;
  includeEndDate: boolean;
  lastEdited: EditFocus;
}

export interface SixtyDayResult {
  startDate: string;
  endDate: string;
  amount: number;
  unit: TimeUnit;
  includeEndDate: boolean;
  calculationMode: 'forward' | 'reverse' | 'difference';
  resultDate: string;
  resultLong: string;
  resultHeadline: string;
  appliedDayOffset: number | null;
  totalCalendarDays: number;
  exclusiveDays: number;
  inclusiveDays: number;
  matchesSelectedDuration: boolean | null;
  modelNote: string;
  disclaimer: string;
}

export type SixtyDayFieldErrors = {
  form?: string;
  amount?: string;
  fromDate?: string;
  toDate?: string;
};

export const EXAMPLES = [
  {
    id: 'ex-forward',
    label: '60 Days from July 1, 2025',
    fromDate: '2025-07-01',
    toDate: '',
    amount: '60',
    unit: 'days' as TimeUnit,
    lastEdited: 'from' as EditFocus,
    expectedTo: '2025-08-30',
  },
  {
    id: 'ex-reverse',
    label: '60 Days before August 30, 2025',
    fromDate: '',
    toDate: '2025-08-30',
    amount: '60',
    unit: 'days' as TimeUnit,
    lastEdited: 'to' as EditFocus,
    expectedFrom: '2025-07-01',
  },
] as const;

export function createEmptyInput(): SixtyDayInput {
  return {
    amount: '60',
    unit: 'days',
    fromDate: '',
    toDate: '',
    includeEndDate: false,
    lastEdited: 'from',
  };
}

export function createBlankInput(): SixtyDayInput {
  return createEmptyInput();
}
