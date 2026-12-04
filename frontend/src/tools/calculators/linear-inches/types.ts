/**
 * Linear Inches Calculator — L + W + H after converting each dimension to inches.
 * Common luggage / airline dimensional-weight style measurement.
 */

export type LengthUnit = 'in' | 'ft' | 'cm' | 'mm' | 'm';

export const LENGTH_UNIT_OPTIONS: readonly {
  value: LengthUnit;
  label: string;
}[] = [
  { value: 'in', label: 'in' },
  { value: 'ft', label: 'ft' },
  { value: 'cm', label: 'cm' },
  { value: 'mm', label: 'mm' },
  { value: 'm', label: 'm' },
];

/** Exact international inch definitions. */
export const INCH_PER_FOOT = 12;
export const CM_PER_INCH = 2.54;
export const MM_PER_INCH = 25.4;
export const INCH_PER_METER = 100 / 2.54; // 39.37007874015748…

export const MODEL_NOTE =
  'Linear inches = length + width + height after converting every side to inches (1 ft = 12 in; 1 in = 2.54 cm = 25.4 mm; 1 m = 100/2.54 in). Airline baggage policies vary—62 linear inches is a common checked-bag reference, not a universal rule. External measurements may include wheels and handles.';

export const DISCLAIMER =
  'Educational size helper only—not airline policy, customs, or shipping advice. Always verify your carrier’s current baggage rules.';

export interface LinearInchesInput {
  length: string;
  lengthUnit: LengthUnit;
  width: string;
  widthUnit: LengthUnit;
  height: string;
  heightUnit: LengthUnit;
}

export interface LinearInchesResult {
  lengthInches: number;
  widthInches: number;
  heightInches: number;
  totalLinearInches: number;
  totalLinearCm: number;
  vs62Label: string;
  modelNote: string;
  disclaimer: string;
}

export type LinearInchesFieldErrors = {
  form?: string;
  length?: string;
  width?: string;
  height?: string;
};

export function createEmptyInput(): LinearInchesInput {
  return {
    length: '30',
    lengthUnit: 'in',
    width: '20',
    widthUnit: 'in',
    height: '12',
    heightUnit: 'in',
  };
}

export function createBlankInput(): LinearInchesInput {
  return {
    length: '',
    lengthUnit: 'in',
    width: '',
    widthUnit: 'in',
    height: '',
    heightUnit: 'in',
  };
}
