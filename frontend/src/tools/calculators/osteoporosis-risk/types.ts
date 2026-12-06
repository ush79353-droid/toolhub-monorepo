/** Osteoporosis Self-assessment Tool (OST) screening inputs. */

export type PatientSex = 'male' | 'female' | '';
export type WeightUnit = 'kg' | 'lb';
export type OstBand = 'low' | 'moderate' | 'high';

export interface OsteoporosisRiskInput {
  sex: PatientSex;
  ageYears: string;
  weight: string;
  weightUnit: WeightUnit;
}

export interface OsteoporosisRiskResult {
  ostScore: number;
  formattedOstScore: string;
  weightKg: number;
  ageYears: number;
  sex: 'male' | 'female';
  /** Present for women (educational Koh-style bands). Null for men. */
  femaleRiskBand: OstBand | null;
  riskBandLabel: string | null;
  interpretation: string;
  disclaimer: string;
}

export type OsteoporosisRiskFieldErrors = {
  sex?: string;
  ageYears?: string;
  weight?: string;
  form?: string;
};

export function createDefaultInput(): OsteoporosisRiskInput {
  return {
    sex: '',
    ageYears: '',
    weight: '',
    weightUnit: 'kg',
  };
}

export function createEmptyInput(): OsteoporosisRiskInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: OsteoporosisRiskInput,
  b: OsteoporosisRiskInput,
): boolean {
  return (
    a.sex === b.sex &&
    a.ageYears === b.ageYears &&
    a.weight === b.weight &&
    a.weightUnit === b.weightUnit
  );
}
