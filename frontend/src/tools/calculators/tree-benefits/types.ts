import type { CircumferencePresetId, TreeTypeId } from './presets';

export interface TreeBenefitsInput {
  treeTypeId: TreeTypeId;
  circumferencePresetId: CircumferencePresetId;
  /** Used when preset is Custom (cm). */
  customCircumferenceCm: string;
  treeNumber: string;
  timeYears: string;
}

export interface TreeBenefitsResult {
  diameterCm: number;
  carbonKg: number;
  oxygenKg: number;
  waterL: number;
  airConditionerHours: number;
  moneyUsd: number;
  planeDistanceKm: number;
  peopleDailyOxygen: number;
  interpretation: string;
  disclaimer: string;
}

export type TreeBenefitsFieldErrors = Partial<
  Record<keyof TreeBenefitsInput | 'form', string>
>;

export function createDefaultInput(): TreeBenefitsInput {
  return {
    treeTypeId: '1',
    circumferencePresetId: 'lt79',
    customCircumferenceCm: '',
    treeNumber: '',
    timeYears: '1',
  };
}

export function createEmptyInput(): TreeBenefitsInput {
  return createDefaultInput();
}
