/**
 * Time to Decimal Calculator — convert HMS to decimal hours/minutes/total seconds.
 * Integer total seconds is the source of truth; formatting is separate.
 */

export const MODEL_NOTE =
  'Decimal hours = H + M/60 + S/3600. Decimal minutes = H×60 + M + S/60. Decimal seconds = H×3600 + M×60 + S (integer). This is unit conversion of standard sexagesimal time—not the historical French ten-hour decimal day.';

export const DISCLAIMER =
  'Educational conversion helper only—not payroll, billing, or historical decimal-timekeeping software.';

export const DISPLAY_PRECISION = 10;

export interface TimeInput {
  hours: number;
  minutes: number;
  seconds: number;
}

export interface DecimalTimeResult {
  decimalHours: number;
  decimalMinutes: number;
  decimalSeconds: number;
  totalSeconds: number;
  formattedHours: string;
  formattedMinutes: string;
  formattedSeconds: string;
  primaryLabel: string;
  secondaryLines: string[];
  modelNote: string;
  disclaimer: string;
}

export interface TimeToDecimalInput {
  hours: string;
  minutes: string;
  seconds: string;
}

export type TimeToDecimalFieldErrors = {
  form?: string;
  hours?: string;
  minutes?: string;
  seconds?: string;
};

/** Screenshot fixture: 02:30:35 */
export function createEmptyInput(): TimeToDecimalInput {
  return {
    hours: '2',
    minutes: '30',
    seconds: '35',
  };
}

export function createBlankInput(): TimeToDecimalInput {
  return {
    hours: '',
    minutes: '',
    seconds: '',
  };
}
