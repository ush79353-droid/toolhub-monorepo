export type GlucoseUnit = 'mg/dL' | 'mmol/L';
export type BloodSugarDriver = 'glucose' | 'converted';

export interface BloodSugarInput {
  glucoseValue: string;
  glucoseUnit: GlucoseUnit;
  convertedValue: string;
  convertedUnit: GlucoseUnit;
  driver: BloodSugarDriver;
}

export interface BloodSugarResult {
  glucoseMgDl: number;
  glucoseDisplay: number;
  convertedDisplay: number;
  glucoseUnit: GlucoseUnit;
  convertedUnit: GlucoseUnit;
  formattedGlucose: string;
  formattedConverted: string;
  disclaimer: string;
}

export type BloodSugarFieldErrors = {
  glucoseValue?: string;
  convertedValue?: string;
  form?: string;
};

export function createDefaultInput(): BloodSugarInput {
  return {
    glucoseValue: '',
    glucoseUnit: 'mmol/L',
    convertedValue: '',
    convertedUnit: 'mg/dL',
    driver: 'glucose',
  };
}

export function createEmptyInput(): BloodSugarInput {
  return createDefaultInput();
}

export function inputsEqual(a: BloodSugarInput, b: BloodSugarInput): boolean {
  return (
    a.glucoseValue === b.glucoseValue &&
    a.glucoseUnit === b.glucoseUnit &&
    a.convertedValue === b.convertedValue &&
    a.convertedUnit === b.convertedUnit &&
    a.driver === b.driver
  );
}
