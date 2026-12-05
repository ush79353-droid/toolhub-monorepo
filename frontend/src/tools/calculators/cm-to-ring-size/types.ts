/**
 * CM to Ring Size Converter — circumference/diameter in cm → international sizes.
 * Uses shared Omega ring chart (same as ring-size / cm-to-mm-ring-size).
 */

export type ActiveField = 'circumferenceCm' | 'diameterCm';

export const MODEL_NOTE =
  'Measurements are entered in centimeters. Internally: mm = cm × 10; C = πD. Regional equivalents use the shared Omega ISO-style ring chart with nearest-match when between rows. Not every regional label has a peer in every system.';

export const DISCLAIMER =
  'Educational jewelry sizing helper only—not a professional jeweler fitting. Retail charts vary.';

export interface CmToRingSizeInput {
  circumferenceCm: string;
  diameterCm: string;
  activeField: ActiveField | null;
}

export interface CmToRingSizeResult {
  circumferenceCm: number;
  diameterCm: number;
  circumferenceMm: number;
  diameterMm: number;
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

export type CmToRingSizeFieldErrors = {
  form?: string;
  circumferenceCm?: string;
  diameterCm?: string;
};

export function createEmptyInput(): CmToRingSizeInput {
  return {
    circumferenceCm: '',
    diameterCm: '',
    activeField: null,
  };
}

export function createBlankInput(): CmToRingSizeInput {
  return createEmptyInput();
}
