/** Aluminum weight from alloy density × shape volume × quantity. */

export type LengthUnit = 'm' | 'cm' | 'mm' | 'ft' | 'in';
export type MassUnit = 'kg' | 'lb';
export type AlloyId =
  | 'average'
  | 'alclad'
  | '1100'
  | '2011'
  | '2014'
  | '2024'
  | '3003'
  | '5052'
  | '5083'
  | '5086'
  | '6061'
  | '6063'
  | '7050'
  | '7075';

export type ShapeId =
  | 'rectangular'
  | 'circular'
  | 'hexagonal'
  | 'pipe'
  | 'sphere'
  | 'wire';

export interface AluminumWeightInput {
  alloy: AlloyId;
  shape: ShapeId;
  length: string;
  width: string;
  thickness: string;
  diameter: string;
  outerDiameter: string;
  wallThickness: string;
  lengthUnit: LengthUnit;
  pieces: string;
  massUnit: MassUnit;
}

export interface AluminumWeightResult {
  volumeM3: number;
  densityKgPerM3: number;
  pieces: number;
  totalWeightKg: number;
  formattedWeight: string;
  massUnit: MassUnit;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type AluminumWeightFieldErrors = {
  form?: string;
  length?: string;
  width?: string;
  thickness?: string;
  diameter?: string;
  outerDiameter?: string;
  wallThickness?: string;
  pieces?: string;
};

export function createDefaultInput(): AluminumWeightInput {
  return {
    alloy: 'average',
    shape: 'rectangular',
    length: '',
    width: '',
    thickness: '',
    diameter: '',
    outerDiameter: '',
    wallThickness: '',
    lengthUnit: 'm',
    pieces: '1',
    massUnit: 'kg',
  };
}

export function createEmptyInput(): AluminumWeightInput {
  return { ...createDefaultInput(), pieces: '' };
}

export function inputsEqual(
  a: AluminumWeightInput,
  b: AluminumWeightInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
