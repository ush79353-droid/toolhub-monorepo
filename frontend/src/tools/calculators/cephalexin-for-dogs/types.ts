export type CephalexinDogsDrugType =
  | 'tablets_250'
  | 'tablets_500'
  | 'chewable_75'
  | 'chewable_150'
  | 'chewable_300'
  | 'liquid_125'
  | 'liquid_250';

export type CephalexinDogsWeightUnit = 'kg' | 'lb';

export interface CephalexinForDogsInput {
  weight: string;
  weightUnit: CephalexinDogsWeightUnit;
  drugType: CephalexinDogsDrugType;
}

export interface CephalexinForDogsResult {
  weightKg: number;
  amountPerDoseMg: number;
  dailyDosageMg: number;
  medicinePerDose: number;
  medicinePerDay: number;
  medicineUnit: 'mL' | 'tablets';
  medicineLabel: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CephalexinForDogsFieldErrors = Partial<
  Record<keyof CephalexinForDogsInput | 'form', string>
>;

export function createDefaultInput(): CephalexinForDogsInput {
  return {
    weight: '',
    weightUnit: 'kg',
    drugType: 'chewable_150',
  };
}

export function createEmptyInput(): CephalexinForDogsInput {
  return createDefaultInput();
}
