/**
 * Hours Between Two Times — clock HMS start/end → duration (overnight wrap).
 * Reuses clock-duration / time-duration integer-second arithmetic.
 */

export type ClockFormat = '12-hour' | '24-hour';
export type AmPm = 'AM' | 'PM';

export const MODEL_NOTE =
  'Both times convert to seconds from midnight. Duration = end − start; if end < start, wrap overnight (+86,400 s). Identical times → 0 hours. Not timezone-aware and does not subtract breaks.';

export const DISCLAIMER =
  'Educational hours-between-times helper only—not payroll, timesheet, or scheduling software.';

export interface HoursBetweenTwoTimesInput {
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

export interface HoursBetweenTwoTimesResult {
  totalSeconds: number;
  hours: number;
  minutes: number;
  seconds: number;
  durationLabel: string;
  startLabel: string;
  endLabel: string;
  overnight: boolean;
  modelNote: string;
  disclaimer: string;
}

export type HoursBetweenTwoTimesFieldErrors = {
  form?: string;
  startHour?: string;
  startMinute?: string;
  startSecond?: string;
  endHour?: string;
  endMinute?: string;
  endSecond?: string;
};

/** Default: 9:00:00 AM → 5:00:00 PM = 8h. */
export function createEmptyInput(): HoursBetweenTwoTimesInput {
  return {
    format: '12-hour',
    startHour: '9',
    startMinute: '0',
    startSecond: '0',
    startPeriod: 'AM',
    endHour: '5',
    endMinute: '0',
    endSecond: '0',
    endPeriod: 'PM',
  };
}

export function createBlankInput(): HoursBetweenTwoTimesInput {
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
