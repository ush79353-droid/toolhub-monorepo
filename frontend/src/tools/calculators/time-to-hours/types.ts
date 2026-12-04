/**
 * Time to Hours Calculator — clock HMS → decimal hours.
 * Display default: 4 decimal places. Internal math uses full precision.
 */

export const MODEL_NOTE =
  'Decimal hours = H + M/60 + S/3600 (equivalently totalSeconds÷3600). Minutes and seconds are clock components 0–59. Display rounds to 4 decimal places; internal values keep full precision.';

export const DISCLAIMER =
  'Educational conversion helper only—not payroll, billing, or timesheet software.';

export const DISPLAY_PRECISION = 4;

export interface TimeParts {
  hours: number;
  minutes: number;
  seconds: number;
}

export interface TimeConversionStep {
  description: string;
  calculation: string;
  result: string;
}

export interface TimeToHoursResult {
  totalSeconds: number;
  totalMinutes: number;
  decimalHours: number;
  formattedHours: string;
  minutesAsHours: number;
  secondsAsHours: number;
  steps: TimeConversionStep[];
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export interface TimeToHoursInput {
  hours: string;
  minutes: string;
  seconds: string;
  showSteps: boolean;
}

export type TimeToHoursFieldErrors = {
  form?: string;
  hours?: string;
  minutes?: string;
  seconds?: string;
};

export function createEmptyInput(): TimeToHoursInput {
  return {
    hours: '0',
    minutes: '0',
    seconds: '0',
    showSteps: false,
  };
}

export function createBlankInput(): TimeToHoursInput {
  return {
    hours: '',
    minutes: '',
    seconds: '',
    showSteps: false,
  };
}
