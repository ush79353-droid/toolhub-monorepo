/** Educational EtG explainer — quantitative urine estimates unavailable. */

export type Sex = 'female' | 'male';
export type WeightUnit = 'kg' | 'lb';

export interface EtgInput {
  sex: Sex;
  drinksRaw: string;
  weightRaw: string;
  weightUnit: WeightUnit;
  hoursRaw: string;
  minutesRaw: string;
}

export interface EtgResult {
  /** Always null — drinks→urine EtG lacks verified public coefficients here. */
  currentEtgNgMl: null;
  timeTo500: null;
  timeToZero: null;
  unavailableReason: string;
  assayNote: string;
  disclaimer: string;
  sourceNote: string;
}

export type EtgFieldErrors = {
  drinksRaw?: string;
  weightRaw?: string;
  hoursRaw?: string;
  minutesRaw?: string;
};

export function createDefaultInput(): EtgInput {
  return {
    sex: 'male',
    drinksRaw: '',
    weightRaw: '',
    weightUnit: 'kg',
    hoursRaw: '',
    minutesRaw: '',
  };
}

export function createEmptyInput(): EtgInput {
  return createDefaultInput();
}

export function inputsEqual(a: EtgInput, b: EtgInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
