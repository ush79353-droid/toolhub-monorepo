import type { DogChocolateTypeId } from './chocolates';

export type ToxicityBand =
  | 'likely_ok'
  | 'gi_signs'
  | 'tachyarrhythmia'
  | 'seizures'
  | 'potentially_lethal';

export interface DogChocolateToxicityInput {
  weightKg: string;
  chocolateTypeId: DogChocolateTypeId;
  amountGrams: string;
}

export interface DogChocolateToxicityResult {
  totalMethylxanthinesMg: number;
  doseMgPerKg: number;
  band: ToxicityBand;
  prognosis: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DogChocolateToxicityFieldErrors = Partial<
  Record<keyof DogChocolateToxicityInput | 'form', string>
>;

export function createDefaultInput(): DogChocolateToxicityInput {
  return {
    weightKg: '',
    chocolateTypeId: 'milk',
    amountGrams: '',
  };
}

export function createEmptyInput(): DogChocolateToxicityInput {
  return createDefaultInput();
}
