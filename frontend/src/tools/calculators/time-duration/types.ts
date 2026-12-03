/**
 * Time Duration Calculator — elapsed HMS duration + independent clock duration.
 * Integer seconds; clock ≠ duration arithmetic.
 */

export type ClockFormat = '12-hour' | '24-hour';
export type AmPm = 'AM' | 'PM';

export const MODEL_NOTE =
  'Elapsed mode treats start/end as duration counters (hours may exceed 23). Clock mode converts 12/24-hour clock times to seconds from midnight, then measures elapsed time. Overnight wraps when end ≤ start or when next-day is enabled. Signed elapsed mode keeps Tₑ−Tₛ without taking absolute value.';

export const DISCLAIMER =
  'Educational duration helper only—not a clock, payroll, or scheduling system. Not timezone-aware.';

export interface TimeInput {
  hours: number;
  minutes: number;
  seconds: number;
}

export interface ClockInput {
  hours: number;
  minutes: number;
  seconds: number;
  period?: AmPm;
}

export interface DurationOptions {
  nextDay?: boolean;
  allowNegative?: boolean;
}

export interface DurationResult {
  totalSeconds: number;
  absSeconds: number;
  hours: number;
  minutes: number;
  seconds: number;
  days: number;
  isNegative: boolean;
  formatted: string;
  readable: string;
  primaryLabel: string;
  secondaryLines: string[];
  modelNote: string;
  disclaimer: string;
}

export interface TimeDurationInput {
  // elapsed
  eStartH: string;
  eStartM: string;
  eStartS: string;
  eEndH: string;
  eEndM: string;
  eEndS: string;
  elapsedNextDay: boolean;
  elapsedAllowNegative: boolean;
  // clock
  clockFormat: ClockFormat;
  cStartH: string;
  cStartM: string;
  cStartS: string;
  cStartPeriod: AmPm;
  cEndH: string;
  cEndM: string;
  cEndS: string;
  cEndPeriod: AmPm;
  clockNextDay: boolean;
}

export type TimeDurationFieldErrors = {
  form?: string;
  elapsedForm?: string;
  clockForm?: string;
} & Record<string, string | undefined>;

/** Screenshot fixtures: elapsed 09:15:20→17:45:50; clock 08:30 AM→05:45 PM */
export function createEmptyInput(): TimeDurationInput {
  return {
    eStartH: '9',
    eStartM: '15',
    eStartS: '20',
    eEndH: '17',
    eEndM: '45',
    eEndS: '50',
    elapsedNextDay: false,
    elapsedAllowNegative: false,
    clockFormat: '12-hour',
    cStartH: '8',
    cStartM: '30',
    cStartS: '0',
    cStartPeriod: 'AM',
    cEndH: '5',
    cEndM: '45',
    cEndS: '0',
    cEndPeriod: 'PM',
    clockNextDay: false,
  };
}

export function createBlankInput(): TimeDurationInput {
  return {
    eStartH: '',
    eStartM: '',
    eStartS: '',
    eEndH: '',
    eEndM: '',
    eEndS: '',
    elapsedNextDay: false,
    elapsedAllowNegative: false,
    clockFormat: '12-hour',
    cStartH: '',
    cStartM: '',
    cStartS: '',
    cStartPeriod: 'AM',
    cEndH: '',
    cEndM: '',
    cEndS: '',
    cEndPeriod: 'AM',
    clockNextDay: false,
  };
}
