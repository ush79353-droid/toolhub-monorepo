export type Sex = '' | 'female' | 'male';
export type YesNo = '' | 'yes' | 'no';
export type Ethnicity = '' | 'latin' | 'nonHispanicWhite';
export type HeightUnit = 'cm' | 'in';
export type WeightUnit = 'kg' | 'lb';

export interface DiabetesRiskInput {
  sex: Sex;
  ageYears: string;
  heightValue: string;
  heightUnit: HeightUnit;
  weightValue: string;
  weightUnit: WeightUnit;
  familyHistory: YesNo;
  ethnicity: Ethnicity;
  fastingGlucoseMgDl: string;
  sbpMmHg: string;
  hdlMgDl: string;
}

export interface DiabetesRiskResult {
  bmi: number;
  linearPredictor: number;
  probability: number;
  percentRisk: number;
  formattedPercent: string;
  disclaimer: string;
}

export type DiabetesRiskFieldErrors = {
  form?: string;
  sex?: string;
  ageYears?: string;
  heightValue?: string;
  weightValue?: string;
  familyHistory?: string;
  ethnicity?: string;
  fastingGlucoseMgDl?: string;
  sbpMmHg?: string;
  hdlMgDl?: string;
};

export function createDefaultInput(): DiabetesRiskInput {
  return {
    sex: '',
    ageYears: '',
    heightValue: '',
    heightUnit: 'cm',
    weightValue: '',
    weightUnit: 'kg',
    familyHistory: '',
    ethnicity: '',
    fastingGlucoseMgDl: '',
    sbpMmHg: '',
    hdlMgDl: '',
  };
}

export function createEmptyInput(): DiabetesRiskInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: DiabetesRiskInput,
  b: DiabetesRiskInput
): boolean {
  return (
    a.sex === b.sex &&
    a.ageYears === b.ageYears &&
    a.heightValue === b.heightValue &&
    a.heightUnit === b.heightUnit &&
    a.weightValue === b.weightValue &&
    a.weightUnit === b.weightUnit &&
    a.familyHistory === b.familyHistory &&
    a.ethnicity === b.ethnicity &&
    a.fastingGlucoseMgDl === b.fastingGlucoseMgDl &&
    a.sbpMmHg === b.sbpMmHg &&
    a.hdlMgDl === b.hdlMgDl
  );
}
