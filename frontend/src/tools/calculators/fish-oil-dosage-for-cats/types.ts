export interface FishOilDosageForCatsInput {
  weightKg: string;
}

export interface FishOilDosageForCatsResult {
  weightKg: number;
  doseMg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type FishOilDosageForCatsFieldErrors = Partial<
  Record<'form' | 'weightKg', string>
>;

export function createDefaultInput(): FishOilDosageForCatsInput {
  return { weightKg: '4' };
}

export function createEmptyInput(): FishOilDosageForCatsInput {
  return { weightKg: '' };
}
