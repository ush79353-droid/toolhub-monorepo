export interface FlooringInput {
  lengthM: string;
  widthM: string;
  wastePercent: string;
  pricePerM2: string;
}

export interface FlooringResult {
  roomAreaM2: number;
  wastePercent: number;
  materialAreaM2: number;
  pricePerM2: number | null;
  totalCostPkr: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type FlooringFieldErrors = Partial<
  Record<keyof FlooringInput | 'form', string>
>;

export function createDefaultInput(): FlooringInput {
  return {
    lengthM: '5',
    widthM: '4',
    wastePercent: '5',
    pricePerM2: '',
  };
}

export function createEmptyInput(): FlooringInput {
  return {
    lengthM: '',
    widthM: '',
    wastePercent: '5',
    pricePerM2: '',
  };
}

export function inputsEqual(a: FlooringInput, b: FlooringInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
