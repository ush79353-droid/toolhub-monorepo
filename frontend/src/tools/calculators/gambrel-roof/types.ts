export type GambrelMethod = 'half-circle' | 'two-pitch';

export interface GambrelRoofInput {
  method: GambrelMethod;
  lengthM: string;
  widthM: string;
  heightM: string;
  eavesM: string;
  gableM: string;
  upperAngleDeg: string;
  lowerAngleDeg: string;
  lowerRunM: string;
}

export interface GambrelRoofResult {
  method: GambrelMethod;
  lengthM: number;
  widthM: number;
  heightM: number;
  eavesM: number;
  gableM: number;
  upperAngleDeg: number;
  upperPitchPercent: number;
  upperPitchX12: number;
  upperRunM: number;
  upperRiseM: number;
  upperRafterM: number;
  upperAreaM2: number;
  lowerAngleDeg: number;
  lowerPitchPercent: number;
  lowerPitchX12: number;
  lowerRunM: number;
  lowerRiseM: number;
  lowerRafterM: number;
  lowerRafterTotalM: number;
  lowerAreaM2: number;
  totalAreaM2: number;
  atticVolumeM3: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type GambrelRoofFieldErrors = Partial<
  Record<keyof GambrelRoofInput | 'form', string>
>;

export function createDefaultInput(): GambrelRoofInput {
  return {
    method: 'half-circle',
    lengthM: '',
    widthM: '',
    heightM: '',
    eavesM: '0',
    gableM: '0',
    upperAngleDeg: '',
    lowerAngleDeg: '',
    lowerRunM: '',
  };
}

export function createEmptyInput(): GambrelRoofInput {
  return {
    method: 'half-circle',
    lengthM: '',
    widthM: '',
    heightM: '',
    eavesM: '',
    gableM: '',
    upperAngleDeg: '',
    lowerAngleDeg: '',
    lowerRunM: '',
  };
}

export function inputsEqual(a: GambrelRoofInput, b: GambrelRoofInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
