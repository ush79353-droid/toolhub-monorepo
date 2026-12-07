export type MaterialCondition = 'RFS' | 'MMC' | 'LMC';
export type FeatureType = 'bore' | 'shaft';

export interface TruePositionInput {
  positionToleranceMm: string;
  materialCondition: MaterialCondition;
  featureType: FeatureType;
  featureDiameterMm: string;
  tolPlusMm: string;
  tolMinusMm: string;
  trueBMm: string;
  trueCMm: string;
  measuredBMm: string;
  measuredCMm: string;
  measuredFeatureMm: string;
}

export interface TruePositionResult {
  offsetBMm: number;
  offsetCMm: number;
  positionVariationMm: number;
  drawingToleranceMm: number;
  mmcSizeMm: number | null;
  lmcSizeMm: number | null;
  bonusToleranceMm: number;
  totalToleranceMm: number;
  toleranceExcessMm: number;
  passes: boolean;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type TruePositionFieldErrors = Partial<
  Record<
    | keyof TruePositionInput
    | 'form',
    string
  >
>;

export function createDefaultInput(): TruePositionInput {
  return {
    positionToleranceMm: '',
    materialCondition: 'MMC',
    featureType: 'bore',
    featureDiameterMm: '',
    tolPlusMm: '',
    tolMinusMm: '',
    trueBMm: '',
    trueCMm: '',
    measuredBMm: '',
    measuredCMm: '',
    measuredFeatureMm: '',
  };
}

export function createEmptyInput(): TruePositionInput {
  return createDefaultInput();
}

export function inputsEqual(a: TruePositionInput, b: TruePositionInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
