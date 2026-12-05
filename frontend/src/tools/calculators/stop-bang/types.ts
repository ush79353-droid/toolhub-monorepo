/** STOP-Bang OSA screening questionnaire (Chung et al.). Educational screening only. */

export type Sex = 'female' | 'male';
export type HeightUnit = 'cm' | 'in';
export type WeightUnit = 'kg' | 'lb';

export interface StopBangInput {
  sex: Sex | '';
  height: string;
  heightUnit: HeightUnit;
  weight: string;
  weightUnit: WeightUnit;
  ageOver50: boolean;
  neckLarge: boolean;
  highBloodPressure: boolean;
  observedApnea: boolean;
  loudSnoring: boolean;
  daytimeTired: boolean;
}

export type StopBangRisk = 'low' | 'intermediate' | 'high';

export interface StopBangResult {
  score: number;
  bmi: number | null;
  bmiOver35: boolean;
  isMale: boolean;
  risk: StopBangRisk;
  riskLabel: string;
  alternativeHighRisk: boolean;
  itemPoints: {
    snoring: number;
    tired: number;
    observed: number;
    pressure: number;
    bmi: number;
    age: number;
    neck: number;
    gender: number;
  };
  disclaimer: string;
}

export type StopBangFieldErrors = {
  form?: string;
  sex?: string;
  height?: string;
  weight?: string;
};

export function createDefaultInput(): StopBangInput {
  return {
    sex: '',
    height: '',
    heightUnit: 'cm',
    weight: '',
    weightUnit: 'kg',
    ageOver50: false,
    neckLarge: false,
    highBloodPressure: false,
    observedApnea: false,
    loudSnoring: false,
    daytimeTired: false,
  };
}

export function createEmptyInput(): StopBangInput {
  return createDefaultInput();
}

export function inputsEqual(a: StopBangInput, b: StopBangInput): boolean {
  return (
    a.sex === b.sex &&
    a.height === b.height &&
    a.heightUnit === b.heightUnit &&
    a.weight === b.weight &&
    a.weightUnit === b.weightUnit &&
    a.ageOver50 === b.ageOver50 &&
    a.neckLarge === b.neckLarge &&
    a.highBloodPressure === b.highBloodPressure &&
    a.observedApnea === b.observedApnea &&
    a.loudSnoring === b.loudSnoring &&
    a.daytimeTired === b.daytimeTired
  );
}
