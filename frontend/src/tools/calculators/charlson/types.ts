/** Charlson Comorbidity Index (CCI) — Charlson et al., 1987; age-adjusted teaching version. */

export type YesNo = 'yes' | 'no' | '';

export type AgeBand = '' | 'lt50' | '50_59' | '60_69' | '70_79' | '80_plus';

export type LiverDisease = '' | 'none' | 'mild' | 'moderate_severe';

export type Diabetes = '' | 'none' | 'without_complications' | 'with_complications';

export type Malignancy = '' | 'none' | 'localized' | 'metastatic';

export interface CharlsonInput {
  ageBand: AgeBand;
  myocardialInfarction: YesNo;
  congestiveHeartFailure: YesNo;
  peripheralVascularDisease: YesNo;
  cerebrovascularDisease: YesNo;
  dementia: YesNo;
  chronicPulmonaryDisease: YesNo;
  rheumatologicDisease: YesNo;
  pepticUlcerDisease: YesNo;
  liverDisease: LiverDisease;
  diabetes: Diabetes;
  hemiplegiaOrParaplegia: YesNo;
  renalDisease: YesNo;
  malignancy: Malignancy;
  leukemia: YesNo;
  lymphoma: YesNo;
  aids: YesNo;
}

export const CHARLSON_BINARY_FIELDS = [
  'myocardialInfarction',
  'congestiveHeartFailure',
  'peripheralVascularDisease',
  'cerebrovascularDisease',
  'dementia',
  'chronicPulmonaryDisease',
  'rheumatologicDisease',
  'pepticUlcerDisease',
  'hemiplegiaOrParaplegia',
  'renalDisease',
  'leukemia',
  'lymphoma',
  'aids',
] as const;

export type CharlsonBinaryField = (typeof CHARLSON_BINARY_FIELDS)[number];

export interface CharlsonPointBreakdown {
  age: number;
  myocardialInfarction: number;
  congestiveHeartFailure: number;
  peripheralVascularDisease: number;
  cerebrovascularDisease: number;
  dementia: number;
  chronicPulmonaryDisease: number;
  rheumatologicDisease: number;
  pepticUlcerDisease: number;
  liverDisease: number;
  diabetes: number;
  hemiplegiaOrParaplegia: number;
  renalDisease: number;
  malignancy: number;
  leukemia: number;
  lymphoma: number;
  aids: number;
}

export interface CharlsonResult {
  score: number;
  points: CharlsonPointBreakdown;
  /** Fraction in [0, 1] from Charlson-derived survival model (unrounded score in formula). */
  tenYearSurvival: number;
  formattedTenYearSurvivalPercent: string;
  sourceNote: string;
  disclaimer: string;
}

export type CharlsonFieldErrors = {
  form?: string;
};

export function createDefaultInput(): CharlsonInput {
  return {
    ageBand: '',
    myocardialInfarction: '',
    congestiveHeartFailure: '',
    peripheralVascularDisease: '',
    cerebrovascularDisease: '',
    dementia: '',
    chronicPulmonaryDisease: '',
    rheumatologicDisease: '',
    pepticUlcerDisease: '',
    liverDisease: '',
    diabetes: '',
    hemiplegiaOrParaplegia: '',
    renalDisease: '',
    malignancy: '',
    leukemia: '',
    lymphoma: '',
    aids: '',
  };
}

export function createEmptyInput(): CharlsonInput {
  return createDefaultInput();
}

export function inputsEqual(a: CharlsonInput, b: CharlsonInput): boolean {
  return (
    a.ageBand === b.ageBand &&
    a.myocardialInfarction === b.myocardialInfarction &&
    a.congestiveHeartFailure === b.congestiveHeartFailure &&
    a.peripheralVascularDisease === b.peripheralVascularDisease &&
    a.cerebrovascularDisease === b.cerebrovascularDisease &&
    a.dementia === b.dementia &&
    a.chronicPulmonaryDisease === b.chronicPulmonaryDisease &&
    a.rheumatologicDisease === b.rheumatologicDisease &&
    a.pepticUlcerDisease === b.pepticUlcerDisease &&
    a.liverDisease === b.liverDisease &&
    a.diabetes === b.diabetes &&
    a.hemiplegiaOrParaplegia === b.hemiplegiaOrParaplegia &&
    a.renalDisease === b.renalDisease &&
    a.malignancy === b.malignancy &&
    a.leukemia === b.leukemia &&
    a.lymphoma === b.lymphoma &&
    a.aids === b.aids
  );
}