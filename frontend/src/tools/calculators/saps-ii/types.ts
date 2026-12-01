/** SAPS II (Le Gall 1993) — first-day physiology + chronic/admission. */

export type TempUnit = 'C' | 'F';
export type UrineUnit = 'mL/day' | 'L/day';
export type UreaMode = 'bun' | 'urea';
export type ChronicDisease = 'none' | 'metastatic' | 'hematologic' | 'aids';
export type AdmissionType = 'scheduled' | 'medical' | 'unscheduled';

export interface SapsIiInput {
  ageRaw: string;
  hrRaw: string;
  sbpRaw: string;
  tempRaw: string;
  tempUnit: TempUnit;
  gcsRaw: string;
  ventilated: boolean;
  pao2Fio2Raw: string;
  urineRaw: string;
  urineUnit: UrineUnit;
  ureaMode: UreaMode;
  ureaRaw: string;
  sodiumRaw: string;
  potassiumRaw: string;
  bicarbonateRaw: string;
  bilirubinRaw: string;
  wbcRaw: string;
  chronic: ChronicDisease;
  admission: AdmissionType;
}

export interface SapsIiResult {
  totalScore: number;
  mortalityPercent: number;
  formulaNote: string;
  disclaimer: string;
}

export type SapsIiFieldErrors = {
  ageRaw?: string;
  hrRaw?: string;
  sbpRaw?: string;
  tempRaw?: string;
  gcsRaw?: string;
  pao2Fio2Raw?: string;
  urineRaw?: string;
  ureaRaw?: string;
  sodiumRaw?: string;
  potassiumRaw?: string;
  bicarbonateRaw?: string;
  bilirubinRaw?: string;
  wbcRaw?: string;
};

export function createDefaultInput(): SapsIiInput {
  return {
    ageRaw: '',
    hrRaw: '',
    sbpRaw: '',
    tempRaw: '',
    tempUnit: 'C',
    gcsRaw: '',
    ventilated: false,
    pao2Fio2Raw: '',
    urineRaw: '',
    urineUnit: 'mL/day',
    ureaMode: 'bun',
    ureaRaw: '',
    sodiumRaw: '',
    potassiumRaw: '',
    bicarbonateRaw: '',
    bilirubinRaw: '',
    wbcRaw: '',
    chronic: 'none',
    admission: 'scheduled',
  };
}

export function createEmptyInput(): SapsIiInput {
  return createDefaultInput();
}

export function inputsEqual(a: SapsIiInput, b: SapsIiInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
