import type { NosingShape, StairCarpetResult } from './calculation';

export type { NosingShape, StairCarpetResult };

export interface StairCarpetInput {
  steps: string;
  riserCm: string;
  treadCm: string;
  landingCm: string;
  widthCm: string;
  withNosing: boolean;
  nosingShape: NosingShape;
  nosingThicknessCm: string;
  nosingOverhangCm: string;
  extraLengthCm: string;
  extraWidthCm: string;
  showCosts: boolean;
  pricePerM2: string;
}

export type StairCarpetFieldErrors = Partial<
  Record<keyof StairCarpetInput | 'form', string>
>;

export function createDefaultInput(): StairCarpetInput {
  return {
    steps: '',
    riserCm: '',
    treadCm: '',
    landingCm: '',
    widthCm: '',
    withNosing: false,
    nosingShape: 'rounded',
    nosingThicknessCm: '2',
    nosingOverhangCm: '2.5',
    extraLengthCm: '',
    extraWidthCm: '',
    showCosts: false,
    pricePerM2: '',
  };
}

export function createEmptyInput(): StairCarpetInput {
  return createDefaultInput();
}

export function inputsEqual(a: StairCarpetInput, b: StairCarpetInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
