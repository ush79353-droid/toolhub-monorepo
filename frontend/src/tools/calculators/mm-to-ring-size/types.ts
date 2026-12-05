/**
 * mm to Ring Size Converter — diameter/circumference (mm default) + regional sizes.
 * Shared Omega ring chart (same as ring-size / inches-to-ring-size).
 */

import type { RingMeasurementUnit } from '../ring-size/types';

export type LengthUnit = RingMeasurementUnit;
export type ActiveField = 'diameter' | 'circumference' | 'size';

export type ConvertFromSystem =
  | 'us-ca'
  | 'uk-au'
  | 'eu-iso'
  | 'de'
  | 'fr'
  | 'ch'
  | 'jp';

export const UNIT_OPTIONS: readonly { value: LengthUnit; label: string }[] = [
  { value: 'mm', label: 'mm' },
  { value: 'cm', label: 'cm' },
  { value: 'in', label: 'in' },
];

export const CONVERT_FROM_OPTIONS: readonly {
  value: ConvertFromSystem;
  label: string;
}[] = [
  { value: 'us-ca', label: 'US & Canada' },
  { value: 'uk-au', label: 'UK & Australia' },
  { value: 'eu-iso', label: 'Europe' },
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' },
  { value: 'ch', label: 'Switzerland' },
  { value: 'jp', label: 'Japan' },
];

export const MODEL_NOTE =
  'Enter inside diameter or circumference (mm/cm/in). Internally: 1 in = 25.4 mm, 1 cm = 10 mm; C = πD. Regional sizes use the shared Omega ISO-style chart with nearest-match when between rows.';

export const DISCLAIMER =
  'Educational jewelry sizing helper only—not a professional jeweler fitting. Retail charts vary.';

export interface MmToRingSizeInput {
  diameter: string;
  diameterUnit: LengthUnit;
  circumference: string;
  circumferenceUnit: LengthUnit;
  convertFrom: ConvertFromSystem;
  ringSize: string;
  activeField: ActiveField | null;
}

export interface MmToRingSizeResult {
  diameterMm: number;
  circumferenceMm: number;
  usCanada: string;
  ukAustralia: string;
  european: string;
  germany: string;
  france: string;
  switzerland: string;
  japan: string;
  matchedApproximate: boolean;
  diameterDeltaMm: number | null;
  chartSource: string;
  modelNote: string;
  disclaimer: string;
}

export type MmToRingSizeFieldErrors = {
  form?: string;
  diameter?: string;
  circumference?: string;
  ringSize?: string;
};

export function createEmptyInput(): MmToRingSizeInput {
  return {
    diameter: '',
    diameterUnit: 'mm',
    circumference: '',
    circumferenceUnit: 'mm',
    convertFrom: 'us-ca',
    ringSize: '',
    activeField: null,
  };
}

export function createBlankInput(): MmToRingSizeInput {
  return createEmptyInput();
}
