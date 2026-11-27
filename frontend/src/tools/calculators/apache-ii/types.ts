/** APACHE II — educational ICU severity score (Knaus 1985). */

export type YesNo = 'yes' | 'no';
export type RenalFailure = 'none' | 'acute' | 'chronic';
export type Fio2Branch = 'lt50' | 'gte50';
export type PaO2Band = 'lt55' | '55-60' | '61-70' | 'gt70';
export type SurgeryCategory = 'none' | 'elective' | 'emergency';
export type TempUnit = 'C' | 'F';

export interface ApacheIiInput {
  age: number | null;
  organInsufficiency: YesNo | null;
  surgeryCategory: SurgeryCategory;
  renalFailure: RenalFailure | null;
  temperature: number | null;
  temperatureUnit: TempUnit;
  gcs: number | null;
  map: number | null;
  heartRate: number | null;
  respiratoryRate: number | null;
  fio2Branch: Fio2Branch | null;
  pao2Band: PaO2Band | null;
  aaGradient: number | null;
  hematocrit: number | null;
  wbcPerUl: number | null;
  arterialPh: number | null;
  potassium: number | null;
  sodium: number | null;
  creatinine: number | null;
}

export interface ApacheIiResult {
  total: number;
  acutePhysiology: number;
  agePoints: number;
  chronicHealthPoints: number;
  gcsPoints: number;
  explanation: string;
  disclaimer: string;
  sourceNote: string;
}

export type ApacheIiFieldErrors = Record<string, string | undefined>;

export function createDefaultInput(): ApacheIiInput {
  return {
    age: null,
    organInsufficiency: 'no',
    surgeryCategory: 'none',
    renalFailure: 'none',
    temperature: null,
    temperatureUnit: 'C',
    gcs: null,
    map: null,
    heartRate: null,
    respiratoryRate: null,
    fio2Branch: 'lt50',
    pao2Band: null,
    aaGradient: null,
    hematocrit: null,
    wbcPerUl: null,
    arterialPh: null,
    potassium: null,
    sodium: null,
    creatinine: null,
  };
}

export function createEmptyInput(): ApacheIiInput {
  return createDefaultInput();
}

export function inputsEqual(a: ApacheIiInput, b: ApacheIiInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
