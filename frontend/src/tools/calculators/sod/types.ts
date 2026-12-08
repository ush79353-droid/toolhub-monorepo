export interface SodInput {
  lengthM: string;
  widthM: string;
  wastePercent: string;
  rollLengthM: string;
  rollWidthM: string;
  pricePerM2Pkr: string;
}

export interface SodResult {
  fieldAreaM2: number;
  areaWithWasteM2: number;
  rollAreaM2: number;
  rollsNeeded: number;
  totalCostPkr: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type SodFieldErrors = Partial<Record<keyof SodInput | 'form', string>>;

export function createDefaultInput(): SodInput {
  return {
    lengthM: '10',
    widthM: '5',
    wastePercent: '10',
    rollLengthM: '2',
    rollWidthM: '0.5',
    pricePerM2Pkr: '',
  };
}

export function createEmptyInput(): SodInput {
  return {
    lengthM: '',
    widthM: '',
    wastePercent: '10',
    rollLengthM: '2',
    rollWidthM: '0.5',
    pricePerM2Pkr: '',
  };
}
