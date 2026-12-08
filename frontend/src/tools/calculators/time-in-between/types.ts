/**
 * Time in Between — dual elapsed HMS duration + clock (12/24) duration.
 */

export type ClockFormat = '12-hour' | '24-hour';
export type AmPm = 'AM' | 'PM';

export const MODEL_NOTE =
  'Elapsed mode subtracts absolute HMS (hours may exceed 24). Clock mode uses seconds from midnight; if end is earlier than start, the span wraps overnight (+86,400 s).';

export const DISCLAIMER =
  'Educational time-between helper only—not payroll, timesheet, or scheduling software.';

export const GUIDANCE_NOTE =
  'Welcome to the Time in Between Calculator. Enter two times to find the elapsed duration in hours, minutes, and seconds.';

export interface DurationParts {
  hours: number;
  minutes: number;
  seconds: number;
}

export interface DurationFormInput {
  startHours: string;
  startMinutes: string;
  startSeconds: string;
  endHours: string;
  endMinutes: string;
  endSeconds: string;
}

export interface ClockFormInput {
  format: ClockFormat;
  startHour: string;
  startMinute: string;
  startSecond: string;
  startPeriod: AmPm;
  endHour: string;
  endMinute: string;
  endSecond: string;
  endPeriod: AmPm;
}

export interface DurationResult {
  totalSeconds: number;
  hours: number;
  minutes: number;
  seconds: number;
  primaryLabel: string;
  formatted: string;
  copyText: string;
  summaryText: string;
}

export interface ClockResult {
  totalSeconds: number;
  hours: number;
  minutes: number;
  seconds: number;
  overnight: boolean;
  primaryLabel: string;
  formatted: string;
  copyText: string;
  summaryText: string;
}

export type DurationFieldErrors = {
  form?: string;
  startHours?: string;
  startMinutes?: string;
  startSeconds?: string;
  endHours?: string;
  endMinutes?: string;
  endSeconds?: string;
};

export type ClockFieldErrors = {
  form?: string;
  startHour?: string;
  startMinute?: string;
  startSecond?: string;
  endHour?: string;
  endMinute?: string;
  endSecond?: string;
};

/** Brief defaults: 8:00:00 → 17:00:00 = 9h. */
export function createDefaultDurationInput(): DurationFormInput {
  return {
    startHours: '8',
    startMinutes: '0',
    startSeconds: '0',
    endHours: '17',
    endMinutes: '0',
    endSeconds: '0',
  };
}

export function createBlankDurationInput(): DurationFormInput {
  return {
    startHours: '',
    startMinutes: '',
    startSeconds: '',
    endHours: '',
    endMinutes: '',
    endSeconds: '',
  };
}

/** 12-hour default: 9:00:00 AM → 5:30:00 PM. */
export function createDefaultClockInput(): ClockFormInput {
  return {
    format: '12-hour',
    startHour: '9',
    startMinute: '0',
    startSecond: '0',
    startPeriod: 'AM',
    endHour: '5',
    endMinute: '30',
    endSecond: '0',
    endPeriod: 'PM',
  };
}

export function createBlankClockInput(): ClockFormInput {
  return {
    format: '12-hour',
    startHour: '',
    startMinute: '0',
    startSecond: '0',
    startPeriod: 'AM',
    endHour: '',
    endMinute: '0',
    endSecond: '0',
    endPeriod: 'AM',
  };
}
