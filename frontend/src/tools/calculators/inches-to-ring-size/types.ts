/**
 * Inches to Ring Size Converter — diameter/circumference (in/mm/cm) → chart sizes.
 * Shared Omega ring chart (same as ring-size / cm-to-ring-size).
 */

import type { RingMeasurementUnit } from '../ring-size/types';

export type LengthUnit = RingMeasurementUnit;
export type ActiveField = 'diameter' | 'circumference';

export const UNIT_OPTIONS: readonly { value: LengthUnit; label: string }[] = [
  { value: 'in', label: 'in' },
  { value: 'mm', label: 'mm' },
  { value: 'cm', label: 'cm' },
];

export const MODEL_NOTE =
  'Enter inside diameter or circumference in in/mm/cm. Internally: 1 in = 25.4 mm, 1 cm = 10 mm; C = πD. Regional sizes use the shared Omega ISO-style ring chart with nearest-match when between rows.';

export const DISCLAIMER =
  'Educational jewelry sizing helper only—not a professional jeweler fitting. Retail charts vary.';

export interface InchesToRingSizeInput {
  diameter: string;
  diameterUnit: LengthUnit;
  circumference: string;
  circumferenceUnit: LengthUnit;
  activeField: ActiveField | null;
}

export interface InchesToRingSizeResult {
  diameterMm: number;
  circumferenceMm: number;
  diameterIn: number;
  circumferenceIn: number;
  usCanada: string;
  ukAustralia: string;
  european: string;
  germany: string;
  switzerland: string;
  japan: string;
  matchedApproximate: boolean;
  diameterDeltaMm: number | null;
  chartSource: string;
  modelNote: string;
  disclaimer: string;
}

export type InchesToRingSizeFieldErrors = {
  form?: string;
  diameter?: string;
  circumference?: string;
};

export function createEmptyInput(): InchesToRingSizeInput {
  return {
    diameter: '',
    diameterUnit: 'in',
    circumference: '',
    circumferenceUnit: 'in',
    activeField: null,
  };
}

export function createBlankInput(): InchesToRingSizeInput {
  return createEmptyInput();
}
