export type GlucoseUnit = 'mg/dL' | 'mmol/L';
export type A1cUnit = '%';
export type A1cDriver = 'a1c' | 'eag';

export type A1cCategory = 'normal' | 'prediabetes' | 'diabetes' | 'unknown';

export interface A1cHemoglobinInput {
  a1cPercent: string;
  eagValue: string;
  glucoseUnit: GlucoseUnit;
  driver: A1cDriver;
}

export interface A1cHemoglobinResult {
  a1cPercent: number;
  eagMgDl: number;
  eagDisplay: number;
  glucoseUnit: GlucoseUnit;
  category: A1cCategory;
  categoryLabel: string;
  formattedA1c: string;
  formattedEag: string;
  disclaimer: string;
}

export type A1cHemoglobinFieldErrors = {
  form?: string;
  a1cPercent?: string;
  eagValue?: string;
};

export function createDefaultInput(): A1cHemoglobinInput {
  return {
    a1cPercent: '',
    eagValue: '',
    glucoseUnit: 'mg/dL',
    driver: 'a1c',
  };
}

export function createEmptyInput(): A1cHemoglobinInput {
  return createDefaultInput();
}

export function inputsEqual(a: A1cHemoglobinInput, b: A1cHemoglobinInput): boolean {
  return (
    a.a1cPercent === b.a1cPercent &&
    a.eagValue === b.eagValue &&
    a.glucoseUnit === b.glucoseUnit &&
    a.driver === b.driver
  );
}
