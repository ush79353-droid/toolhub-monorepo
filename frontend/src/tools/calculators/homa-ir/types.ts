export type GlucoseUnit = 'mg/dL' | 'mmol/L';

export interface HomaIrInput {
  fastingGlucose: string;
  glucoseUnit: GlucoseUnit;
  fastingInsulin: string;
}

export interface HomaIrResult {
  glucoseMgDl: number;
  insulinUuMl: number;
  homaIr: number;
  quicki: number;
  formattedHomaIr: string;
  formattedQuicki: string;
  disclaimer: string;
}

export type HomaIrFieldErrors = {
  form?: string;
  fastingGlucose?: string;
  fastingInsulin?: string;
};

export function createDefaultInput(): HomaIrInput {
  return {
    fastingGlucose: '',
    glucoseUnit: 'mg/dL',
    fastingInsulin: '',
  };
}

export function createEmptyInput(): HomaIrInput {
  return createDefaultInput();
}

export function inputsEqual(a: HomaIrInput, b: HomaIrInput): boolean {
  return (
    a.fastingGlucose === b.fastingGlucose &&
    a.glucoseUnit === b.glucoseUnit &&
    a.fastingInsulin === b.fastingInsulin
  );
}
