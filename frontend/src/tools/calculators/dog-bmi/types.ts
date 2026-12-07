export interface DogBmiInput {
  breedId: string;
  heightCm: string;
  weightKg: string;
}

export type DogBmiStatus = 'under' | 'healthy' | 'over' | 'unknown';

export interface DogBmiResult {
  bmi: number;
  breedName: string;
  rangeLow: number;
  rangeHigh: number;
  status: DogBmiStatus;
  statusLabel: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DogBmiFieldErrors = Partial<
  Record<keyof DogBmiInput | 'form', string>
>;

export function createDefaultInput(): DogBmiInput {
  return {
    breedId: 'affenpinscher',
    heightCm: '',
    weightKg: '',
  };
}

export function createEmptyInput(): DogBmiInput {
  return createDefaultInput();
}
