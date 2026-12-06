export type LipidUnit = 'mg/dL' | 'mmol/L';

export interface VldlInput {
  triglycerides: string;
  unit: LipidUnit;
  showNormalRange: boolean;
}

export interface VldlResult {
  unit: LipidUnit;
  tgMgDl: number;
  friedewaldMgDl: number;
  wilsonMgDl: number;
  friedewaldDisplay: number;
  wilsonDisplay: number;
  friedewaldCaution: boolean;
  wilsonCaution: boolean;
  inNormalRangeFriedewald: boolean;
  disclaimer: string;
}

export type VldlFieldErrors = {
  triglycerides?: string;
  form?: string;
};

export function createDefaultInput(): VldlInput {
  return { triglycerides: '', unit: 'mg/dL', showNormalRange: true };
}

export function createEmptyInput(): VldlInput {
  return createDefaultInput();
}

export function inputsEqual(a: VldlInput, b: VldlInput): boolean {
  return (
    a.triglycerides === b.triglycerides &&
    a.unit === b.unit &&
    a.showNormalRange === b.showNormalRange
  );
}
