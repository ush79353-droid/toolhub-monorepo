export interface RebarInput {
  lengthM: string;
  widthM: string;
  spacingCm: string;
  edgeCm: string;
  pricePerMPkr: string;
  stockLengthM: string;
  priceEachPkr: string;
}

export interface RebarResult {
  gridLengthM: number;
  gridWidthM: number;
  barsAlongLength: number;
  barsAlongWidth: number;
  totalLengthM: number;
  pieces: number;
  priceEachPkr: number;
  totalCostPkr: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type RebarFieldErrors = Partial<Record<keyof RebarInput | 'form', string>>;

export function createDefaultInput(): RebarInput {
  return {
    lengthM: '',
    widthM: '',
    spacingCm: '40',
    edgeCm: '8',
    pricePerMPkr: '2',
    stockLengthM: '6',
    priceEachPkr: '12',
  };
}

export function createEmptyInput(): RebarInput {
  return {
    lengthM: '',
    widthM: '',
    spacingCm: '',
    edgeCm: '',
    pricePerMPkr: '',
    stockLengthM: '',
    priceEachPkr: '',
  };
}

export function inputsEqual(a: RebarInput, b: RebarInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
