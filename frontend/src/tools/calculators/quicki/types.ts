export type GlucoseUnit = 'mg/dL' | 'mmol/L';

export interface QuickiInput {
  fastingInsulin: string;
  fastingGlucose: string;
  glucoseUnit: GlucoseUnit;
}

export interface QuickiResult {
  quicki: number;
  formattedQuicki: string;
  disclaimer: string;
}

export type QuickiFieldErrors = {
  form?: string;
  fastingInsulin?: string;
  fastingGlucose?: string;
};

export function createDefaultInput(): QuickiInput {
  return {
    fastingInsulin: '',
    fastingGlucose: '',
    glucoseUnit: 'mg/dL',
  };
}

export function createEmptyInput(): QuickiInput {
  return createDefaultInput();
}

export function inputsEqual(a: QuickiInput, b: QuickiInput): boolean {
  return (
    a.fastingInsulin === b.fastingInsulin &&
    a.fastingGlucose === b.fastingGlucose &&
    a.glucoseUnit === b.glucoseUnit
  );
}
