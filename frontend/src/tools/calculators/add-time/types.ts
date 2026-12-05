/**
 * Add Time Calculator — sum duration rows (hours/minutes/seconds).
 * Durations only; totals do not wrap at 24 hours.
 */

export type ResultFormat =
  | 'hours-minutes-seconds'
  | 'hours'
  | 'minutes'
  | 'seconds';

export const RESULT_FORMAT_OPTIONS: readonly {
  value: ResultFormat;
  label: string;
}[] = [
  { value: 'hours-minutes-seconds', label: 'Hours / minutes / seconds' },
  { value: 'hours', label: 'Hours (decimal)' },
  { value: 'minutes', label: 'Minutes (decimal)' },
  { value: 'seconds', label: 'Seconds' },
] as const;

export const MAX_TIME_ENTRIES = 20;
export const MIN_TIME_ENTRIES = 2;

export const MODEL_NOTE =
  'Each row is a duration converted to integer seconds (hours×3600 + minutes×60 + seconds, rounded). Rows are summed; the total is normalized to hours, minutes, and seconds without wrapping at 24 hours. Minutes or seconds above 59 are accepted and carried into larger units.';

export const DISCLAIMER =
  'Duration adder only—not a clock or schedule planner. It does not apply time zones, calendars, or labor rules.';

export interface TimeEntryDraft {
  id: string;
  hours: string;
  minutes: string;
  seconds: string;
}

export interface AddTimeInput {
  entries: TimeEntryDraft[];
  resultFormat: ResultFormat;
  breakdownOpen: boolean;
  advancedOpen: boolean;
  /** Optional one-shot converter: amount + from/to unit (display helper). */
  convertAmount: string;
  convertFrom: 'hours' | 'minutes' | 'seconds';
  convertTo: 'hours' | 'minutes' | 'seconds';
}

export interface NormalizedTimeParts {
  hours: number;
  minutes: number;
  seconds: number;
}

export interface BreakdownStep {
  title: string;
  detail: string;
}

export interface AddTimeResult {
  totalSeconds: number;
  hours: number;
  minutes: number;
  seconds: number;
  decimalHours: number;
  decimalMinutes: number;
  formattedPrimary: string;
  formattedHms: string;
  breakdown: BreakdownStep[];
  entryLabels: string[];
  resultFormat: ResultFormat;
  convertSummary: string | null;
  modelNote: string;
  disclaimer: string;
}

export type AddTimeFieldErrors = {
  form?: string;
  convertAmount?: string;
} & Record<string, string | undefined>;

let entrySeq = 0;

export function createTimeEntry(
  hours = '0',
  minutes = '0',
  seconds = '0'
): TimeEntryDraft {
  entrySeq += 1;
  return {
    id: `t-${Date.now()}-${entrySeq}`,
    hours,
    minutes,
    seconds,
  };
}

export function createEmptyInput(): AddTimeInput {
  return {
    entries: [
      createTimeEntry('2', '35', '40'),
      createTimeEntry('1', '45', '30'),
    ],
    resultFormat: 'hours-minutes-seconds',
    breakdownOpen: false,
    advancedOpen: false,
    convertAmount: '1.5',
    convertFrom: 'hours',
    convertTo: 'minutes',
  };
}

/** Clear-all: two zero rows, default format. */
export function createBlankInput(): AddTimeInput {
  return {
    entries: [createTimeEntry('0', '0', '0'), createTimeEntry('0', '0', '0')],
    resultFormat: 'hours-minutes-seconds',
    breakdownOpen: false,
    advancedOpen: false,
    convertAmount: '',
    convertFrom: 'hours',
    convertTo: 'minutes',
  };
}
