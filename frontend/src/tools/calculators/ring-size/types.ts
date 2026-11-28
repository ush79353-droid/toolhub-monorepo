/**
 * Ring Size Converter — diameter/circumference ↔ international charts.
 */

export type RingMeasurementUnit = 'mm' | 'cm' | 'in';

export type RingSizeSystem =
  | 'us-ca'
  | 'uk-au'
  | 'eu-iso'
  | 'fr'
  | 'de'
  | 'jp'
  | 'ch';

export type RingInputMode = 'diameter' | 'circumference' | 'known-size';

export const UNIT_LABELS: Record<RingMeasurementUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  in: 'in',
};

export const SYSTEM_LABELS: Record<RingSizeSystem, string> = {
  'us-ca': 'US & Canada',
  'uk-au': 'UK & Australia',
  'eu-iso': 'European / ISO',
  fr: 'France',
  de: 'Germany',
  jp: 'Japan',
  ch: 'Switzerland',
};

export const MODE_LABELS: Record<RingInputMode, string> = {
  diameter: 'Inside diameter',
  circumference: 'Inside circumference',
  'known-size': 'Known ring size',
};

export interface RingSizeInput {
  mode: RingInputMode;
  diameter: string;
  circumference: string;
  measurementUnit: RingMeasurementUnit;
  selectedSystem: RingSizeSystem;
  selectedRingSize: string;
  showChart: boolean;
}

export interface RingSizeResult {
  insideDiameterMm: number;
  insideCircumferenceMm: number;
  usCanada: string | null;
  ukAustralia: string | null;
  europeanISO: string | null;
  french: string | null;
  german: string | null;
  japanese: string | null;
  swiss: string | null;
  matchedSizeIsApproximate: boolean;
  diameterDeltaMm: number | null;
  circumferenceDeltaMm: number | null;
  chartIndex: number;
  formulaSteps: string[];
  explanation: string;
  warnings: string[];
  chartSource: string;
}

export type RingSizeFieldErrors = {
  diameter?: string;
  circumference?: string;
  selectedRingSize?: string;
  form?: string;
};

export function createEmptyInput(): RingSizeInput {
  return {
    mode: 'diameter',
    diameter: '17.35',
    circumference: '',
    measurementUnit: 'mm',
    selectedSystem: 'us-ca',
    selectedRingSize: '7',
    showChart: true,
  };
}

export function createBlankInput(): RingSizeInput {
  return {
    ...createEmptyInput(),
    diameter: '',
    circumference: '',
    selectedRingSize: '',
  };
}
