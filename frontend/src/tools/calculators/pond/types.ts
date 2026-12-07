export type PondShape = 'rectangle' | 'circle' | 'oval';

export interface PondInput {
  shape: PondShape;
  lengthM: string;
  widthM: string;
  diameterM: string;
  depthM: string;
  overlapM: string;
  linerPricePerM2: string;
  waterPricePerL: string;
}

export interface PondResult {
  shape: PondShape;
  pondAreaM2: number;
  volumeL: number;
  linerWidthM: number;
  linerLengthM: number;
  linerAreaM2: number;
  overlapM: number;
  linerCost: number | null;
  waterCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PondFieldErrors = Partial<
  Record<keyof PondInput | 'form', string>
>;

export function createDefaultInput(): PondInput {
  return {
    shape: 'rectangle',
    lengthM: '',
    widthM: '',
    diameterM: '',
    depthM: '',
    overlapM: '0.5',
    linerPricePerM2: '',
    waterPricePerL: '',
  };
}

export function createEmptyInput(): PondInput {
  return {
    shape: 'rectangle',
    lengthM: '',
    widthM: '',
    diameterM: '',
    depthM: '',
    overlapM: '',
    linerPricePerM2: '',
    waterPricePerL: '',
  };
}

export function inputsEqual(a: PondInput, b: PondInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
