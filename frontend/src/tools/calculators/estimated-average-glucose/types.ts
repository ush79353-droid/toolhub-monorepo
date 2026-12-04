export type GlucoseUnit = 'mg/dL' | 'mmol/L';
export type EagDriver = 'a1c' | 'eag';
export type DiabetesAnswer = 'no' | 'yes';
export type A1cCategory = 'normal' | 'prediabetes' | 'diabetes' | 'unknown';

export interface EstimatedAverageGlucoseInput {
  hasDiabetes: DiabetesAnswer;
  a1cPercent: string;
  eagValue: string;
  glucoseUnit: GlucoseUnit;
  driver: EagDriver;
}

export interface EstimatedAverageGlucoseResult {
  a1cPercent: number;
  eagMgDl: number;
  eagDisplay: number;
  glucoseUnit: GlucoseUnit;
  category: A1cCategory;
  categoryLabel: string;
  formattedA1c: string;
  formattedEag: string;
  hasDiabetes: DiabetesAnswer;
  contextNote: string;
  disclaimer: string;
}

export type EstimatedAverageGlucoseFieldErrors = {
  form?: string;
  a1cPercent?: string;
  eagValue?: string;
};

export function createDefaultInput(): EstimatedAverageGlucoseInput {
  return {
    hasDiabetes: 'no',
    a1cPercent: '',
    eagValue: '',
    glucoseUnit: 'mg/dL',
    driver: 'a1c',
  };
}

export function createEmptyInput(): EstimatedAverageGlucoseInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: EstimatedAverageGlucoseInput,
  b: EstimatedAverageGlucoseInput,
): boolean {
  return (
    a.hasDiabetes === b.hasDiabetes &&
    a.a1cPercent === b.a1cPercent &&
    a.eagValue === b.eagValue &&
    a.glucoseUnit === b.glucoseUnit &&
    a.driver === b.driver
  );
}
