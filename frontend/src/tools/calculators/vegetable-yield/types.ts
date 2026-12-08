import { findCrop } from './crops';

export const IN_TO_CM = 2.54;
export const FT_TO_M = 0.3048;
export const M_TO_FT = 1 / FT_TO_M;
export const CM_TO_IN = 1 / IN_TO_CM;

export interface VegetableYieldInput {
  cropId: string;
  lengthOfRowsM: string;
  numberOfRows: string;
  seedDistanceCm: string;
}

export interface VegetableYieldResult {
  expectedYieldKg: number;
  requiredLengthM: number;
  requiredWidthM: number;
  requiredAreaM2: number;
  yieldRateKgPerFt: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type VegetableYieldFieldErrors = Partial<
  Record<keyof VegetableYieldInput | 'form', string>
>;

export function defaultSeedDistanceCm(cropId: string): string {
  const crop = findCrop(cropId);
  if (!crop) return '';
  return String(Math.round(crop.seedDistanceIn * IN_TO_CM * 100) / 100);
}

export function createDefaultInput(): VegetableYieldInput {
  return {
    cropId: 'artichoke',
    lengthOfRowsM: '',
    numberOfRows: '1',
    seedDistanceCm: defaultSeedDistanceCm('artichoke'),
  };
}

export function createEmptyInput(): VegetableYieldInput {
  return {
    cropId: 'artichoke',
    lengthOfRowsM: '',
    numberOfRows: '',
    seedDistanceCm: '',
  };
}
