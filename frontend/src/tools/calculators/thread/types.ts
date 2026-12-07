export type ThreadMode = 'external' | 'internal' | 'both';

export type ExternalPosition = 'e' | 'f' | 'g' | 'h';
export type InternalPosition = 'G' | 'H';

export const PITCH_OPTIONS_MM = [
  0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.6, 0.7, 0.75, 0.8, 1.0, 1.25, 1.5,
  1.75, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0, 5.5, 6.0,
] as const;

export const EXTERNAL_MAJOR_GRADES = [4, 6, 8] as const;
export const EXTERNAL_PITCH_GRADES = [3, 4, 5, 6, 7, 8, 9] as const;
export const INTERNAL_MINOR_GRADES = [4, 5, 6, 7, 8] as const;
export const INTERNAL_PITCH_GRADES = [4, 5, 6, 7, 8] as const;

export interface ThreadInput {
  mode: ThreadMode;
  pitchMm: string;
  majorDiameterMm: string;
  extPitchGrade: string;
  extMajorGrade: string;
  extPosition: ExternalPosition;
  intPitchGrade: string;
  intMinorGrade: string;
  intPosition: InternalPosition;
  showOther: boolean;
  showTolerance: boolean;
}

export interface ThreadLimits {
  /** Internal ISO threads leave major max open (Omni). */
  majorMax: number | null;
  majorMin: number | null;
  pitchMax: number;
  pitchMin: number;
  minorMax: number | null;
  minorMin: number | null;
}

export interface ThreadResult {
  H: number;
  d: number;
  d2: number;
  d1: number;
  es: number | null;
  EI: number | null;
  Td: number | null;
  Td2: number | null;
  TD1: number | null;
  TD2: number | null;
  y: number | null;
  z: number | null;
  Rmin: number;
  external: ThreadLimits | null;
  internal: ThreadLimits | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type ThreadFieldErrors = Partial<
  Record<
    | 'pitchMm'
    | 'majorDiameterMm'
    | 'extPitchGrade'
    | 'extMajorGrade'
    | 'intPitchGrade'
    | 'intMinorGrade'
    | 'form',
    string
  >
>;

export function createDefaultInput(): ThreadInput {
  return {
    mode: 'external',
    pitchMm: '1',
    majorDiameterMm: '',
    extPitchGrade: '5',
    extMajorGrade: '6',
    extPosition: 'g',
    intPitchGrade: '6',
    intMinorGrade: '6',
    intPosition: 'H',
    showOther: false,
    showTolerance: false,
  };
}

export function createEmptyInput(): ThreadInput {
  return {
    ...createDefaultInput(),
    pitchMm: '',
    majorDiameterMm: '',
    extPitchGrade: '',
    extMajorGrade: '',
    intPitchGrade: '',
    intMinorGrade: '',
  };
}

export function inputsEqual(a: ThreadInput, b: ThreadInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
