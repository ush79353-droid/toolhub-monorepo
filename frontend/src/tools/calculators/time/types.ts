/**
 * Time Calculator — add / subtract / multiply / divide durations,
 * plus date–time difference and clock time-to-time.
 * Duration math uses integer seconds; multiply/divide round to nearest second.
 */

export type CalculationMode =
  | 'add'
  | 'subtract'
  | 'multiply'
  | 'divide'
  | 'date-diff'
  | 'time-to-time';

export const MODE_OPTIONS: readonly {
  value: CalculationMode;
  label: string;
}[] = [
  { value: 'add', label: 'Add Time' },
  { value: 'subtract', label: 'Subtract Time' },
  { value: 'multiply', label: 'Multiply Time' },
  { value: 'divide', label: 'Divide Time' },
  { value: 'date-diff', label: 'Date & Time Difference' },
  { value: 'time-to-time', label: 'Time to Time (clock)' },
];

export const MODEL_NOTE =
  'Duration modes convert hours/minutes/seconds to integer seconds, then add, subtract, multiply, or divide. Multiply/divide round the absolute result to the nearest whole second before normalizing. Minutes and seconds inputs are 0–59. Date-difference uses UTC calendar timestamps from the entered date+time (no browser-timezone shift). Time-to-time is clock elapsed time with an optional next-day flag—not the same as duration arithmetic.';

export const DISCLAIMER =
  'Educational time math helper only—not a clock, payroll, or scheduling system. Daylight-saving transitions are not modeled; use fixed UTC calendar fields.';

export interface TimeDuration {
  hours: number;
  minutes: number;
  seconds: number;
}

export interface TimeCalculationResult {
  totalSeconds: number;
  absSeconds: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isNegative: boolean;
  formatted: string;
  formattedCompact: string;
  primaryLabel: string;
  secondaryLines: string[];
  modelNote: string;
  disclaimer: string;
}

export interface TimeCalculatorInput {
  mode: CalculationMode;
  modeOpen: boolean;
  // add: two durations (+ optional third kept empty by default)
  a1h: string;
  a1m: string;
  a1s: string;
  a2h: string;
  a2m: string;
  a2s: string;
  // subtract
  s1h: string;
  s1m: string;
  s1s: string;
  s2h: string;
  s2m: string;
  s2s: string;
  // multiply / divide
  mh: string;
  mm: string;
  ms: string;
  factor: string;
  // date-diff
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  // time-to-time
  clockStart: string;
  clockEnd: string;
  nextDay: boolean;
}

export type TimeCalculatorFieldErrors = {
  form?: string;
} & Record<string, string | undefined>;

export function localTodayIso(): string {
  const n = new Date();
  const y = n.getFullYear();
  const m = String(n.getMonth() + 1).padStart(2, '0');
  const d = String(n.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(
  today: string = localTodayIso()
): TimeCalculatorInput {
  return {
    mode: 'add',
    modeOpen: true,
    a1h: '2',
    a1m: '30',
    a1s: '45',
    a2h: '1',
    a2m: '15',
    a2s: '30',
    s1h: '5',
    s1m: '30',
    s1s: '0',
    s2h: '2',
    s2m: '15',
    s2s: '0',
    mh: '1',
    mm: '30',
    ms: '0',
    factor: '3',
    startDate: today,
    startTime: '09:00',
    endDate: today,
    endTime: '17:30',
    clockStart: '22:30',
    clockEnd: '02:15',
    nextDay: true,
  };
}

export function createBlankInput(): TimeCalculatorInput {
  return {
    mode: 'add',
    modeOpen: true,
    a1h: '',
    a1m: '',
    a1s: '',
    a2h: '',
    a2m: '',
    a2s: '',
    s1h: '',
    s1m: '',
    s1s: '',
    s2h: '',
    s2m: '',
    s2s: '',
    mh: '',
    mm: '',
    ms: '',
    factor: '',
    startDate: '',
    startTime: '',
    endDate: '',
    endTime: '',
    clockStart: '',
    clockEnd: '',
    nextDay: false,
  };
}
