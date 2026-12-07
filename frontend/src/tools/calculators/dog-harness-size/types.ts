export interface DogHarnessSizeInput {
  weightKg: string;
  girthCm: string;
}

export interface DogHarnessSizeResult {
  minWeightKg: number;
  maxWeightKg: number;
  minGirthCm: number;
  maxGirthCm: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DogHarnessSizeFieldErrors = Partial<
  Record<keyof DogHarnessSizeInput | 'form', string>
>;

export function createDefaultInput(): DogHarnessSizeInput {
  return { weightKg: '', girthCm: '' };
}

export function createEmptyInput(): DogHarnessSizeInput {
  return createDefaultInput();
}
