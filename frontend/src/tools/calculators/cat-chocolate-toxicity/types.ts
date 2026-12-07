import type { ChocolateTypeId } from './chocolates';

export type { ChocolateTypeId };

export interface CatChocolateToxicityInput {
  weightKg: string;
  chocolateTypeId: ChocolateTypeId;
  amountGrams: string;
}

export type ToxicityBand =
  | 'likely_ok'
  | 'gi_signs'
  | 'tachyarrhythmia'
  | 'seizures'
  | 'potentially_lethal';

export interface CatChocolateToxicityResult {
  totalMethylxanthinesMg: number;
  doseMgPerKg: number;
  theobromineDoseMgPerKg: number;
  caffeineDoseMgPerKg: number;
  band: ToxicityBand;
  prognosis: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CatChocolateToxicityFieldErrors = Partial<
  Record<'weightKg' | 'amountGrams' | 'form', string>
>;

export function createDefaultInput(): CatChocolateToxicityInput {
  return {
    weightKg: '',
    chocolateTypeId: 'milk',
    amountGrams: '',
  };
}

export function createEmptyInput(): CatChocolateToxicityInput {
  return createDefaultInput();
}
