/** Carpet area × price estimator (Omni construction worksheet). */

export type LengthUnit = 'm' | 'cm' | 'mm' | 'ft' | 'in' | 'yd';
export type AreaUnit = 'm2' | 'ft2' | 'yd2';
export type CarpetShape =
  | 'rectangle'
  | 'circle'
  | 'ellipse'
  | 'pentagon'
  | 'hexagon'
  | 'other';

export interface CarpetInput {
  shape: CarpetShape;
  length: string;
  width: string;
  radius: string;
  axisA: string;
  axisB: string;
  side: string;
  areaManual: string;
  dimUnit: LengthUnit;
  areaUnit: AreaUnit;
  pricePerArea: string;
}

export interface CarpetResult {
  areaM2: number;
  areaDisplay: number;
  areaUnit: AreaUnit;
  pricePerM2: number;
  cost: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CarpetFieldErrors = {
  form?: string;
  length?: string;
  width?: string;
  radius?: string;
  axisA?: string;
  axisB?: string;
  side?: string;
  areaManual?: string;
  pricePerArea?: string;
};

export function createDefaultInput(): CarpetInput {
  return {
    shape: 'rectangle',
    length: '',
    width: '',
    radius: '',
    axisA: '',
    axisB: '',
    side: '',
    areaManual: '',
    dimUnit: 'm',
    areaUnit: 'm2',
    pricePerArea: '',
  };
}

export function createEmptyInput(): CarpetInput {
  return createDefaultInput();
}

export function inputsEqual(a: CarpetInput, b: CarpetInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
