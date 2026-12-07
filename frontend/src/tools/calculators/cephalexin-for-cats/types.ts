export type CephalexinCatsDrugType =
  | 'tablets_250'
  | 'chewable_75'
  | 'chewable_150'
  | 'chewable_300'
  | 'liquid_125'
  | 'liquid_250';

export type CephalexinCatsWeightUnit = 'kg' | 'lb';

export interface CephalexinForCatsInput {
  weight: string;
  weightUnit: CephalexinCatsWeightUnit;
  doseBaseMgPerKg: string;
  drugType: CephalexinCatsDrugType;
}

export interface CephalexinForCatsResult {
  weightKg: number;
  doseBaseMgPerKg: number;
  amountPerDoseMg: number;
  dailyDosageMg: number;
  medicinePerDose: number;
  medicinePerDay: number;
  medicineUnit: 'mL' | 'tablets';
  medicineLabel: string;
  rangeWarning: string | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CephalexinForCatsFieldErrors = Partial<
  Record<keyof CephalexinForCatsInput | 'form', string>
>;

export function createDefaultInput(): CephalexinForCatsInput {
  return {
    weight: '',
    weightUnit: 'kg',
    doseBaseMgPerKg: '15',
    drugType: 'liquid_125',
  };
}

export function createEmptyInput(): CephalexinForCatsInput {
  return createDefaultInput();
}
