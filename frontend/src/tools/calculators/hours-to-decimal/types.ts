/**
 * Hours to Decimal Calculator — clock HMS ↔ decimal hours/minutes/seconds.
 * Mode A: hours→decimal. Mode B: decimal→hours (last-edited decimal field).
 */

export type ConversionMode = 'hours-to-decimal' | 'decimal-to-hours';
export type DecimalField = 'decimalHours' | 'decimalMinutes' | 'decimalSeconds';

export const MODEL_NOTE =
  'Decimal hours = H + M/60 + S/3600. Decimal minutes = H×60 + M + S/60. Decimal seconds = H×3600 + M×60 + S. Inverse: total seconds → floor hours/minutes/seconds.';

export const DISCLAIMER =
  'Educational conversion helper only—not payroll, billing, or historical French decimal-timekeeping software.';

export const DISPLAY_PRECISION = 10;

export interface HoursToDecimalInput {
  mode: ConversionMode;
  /** Clock mode inputs */
  hours: string;
  minutes: string;
  seconds: string;
  /** Decimal mode inputs */
  decimalHours: string;
  decimalMinutes: string;
  decimalSeconds: string;
  lastDecimalField: DecimalField;
  showSteps: boolean;
}

export interface HoursToDecimalResult {
  mode: ConversionMode;
  /** Clock HMS (output in decimal→hours; source in hours→decimal) */
  clockHours: number;
  clockMinutes: number;
  clockSeconds: number;
  decimalHours: number;
  decimalMinutes: number;
  decimalSeconds: number;
  formattedDecimalHours: string;
  formattedDecimalMinutes: string;
  formattedDecimalSeconds: string;
  formattedClock: string;
  primaryLabel: string;
  steps: string[];
  modelNote: string;
  disclaimer: string;
}

export type HoursToDecimalFieldErrors = {
  form?: string;
  hours?: string;
  minutes?: string;
  seconds?: string;
  decimalHours?: string;
  decimalMinutes?: string;
  decimalSeconds?: string;
};

/** Defaults: hours→decimal with 0:0:0. */
export function createEmptyInput(): HoursToDecimalInput {
  return {
    mode: 'hours-to-decimal',
    hours: '0',
    minutes: '0',
    seconds: '0',
    decimalHours: '0',
    decimalMinutes: '0',
    decimalSeconds: '0',
    lastDecimalField: 'decimalHours',
    showSteps: false,
  };
}

export function createBlankInput(): HoursToDecimalInput {
  return {
    ...createEmptyInput(),
    hours: '',
    minutes: '',
    seconds: '',
    decimalHours: '',
    decimalMinutes: '',
    decimalSeconds: '',
  };
}
