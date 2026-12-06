export interface FenceInput {
  lengthM: string;
  postSpacingM: string;
  heightM: string;
  railsPerSection: string;
  picketWidthCm: string;
  picketSpacingCm: string;
}

export interface FenceResult {
  posts: number;
  sections: number;
  postLengthM: number;
  rails: number;
  pickets: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type FenceFieldErrors = Partial<
  Record<keyof FenceInput | 'form', string>
>;

export function createDefaultInput(): FenceInput {
  return {
    lengthM: '',
    postSpacingM: '2.5',
    heightM: '',
    railsPerSection: '2',
    picketWidthCm: '',
    picketSpacingCm: '',
  };
}

export function createEmptyInput(): FenceInput {
  return {
    lengthM: '',
    postSpacingM: '',
    heightM: '',
    railsPerSection: '',
    picketWidthCm: '',
    picketSpacingCm: '',
  };
}

export function inputsEqual(a: FenceInput, b: FenceInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
