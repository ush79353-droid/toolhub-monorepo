export type CatAgeDirection = 'cat_to_human' | 'human_to_cat';
export type AgeUnit = 'years' | 'months';

export interface CatAgeInput {
  direction: CatAgeDirection;
  catValue: string;
  catUnit: AgeUnit;
  humanValue: string;
  humanUnit: AgeUnit;
}

export interface CatAgeResult {
  catYears: number;
  humanYears: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CatAgeFieldErrors = Partial<
  Record<keyof CatAgeInput | 'form', string>
>;

export function createDefaultInput(): CatAgeInput {
  return {
    direction: 'cat_to_human',
    catValue: '',
    catUnit: 'years',
    humanValue: '',
    humanUnit: 'years',
  };
}

export function createEmptyInput(): CatAgeInput {
  return createDefaultInput();
}
