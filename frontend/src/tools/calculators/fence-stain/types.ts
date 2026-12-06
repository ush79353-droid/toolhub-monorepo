export type FenceStainType = 'picket' | 'box';
export type StainSides = 'one' | 'both';
export type StainFinish = 'transparent' | 'solid';

export interface FenceStainInput {
  fenceType: FenceStainType;
  lengthM: string;
  heightM: string;
  sides: StainSides;
  finish: StainFinish;
  coverageM2PerL: string;
  pricePerL: string;
}

export interface FenceStainResult {
  faceAreaM2: number;
  stainAreaM2: number;
  coats: number;
  liters: number;
  totalCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type FenceStainFieldErrors = Partial<
  Record<keyof FenceStainInput | 'form', string>
>;

export function createDefaultInput(): FenceStainInput {
  return {
    fenceType: 'picket',
    lengthM: '',
    heightM: '',
    sides: 'one',
    finish: 'transparent',
    coverageM2PerL: '8',
    pricePerL: '',
  };
}

export function createEmptyInput(): FenceStainInput {
  return {
    fenceType: 'picket',
    lengthM: '',
    heightM: '',
    sides: 'one',
    finish: 'transparent',
    coverageM2PerL: '',
    pricePerL: '',
  };
}

export function inputsEqual(a: FenceStainInput, b: FenceStainInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
