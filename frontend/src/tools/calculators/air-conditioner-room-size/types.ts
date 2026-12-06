/** Air conditioner room-size / BTU worksheet. */

export type LengthUnit = 'm' | 'ft';
export type AreaUnit = 'sqm' | 'sqft';
export type Mode = 'purchase' | 'check';
export type RoomType =
  | 'bedroom'
  | 'living'
  | 'kitchen'
  | 'dining'
  | 'office'
  | 'other';
export type Sunlight = 'shaded' | 'normal' | 'sunny';
export type CapacityUnit = 'btu' | 'w';

export interface AcRoomSizeInput {
  mode: Mode;
  roomType: RoomType;
  sunlight: Sunlight;
  occupants: string;
  length: string;
  width: string;
  lengthUnit: LengthUnit;
  floorArea: string;
  areaUnit: AreaUnit;
  ceilingHeight: string;
  heightUnit: LengthUnit;
  currentCapacity: string;
  currentCapacityUnit: CapacityUnit;
}

export interface AcRoomSizeResult {
  mode: Mode;
  floorAreaSqFt: number;
  recommendedBtuPerHour: number;
  recommendedWatts: number;
  formattedBtu: string;
  formattedWatts: string;
  currentBtuPerHour: number | null;
  checkStatus: 'undersized' | 'ok' | 'oversized' | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type AcRoomSizeFieldErrors = {
  form?: string;
  length?: string;
  width?: string;
  floorArea?: string;
  ceilingHeight?: string;
  occupants?: string;
  currentCapacity?: string;
};

export function createDefaultInput(): AcRoomSizeInput {
  return {
    mode: 'purchase',
    roomType: 'bedroom',
    sunlight: 'normal',
    occupants: '2',
    length: '',
    width: '',
    lengthUnit: 'm',
    floorArea: '',
    areaUnit: 'sqm',
    ceilingHeight: '',
    heightUnit: 'm',
    currentCapacity: '',
    currentCapacityUnit: 'btu',
  };
}

export function createEmptyInput(): AcRoomSizeInput {
  return {
    ...createDefaultInput(),
    occupants: '',
  };
}

export function inputsEqual(a: AcRoomSizeInput, b: AcRoomSizeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
