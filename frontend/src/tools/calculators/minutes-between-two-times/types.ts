/**
 * Minutes Between Two Times — clock HMS start/end → total minutes (overnight wrap).
 * Reuses clock-duration integer-second arithmetic.
 */

export type ClockFormat = '12-hour' | '24-hour';
export type AmPm = 'AM' | 'PM';
export type DurationUnit = 'minutes' | 'hours' | 'seconds';

export const DURATION_UNIT_OPTIONS: readonly {
  value: DurationUnit;
  label: string;
}[] = [
  { value: 'minutes', label: 'minutes' },
  { value: 'hours', label: 'hours' },
  { value: 'seconds', label: 'seconds' },
];

export const MODEL_NOTE =
  'Both times convert to seconds from midnight. Duration = end − start; if end < start, wrap overnight (+86,400 s). Total minutes = seconds ÷ 60 (decimals keep residual seconds). Identical times → 0.';

export const DISCLAIMER =
  'Educational minutes-between-times helper only—not payroll, timesheet, or scheduling software.';

export interface MinutesBetweenTwoTimesInput {
  format: ClockFormat;
  startHour: string;
  startMinute: string;
  startSecond: string;
  startPeriod: AmPm;
  endHour: string;
  endMinute: string;
  endSecond: string;
  endPeriod: AmPm;
  durationUnit: DurationUnit;
}

export interface MinutesBetweenTwoTimesResult {
  totalSeconds: number;
  totalMinutes: number;
  totalHours: number;
  hours: number;
  minutes: number;
  seconds: number;
  primaryValue: number;
  primaryLabel: string;
  startLabel: string;
  endLabel: string;
  overnight: boolean;
  durationUnit: DurationUnit;
  modelNote: string;
  disclaimer: string;
}

export type MinutesBetweenTwoTimesFieldErrors = {
  form?: string;
  startHour?: string;
  startMinute?: string;
  startSecond?: string;
  endHour?: string;
  endMinute?: string;
  endSecond?: string;
};

/** Default: 3:00:00 PM → 9:00:00 PM = 360 minutes. */
export function createEmptyInput(): MinutesBetweenTwoTimesInput {
  return {
    format: '12-hour',
    startHour: '3',
    startMinute: '0',
    startSecond: '0',
    startPeriod: 'PM',
    endHour: '9',
    endMinute: '0',
    endSecond: '0',
    endPeriod: 'PM',
    durationUnit: 'minutes',
  };
}

export function createBlankInput(): MinutesBetweenTwoTimesInput {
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
    durationUnit: 'minutes',
  };
}
