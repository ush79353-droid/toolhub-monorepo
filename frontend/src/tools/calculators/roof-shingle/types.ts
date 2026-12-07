export type PitchEntryMode = 'x12' | 'percentOrDegrees';
export type PitchAltUnit = 'percent' | 'degrees';

export interface RoofShingleInput {
  lengthM: string;
  widthM: string;
  pitchEntry: PitchEntryMode;
  pitchX12: string;
  pitchAltUnit: PitchAltUnit;
  pitchAltValue: string;
  bundleCoverageM2: string;
  bundleSize: string;
}

export interface RoofShingleResult {
  footprintM2: number;
  multiplier: number;
  roofAreaM2: number;
  roofSquares: number;
  bundles: number;
  shingles: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type RoofShingleFieldErrors = Partial<
  Record<keyof RoofShingleInput | 'form', string>
>;

export function createDefaultInput(): RoofShingleInput {
  return {
    lengthM: '',
    widthM: '',
    pitchEntry: 'x12',
    pitchX12: '2',
    pitchAltUnit: 'percent',
    pitchAltValue: '',
    bundleCoverageM2: '2.3',
    bundleSize: '29',
  };
}

export function createEmptyInput(): RoofShingleInput {
  return {
    ...createDefaultInput(),
    pitchX12: '',
    bundleCoverageM2: '',
    bundleSize: '',
  };
}

export function inputsEqual(a: RoofShingleInput, b: RoofShingleInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
