/**
 * Reverse Time Calculator — reciprocal of occurrence rates (interval = 1/f).
 * Months/years use average Gregorian durations (same convention as Minute Calculator).
 */

export type TimeUnit =
  | 'year'
  | 'month'
  | 'week'
  | 'day'
  | 'hour'
  | 'minute'
  | 'second';

/** Seconds per unit (fixed SI for ≤ week; average Gregorian for month/year). */
export const SECONDS_PER_UNIT: Record<TimeUnit, number> = {
  second: 1,
  minute: 60,
  hour: 3_600,
  day: 86_400,
  week: 604_800,
  /** ≈ 30.436875 days = 365.2425 / 12 */
  month: 2_629_746,
  /** ≈ 365.2425 days */
  year: 31_556_952,
};

export const TIME_UNIT_FIELDS: readonly {
  unit: TimeUnit;
  label: string;
  suffix: string;
  inputKey: keyof ReverseTimeInputValues;
}[] = [
  { unit: 'year', label: 'Time per year', suffix: '/yr', inputKey: 'perYear' },
  { unit: 'month', label: 'Time per month', suffix: '/mo', inputKey: 'perMonth' },
  { unit: 'week', label: 'Time per week', suffix: '/wk', inputKey: 'perWeek' },
  { unit: 'day', label: 'Time per day', suffix: '/day', inputKey: 'perDay' },
  { unit: 'hour', label: 'Time per hour', suffix: '/hr', inputKey: 'perHour' },
  {
    unit: 'minute',
    label: 'Time per minute',
    suffix: '/min',
    inputKey: 'perMinute',
  },
  {
    unit: 'second',
    label: 'Time per second',
    suffix: '/sec',
    inputKey: 'perSecond',
  },
];

export const UNIT_LABEL: Record<TimeUnit, string> = {
  year: 'year',
  month: 'month',
  week: 'week',
  day: 'day',
  hour: 'hour',
  minute: 'minute',
  second: 'second',
};

export const MODEL_NOTE =
  'Each field is an occurrence frequency (events per that unit). The reverse-time result is the interval between events: T = 1/f in the same unit. Cross-unit equivalents convert via seconds. Months and years use average Gregorian lengths (year ≈ 365.2425 days; month = year/12 ≈ 30.436875 days)—not exact calendar months.';

export const DISCLAIMER =
  'Educational frequency ↔ interval helper only—not a clock, payroll, or signal-analysis instrument.';

export interface ReverseTimeInputValues {
  perYear: string;
  perMonth: string;
  perWeek: string;
  perDay: string;
  perHour: string;
  perMinute: string;
  perSecond: string;
}

export type ReverseTimeInput = ReverseTimeInputValues;

export interface ReverseTimeFieldResult {
  unit: TimeUnit;
  inputValue: number;
  intervalValue: number;
  intervalUnit: TimeUnit;
  secondsPerOccurrence: number;
  /** Frequency in Hz (events per second). */
  frequencyHz: number;
  label: string;
  primaryLine: string;
  equivalentLines: string[];
}

export interface ReverseTimeResult {
  fieldResults: ReverseTimeFieldResult[];
  primaryLabel: string;
  secondaryLines: string[];
  modelNote: string;
  disclaimer: string;
}

export type ReverseTimeFieldErrors = {
  form?: string;
  perYear?: string;
  perMonth?: string;
  perWeek?: string;
  perDay?: string;
  perHour?: string;
  perMinute?: string;
  perSecond?: string;
};

export function createEmptyInput(): ReverseTimeInput {
  return {
    perYear: '',
    perMonth: '',
    perWeek: '',
    perDay: '',
    perHour: '',
    perMinute: '',
    perSecond: '',
  };
}

export function createBlankInput(): ReverseTimeInput {
  return createEmptyInput();
}
