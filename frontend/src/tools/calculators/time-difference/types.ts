/**
 * Time Difference Calculator — absolute/signed duration diffs,
 * clock elapsed time, and UTC date–time spans. Integer seconds for durations.
 */

export type CalculationMode =
  | 'absolute'
  | 'signed'
  | 'clock'
  | 'date-time';

export type ClockFormat = '24h' | '12h';

export type AmPm = 'AM' | 'PM';

export const MODE_OPTIONS: readonly {
  value: CalculationMode;
  label: string;
}[] = [
  { value: 'absolute', label: 'Duration difference (absolute)' },
  { value: 'signed', label: 'Duration difference (signed)' },
  { value: 'clock', label: 'Clock time difference' },
  { value: 'date-time', label: 'Date & time difference' },
];

export const MODEL_NOTE =
  'Duration modes convert hours/minutes/seconds to integer seconds. Absolute mode reports |T₁−T₂|; signed mode keeps the sign of T₁−T₂ (inputs are never swapped). Clock mode measures elapsed clock time (optional next-day / overnight). Date & time mode uses UTC calendar timestamps from the entered fields—not browser local timezone.';

export const DISCLAIMER =
  'Educational time-difference helper only—not a clock, payroll, timezone, or scheduling system. Daylight-saving transitions are not modeled in UTC field mode.';

export interface TimeDuration {
  hours: number;
  minutes: number;
  seconds: number;
}

export interface TimeDifferenceResult {
  totalSeconds: number;
  absSeconds: number;
  days: number;
  /** Normalized remaining hours after days (0–23 for day-aware), or total hours when days=0 and duration modes prefer total hours. */
  hours: number;
  /** Total hours including days×24 (always ≥0 for absolute; signed uses abs for display cells with isNegative). */
  totalHours: number;
  minutes: number;
  seconds: number;
  isNegative: boolean;
  formatted: string;
  formattedCompact: string;
  readable: string;
  primaryLabel: string;
  secondaryLines: string[];
  modelNote: string;
  disclaimer: string;
}

export interface TimeDifferenceInput {
  mode: CalculationMode;
  modeOpen: boolean;
  // duration
  t1h: string;
  t1m: string;
  t1s: string;
  t2h: string;
  t2m: string;
  t2s: string;
  // clock
  clockFormat: ClockFormat;
  clockStart: string;
  clockEnd: string;
  startPeriod: AmPm;
  endPeriod: AmPm;
  nextDay: boolean;
  // date-time
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
}

export type TimeDifferenceFieldErrors = {
  form?: string;
} & Record<string, string | undefined>;

export function localTodayIso(): string {
  const n = new Date();
  const y = n.getFullYear();
  const m = String(n.getMonth() + 1).padStart(2, '0');
  const d = String(n.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Screenshot fixture: 5:30:45 vs 2:15:20 → abs 3:15:25 */
export function createEmptyInput(
  today: string = localTodayIso()
): TimeDifferenceInput {
  return {
    mode: 'absolute',
    modeOpen: true,
    t1h: '5',
    t1m: '30',
    t1s: '45',
    t2h: '2',
    t2m: '15',
    t2s: '20',
    clockFormat: '24h',
    clockStart: '22:30',
    clockEnd: '02:15',
    startPeriod: 'PM',
    endPeriod: 'AM',
    nextDay: true,
    startDate: today,
    startTime: '09:00',
    endDate: today,
    endTime: '17:30',
  };
}

export function createBlankInput(): TimeDifferenceInput {
  return {
    mode: 'absolute',
    modeOpen: true,
    t1h: '',
    t1m: '',
    t1s: '',
    t2h: '',
    t2m: '',
    t2s: '',
    clockFormat: '24h',
    clockStart: '',
    clockEnd: '',
    startPeriod: 'AM',
    endPeriod: 'AM',
    nextDay: false,
    startDate: '',
    startTime: '',
    endDate: '',
    endTime: '',
  };
}
