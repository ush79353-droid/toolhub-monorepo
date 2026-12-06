export type HeightUnit = 'm' | 'cm' | 'ft';
export type WeightUnit = 'kg' | 'lb';
export type AlbuminUnit = 'g/dL' | 'g/L';

export interface NafldFibrosisInput {
  ageYears: string;
  height: string;
  heightUnit: HeightUnit;
  weight: string;
  weightUnit: WeightUnit;
  ifgOrDiabetes: boolean;
  ast: string;
  alt: string;
  platelets: string;
  albumin: string;
  albuminUnit: AlbuminUnit;
}

export type NafldBand = 'low' | 'indeterminate' | 'high';

export interface NafldFibrosisResult {
  score: number;
  formattedScore: string;
  bmi: number;
  band: NafldBand;
  interpretation: string;
  disclaimer: string;
}

export type NafldFibrosisFieldErrors = {
  form?: string;
  ageYears?: string;
  height?: string;
  weight?: string;
  ast?: string;
  alt?: string;
  platelets?: string;
  albumin?: string;
};

export function createDefaultInput(): NafldFibrosisInput {
  return {
    ageYears: '',
    height: '',
    heightUnit: 'm',
    weight: '',
    weightUnit: 'kg',
    ifgOrDiabetes: false,
    ast: '',
    alt: '',
    platelets: '',
    albumin: '',
    albuminUnit: 'g/dL',
  };
}

export function createEmptyInput(): NafldFibrosisInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: NafldFibrosisInput,
  b: NafldFibrosisInput,
): boolean {
  return (
    a.ageYears === b.ageYears &&
    a.height === b.height &&
    a.heightUnit === b.heightUnit &&
    a.weight === b.weight &&
    a.weightUnit === b.weightUnit &&
    a.ifgOrDiabetes === b.ifgOrDiabetes &&
    a.ast === b.ast &&
    a.alt === b.alt &&
    a.platelets === b.platelets &&
    a.albumin === b.albumin &&
    a.albuminUnit === b.albuminUnit
  );
}
