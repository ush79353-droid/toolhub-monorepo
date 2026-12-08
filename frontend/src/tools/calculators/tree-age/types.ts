export type TreeAgeKnown = 'circumference' | 'diameter';

export interface TreeAgeInput {
  speciesId: string;
  known: TreeAgeKnown;
  circumferenceCm: string;
  diameterCm: string;
}

export interface TreeAgeResult {
  speciesName: string;
  growthFactor: number;
  circumferenceCm: number;
  diameterCm: number;
  diameterInches: number;
  ageYears: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type TreeAgeFieldErrors = Partial<
  Record<keyof TreeAgeInput | 'form', string>
>;

export function createDefaultInput(): TreeAgeInput {
  return {
    speciesId: 'american-elm',
    known: 'circumference',
    circumferenceCm: '',
    diameterCm: '',
  };
}

export function createEmptyInput(): TreeAgeInput {
  return createDefaultInput();
}
