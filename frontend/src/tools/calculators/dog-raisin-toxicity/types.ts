export type RaisinSizeId = 'small' | 'standard' | 'jumbo';

export interface DogRaisinToxicityInput {
  weightKg: string;
  raisinSize: RaisinSizeId;
}

export interface DogRaisinToxicityResult {
  weightKg: number;
  raisinSize: RaisinSizeId;
  raisinSizeLabel: string;
  toxicAmountKg: number;
  toxicAmountGrams: number;
  approximateRaisinCount: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DogRaisinToxicityFieldErrors = Partial<
  Record<keyof DogRaisinToxicityInput | 'form', string>
>;

export function createDefaultInput(): DogRaisinToxicityInput {
  return { weightKg: '', raisinSize: 'standard' };
}

export function createEmptyInput(): DogRaisinToxicityInput {
  return createDefaultInput();
}
