export type LengthUnit = 'cm' | 'in';

export interface CatBmiInput {
  ribCage: string;
  ribUnit: LengthUnit;
  legLength: string;
  legUnit: LengthUnit;
}

export type CatBmiCategory =
  | 'underweight'
  | 'normal'
  | 'overweight'
  | 'obese';

export interface CatBmiResult {
  fbmi: number;
  category: CatBmiCategory;
  categoryLabel: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CatBmiFieldErrors = Partial<
  Record<'ribCage' | 'legLength' | 'form', string>
>;

export function createDefaultInput(): CatBmiInput {
  return {
    ribCage: '',
    ribUnit: 'cm',
    legLength: '',
    legUnit: 'cm',
  };
}

export function createEmptyInput(): CatBmiInput {
  return createDefaultInput();
}
