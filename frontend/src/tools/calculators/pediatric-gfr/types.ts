/** Legacy CKiD / bedside Schwartz pediatric eGFR (age-free card). */

export type Sex = 'female' | 'male';
export type HeightUnit = 'cm' | 'in';
export type CreatinineUnit = 'mg/dL' | 'µmol/L';

export interface PediatricGfrInput {
  sex: Sex;
  heightRaw: string;
  heightUnit: HeightUnit;
  creatinineRaw: string;
  creatinineUnit: CreatinineUnit;
  cystatinRaw: string;
  bunRaw: string;
}

export interface PediatricGfrMethodResult {
  name: string;
  value: number;
  available: boolean;
  missing?: string;
}

export interface PediatricGfrResult {
  bedside: PediatricGfrMethodResult;
  cystatinOnly: PediatricGfrMethodResult;
  combined: PediatricGfrMethodResult;
  formulaNote: string;
  disclaimer: string;
}

export type PediatricGfrFieldErrors = {
  heightRaw?: string;
  creatinineRaw?: string;
  cystatinRaw?: string;
  bunRaw?: string;
};

export function createDefaultInput(): PediatricGfrInput {
  return {
    sex: 'female',
    heightRaw: '',
    heightUnit: 'cm',
    creatinineRaw: '',
    creatinineUnit: 'mg/dL',
    cystatinRaw: '',
    bunRaw: '',
  };
}

export function createEmptyInput(): PediatricGfrInput {
  return createDefaultInput();
}

export function inputsEqual(a: PediatricGfrInput, b: PediatricGfrInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
