/**
 * Clock Duration — hours/minutes/seconds between two clock times (12/24-hour).
 * Reuses Time Duration clock arithmetic; overnight wraps when end ≤ start.
 */

export type ClockFormat = '12-hour' | '24-hour';
export type AmPm = 'AM' | 'PM';

export const MODEL_NOTE =
  'Both times convert to seconds from midnight (12-hour uses AM/PM). Duration = end − start; if end ≤ start the span wraps overnight (+86,400 s). Identical times → 0. Not timezone-aware and does not subtract breaks.';

export const DISCLAIMER =
  'Educational clock-duration helper only—not payroll, timesheet, or scheduling software.';

export interface ClockDurationInput {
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

export interface ClockDurationResult {
  totalSeconds: number;
  hours: number;
  minutes: number;
  seconds: number;
  primaryLabel: string;
  startLabel: string;
  endLabel: string;
  formatLabel: string;
  overnight: boolean;
  modelNote: string;
  disclaimer: string;
}

export type ClockDurationFieldErrors = {
  form?: string;
  startHour?: string;
  startMinute?: string;
  startSecond?: string;
  endHour?: string;
  endMinute?: string;
  endSecond?: string;
};

/** Screenshot-friendly defaults: 8:00:00 AM → 5:00:00 PM = 9h. */
export function createEmptyInput(): ClockDurationInput {
  return {
    format: '12-hour',
    startHour: '8',
    startMinute: '0',
    startSecond: '0',
    startPeriod: 'AM',
    endHour: '5',
    endMinute: '0',
    endSecond: '0',
    endPeriod: 'PM',
  };
}

export function createBlankInput(): ClockDurationInput {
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
