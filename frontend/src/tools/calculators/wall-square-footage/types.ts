export type WallShape = 'rectangle' | 'square' | 'other';

export interface WallSquareFootageInput {
  shape: WallShape;
  wall1M: string;
  wall2M: string;
  totalLengthM: string;
  ceilingHeightM: string;
  doorCount: string;
  windowCount: string;
  setOpeningDims: boolean;
  doorAreaM2: string;
  windowAreaM2: string;
}

export interface WallSquareFootageResult {
  perimeterM: number;
  grossAreaM2: number;
  openingsAreaM2: number;
  wallFootageM2: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type WallSquareFootageFieldErrors = Partial<
  Record<keyof WallSquareFootageInput | 'form', string>
>;

export const DEFAULT_DOOR_AREA_M2 = 1.95;
export const DEFAULT_WINDOW_AREA_M2 = 1.11;

export function createDefaultInput(): WallSquareFootageInput {
  return {
    shape: 'rectangle',
    wall1M: '',
    wall2M: '',
    totalLengthM: '',
    ceilingHeightM: '2.4',
    doorCount: '0',
    windowCount: '0',
    setOpeningDims: false,
    doorAreaM2: String(DEFAULT_DOOR_AREA_M2),
    windowAreaM2: String(DEFAULT_WINDOW_AREA_M2),
  };
}

export function createEmptyInput(): WallSquareFootageInput {
  return {
    ...createDefaultInput(),
    ceilingHeightM: '',
    doorCount: '',
    windowCount: '',
  };
}

export function inputsEqual(
  a: WallSquareFootageInput,
  b: WallSquareFootageInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
