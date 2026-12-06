export type PitchMode = 'external' | 'internal' | 'both';
export type ExternalPosition = 'e' | 'f' | 'g' | 'h';
export type InternalPosition = 'G' | 'H';
export type ToleranceGrade = '3' | '4' | '5' | '6' | '7' | '8' | '9';

export interface PitchDiameterInput {
  mode: PitchMode;
  pitchMm: string;
  majorDiameterMm: string;
  externalGrade: ToleranceGrade;
  externalPosition: ExternalPosition;
  internalGrade: ToleranceGrade;
  internalPosition: InternalPosition;
}

export interface PitchDiameterBand {
  basicMm: number;
  maxMm: number;
  minMm: number;
  deviationMm: number;
  toleranceMm: number;
}

export interface PitchDiameterResult {
  basicPitchDiameterMm: number;
  threadHeightMm: number;
  basicMinorDiameterMm: number;
  external: PitchDiameterBand | null;
  internal: PitchDiameterBand | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PitchDiameterFieldErrors = Partial<
  Record<keyof PitchDiameterInput | 'form', string>
>;

export const PITCH_OPTIONS_MM = [
  '0.2',
  '0.25',
  '0.3',
  '0.35',
  '0.4',
  '0.45',
  '0.5',
  '0.6',
  '0.7',
  '0.75',
  '0.8',
  '1',
  '1.25',
  '1.5',
  '1.75',
  '2',
  '2.5',
  '3',
  '3.5',
  '4',
  '4.5',
  '5',
  '5.5',
  '6',
] as const;

export function createDefaultInput(): PitchDiameterInput {
  return {
    mode: 'external',
    pitchMm: '1.5',
    majorDiameterMm: '',
    externalGrade: '6',
    externalPosition: 'g',
    internalGrade: '6',
    internalPosition: 'H',
  };
}

export function createEmptyInput(): PitchDiameterInput {
  return {
    mode: 'external',
    pitchMm: '',
    majorDiameterMm: '',
    externalGrade: '6',
    externalPosition: 'g',
    internalGrade: '6',
    internalPosition: 'H',
  };
}

export function inputsEqual(
  a: PitchDiameterInput,
  b: PitchDiameterInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
