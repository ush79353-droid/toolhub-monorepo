export type LengthUnit = 'in' | 'mm' | 'cm' | 'ft' | 'm';
export type PitchUnit = 'in' | 'mm';

export type ThreadPitchField = 'length' | 'threads' | 'tpi' | 'pitch';

export const LENGTH_UNITS: readonly {
  value: LengthUnit;
  label: string;
  toInches: number;
}[] = [
  { value: 'in', label: 'in', toInches: 1 },
  { value: 'mm', label: 'mm', toInches: 1 / 25.4 },
  { value: 'cm', label: 'cm', toInches: 1 / 2.54 },
  { value: 'ft', label: 'ft', toInches: 12 },
  { value: 'm', label: 'm', toInches: 1 / 0.0254 },
];

export const PITCH_UNITS: readonly {
  value: PitchUnit;
  label: string;
  toInches: number;
}[] = [
  { value: 'in', label: 'in', toInches: 1 },
  { value: 'mm', label: 'mm', toInches: 1 / 25.4 },
];

export interface ThreadPitchInput {
  length: string;
  lengthUnit: LengthUnit;
  threads: string;
  tpi: string;
  pitch: string;
  pitchUnit: PitchUnit;
  lastEdited: ThreadPitchField;
}

export interface ThreadPitchResult {
  lengthIn: number;
  threads: number;
  tpi: number;
  pitchIn: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type ThreadPitchFieldErrors = Partial<
  Record<ThreadPitchField | 'form', string>
>;

export function createDefaultInput(): ThreadPitchInput {
  return {
    length: '',
    lengthUnit: 'in',
    threads: '',
    tpi: '',
    pitch: '',
    pitchUnit: 'in',
    lastEdited: 'length',
  };
}

export function createEmptyInput(): ThreadPitchInput {
  return createDefaultInput();
}

export function inputsEqual(a: ThreadPitchInput, b: ThreadPitchInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
