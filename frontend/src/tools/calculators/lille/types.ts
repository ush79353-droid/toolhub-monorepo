export type CreatinineUnit = 'mg/dL' | 'umol/L';
export type AlbuminUnit = 'g/L' | 'g/dL';
export type BilirubinUnit = 'umol/L' | 'mg/dL';

export interface LilleInput {
  ageYears: string;
  ptSec: string;
  creatinine: string;
  creatinineUnit: CreatinineUnit;
  albumin: string;
  albuminUnit: AlbuminUnit;
  bilirubinDay0: string;
  bilirubinDay7: string;
  bilirubinUnit: BilirubinUnit;
}

export interface LilleResult {
  score: number;
  formattedScore: string;
  linearPredictorR: number;
  renalInsufficiency: 0 | 1;
  interpretation: string;
  disclaimer: string;
}

export type LilleFieldErrors = {
  form?: string;
  ageYears?: string;
  ptSec?: string;
  creatinine?: string;
  albumin?: string;
  bilirubinDay0?: string;
  bilirubinDay7?: string;
};

export function createDefaultInput(): LilleInput {
  return {
    ageYears: '',
    ptSec: '',
    creatinine: '',
    creatinineUnit: 'mg/dL',
    albumin: '',
    albuminUnit: 'g/L',
    bilirubinDay0: '',
    bilirubinDay7: '',
    bilirubinUnit: 'umol/L',
  };
}

export function createEmptyInput(): LilleInput {
  return createDefaultInput();
}

export function inputsEqual(a: LilleInput, b: LilleInput): boolean {
  return (
    a.ageYears === b.ageYears &&
    a.ptSec === b.ptSec &&
    a.creatinine === b.creatinine &&
    a.creatinineUnit === b.creatinineUnit &&
    a.albumin === b.albumin &&
    a.albuminUnit === b.albuminUnit &&
    a.bilirubinDay0 === b.bilirubinDay0 &&
    a.bilirubinDay7 === b.bilirubinDay7 &&
    a.bilirubinUnit === b.bilirubinUnit
  );
}
