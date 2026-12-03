/**
 * Minute Calculator — convert across time units (seconds canonical)
 * or add multiple HMS duration rows.
 * Months/years use average Gregorian durations, not calendar months.
 */

export type MinuteMode = 'convert' | 'add';

export type ConvertField =
  | 'hms'
  | 'minutes'
  | 'seconds'
  | 'hours'
  | 'days'
  | 'weeks'
  | 'months'
  | 'years';

export const MODE_OPTIONS: readonly {
  value: MinuteMode;
  label: string;
}[] = [
  { value: 'convert', label: 'Converting time' },
  { value: 'add', label: 'Adding time' },
];

export const MIN_ADD_ROWS = 1;
export const MAX_ADD_ROWS = 10;
export const DEFAULT_ADD_ROWS = 3;

/** Seconds per unit (average month/year = Gregorian mean). */
export const TIME_UNITS = {
  seconds: 1,
  minutes: 60,
  hours: 3600,
  days: 86_400,
  weeks: 604_800,
  /** ≈ 30.436875 days */
  months: 2_629_746,
  /** ≈ 365.2425 days */
  years: 31_556_952,
} as const;

export type ScalarUnit = keyof typeof TIME_UNITS;

export const MODEL_NOTE =
  'Conversions use seconds as the canonical unit. Months and years use average durations (≈30.436875 days / ≈365.2425 days), not exact calendar months or years. Adding mode sums HMS rows as integer seconds and normalizes the total.';

export const DISCLAIMER =
  'Educational time converter/adder only—not a clock, schedule, or payroll tool.';

export interface TimeEntry {
  id: string;
  hours: string;
  minutes: string;
  seconds: string;
}

export interface MinuteInput {
  modeOpen: boolean;
  convertOpen: boolean;
  minutesCardOpen: boolean;
  addOpen: boolean;
  mode: MinuteMode;
  /** Last edited convert field — drives recalculation. */
  lastEdited: ConvertField;
  hours: string;
  minutesPart: string;
  secondsPart: string;
  minutes: string;
  seconds: string;
  hoursScalar: string;
  days: string;
  weeks: string;
  months: string;
  years: string;
  entries: TimeEntry[];
}

export interface ConvertBreakdown {
  totalSeconds: number;
  hours: number;
  minutesPart: number;
  secondsPart: number;
  minutes: number;
  seconds: number;
  hoursScalar: number;
  days: number;
  weeks: number;
  months: number;
  years: number;
}

export interface AddBreakdown {
  totalSeconds: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMinutes: number;
  entryLabels: string[];
}

export interface MinuteResult {
  mode: MinuteMode;
  primaryLabel: string;
  secondaryLines: string[];
  convert: ConvertBreakdown | null;
  add: AddBreakdown | null;
  modelNote: string;
  disclaimer: string;
}

export type MinuteFieldErrors = {
  form?: string;
} & Record<string, string | undefined>;

let entrySeq = 0;

export function createEntry(
  hours = '',
  minutes = '',
  seconds = ''
): TimeEntry {
  entrySeq += 1;
  return {
    id: `mn-${Date.now()}-${entrySeq}`,
    hours,
    minutes,
    seconds,
  };
}

export function createEmptyInput(): MinuteInput {
  return {
    modeOpen: true,
    convertOpen: true,
    minutesCardOpen: true,
    addOpen: true,
    mode: 'convert',
    lastEdited: 'minutes',
    hours: '',
    minutesPart: '',
    secondsPart: '',
    minutes: '60',
    seconds: '',
    hoursScalar: '',
    days: '',
    weeks: '',
    months: '',
    years: '',
    entries: Array.from({ length: DEFAULT_ADD_ROWS }, () =>
      createEntry('', '', '')
    ),
  };
}

export function createBlankInput(): MinuteInput {
  const blank = createEmptyInput();
  blank.minutes = '';
  return blank;
}
