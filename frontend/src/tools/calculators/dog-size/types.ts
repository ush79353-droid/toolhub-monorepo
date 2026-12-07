export interface DogSizeInput {
  ageWeeks: string;
  weightKg: string;
}

export interface DogSizeResult {
  ageWeeks: number;
  weightKg: number;
  adultWeightKg: number;
  adultWeightLowKg: number;
  adultWeightHighKg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DogSizeFieldErrors = Partial<
  Record<keyof DogSizeInput | 'form', string>
>;

export function createDefaultInput(): DogSizeInput {
  return { ageWeeks: '', weightKg: '' };
}

export function createEmptyInput(): DogSizeInput {
  return createDefaultInput();
}
