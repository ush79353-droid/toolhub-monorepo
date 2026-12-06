/** AC tonnage — quick ENERGY STAR estimate + simplified Manual J. */

export type LengthUnit = 'ft' | 'm';
export type AreaUnit = 'sqft' | 'sqm';
export type Method = 'quick' | 'manualJ';
export type RoomType =
  | 'living'
  | 'bedroom'
  | 'kitchen'
  | 'dining'
  | 'bathroom'
  | 'office'
  | 'other';
export type Sunlight = 'shaded' | 'normal' | 'sunny';
export type Insulation = 'average' | 'good';

export interface AcTonnageInput {
  method: Method;
  length: string;
  width: string;
  lengthUnit: LengthUnit;
  floorArea: string;
  areaUnit: AreaUnit;
  ceilingHeight: string;
  heightUnit: LengthUnit;
  roomType: RoomType;
  sunlight: Sunlight;
  insulation: Insulation;
  occupants: string;
  windows: string;
  exteriorDoors: string;
}

export interface AcTonnageResult {
  method: Method;
  floorAreaSqFt: number;
  ceilingHeightFt: number;
  coolingBtuPerHour: number;
  tonnageTons: number;
  formattedTons: string;
  formattedBtu: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type AcTonnageFieldErrors = {
  form?: string;
  length?: string;
  width?: string;
  floorArea?: string;
  ceilingHeight?: string;
  occupants?: string;
  windows?: string;
  exteriorDoors?: string;
};

export function createDefaultInput(): AcTonnageInput {
  return {
    method: 'quick',
    length: '',
    width: '',
    lengthUnit: 'ft',
    floorArea: '',
    areaUnit: 'sqft',
    ceilingHeight: '8',
    heightUnit: 'ft',
    roomType: 'living',
    sunlight: 'normal',
    insulation: 'average',
    occupants: '2',
    windows: '0',
    exteriorDoors: '0',
  };
}

export function createEmptyInput(): AcTonnageInput {
  return {
    ...createDefaultInput(),
    ceilingHeight: '',
    occupants: '',
    windows: '',
    exteriorDoors: '',
  };
}

export function inputsEqual(a: AcTonnageInput, b: AcTonnageInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
