/**
 * CM↔MM Ring Size Converter — four synced measurements + regional equivalents.
 * Physical math and chart from `ring-size` (Omega ISO-style chart v1).
 */

export type MeasurementField =
  | 'diameterCm'
  | 'diameterMm'
  | 'circumferenceCm'
  | 'circumferenceMm';

/** Screenshot systems (France & Russia → French/ISO circ labels). */
export type ConvertFromSystem =
  | 'us-ca'
  | 'uk-au'
  | 'fr-ru'
  | 'de'
  | 'ch'
  | 'jp';

export const CONVERT_FROM_OPTIONS: readonly {
  value: ConvertFromSystem;
  label: string;
}[] = [
  { value: 'us-ca', label: 'US & Canada' },
  { value: 'uk-au', label: 'UK & Australia' },
  { value: 'fr-ru', label: 'France & Russia' },
  { value: 'de', label: 'Germany' },
  { value: 'ch', label: 'Switzerland' },
  { value: 'jp', label: 'Japan' },
];

export const MODEL_NOTE =
  'mm = cm × 10. Circumference = π × inside diameter (full Math.PI; display rounded). Regional sizes use the shared Omega ring chart (ISO 8653–style); nearest-match when the measured diameter is between chart rows. Retailers may differ.';

export const DISCLAIMER =
  'Educational jewelry sizing helper only—not a substitute for professional jeweler fitting. Charts and brands vary.';

export interface CmToMmRingSizeInput {
  diameterCm: string;
  diameterMm: string;
  circumferenceCm: string;
  circumferenceMm: string;
  convertFrom: ConvertFromSystem;
  ringSize: string;
  lastEdited: MeasurementField | 'size' | null;
}

export interface CmToMmRingSizeResult {
  diameterCm: number;
  diameterMm: number;
  circumferenceCm: number;
  circumferenceMm: number;
  usCanada: string;
  ukAustralia: string;
  franceRussia: string;
  germany: string;
  switzerland: string;
  japan: string;
  matchedApproximate: boolean;
  diameterDeltaMm: number | null;
  chartSource: string;
  modelNote: string;
  disclaimer: string;
}

export type CmToMmRingSizeFieldErrors = {
  form?: string;
  diameterCm?: string;
  diameterMm?: string;
  circumferenceCm?: string;
  circumferenceMm?: string;
  ringSize?: string;
};

export function createEmptyInput(): CmToMmRingSizeInput {
  return {
    diameterCm: '',
    diameterMm: '',
    circumferenceCm: '',
    circumferenceMm: '',
    convertFrom: 'us-ca',
    ringSize: '',
    lastEdited: null,
  };
}

export function createBlankInput(): CmToMmRingSizeInput {
  return createEmptyInput();
}
