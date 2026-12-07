export interface WoodFenceInput {
  lengthM: string;
  postSpacingM: string;
  heightM: string;
  railsPerSection: string;
  picketWidthCm: string;
  picketSpacingCm: string;
}

export interface WoodFenceResult {
  posts: number;
  sections: number;
  postLengthM: number;
  rails: number;
  pickets: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type WoodFenceFieldErrors = Partial<
  Record<keyof WoodFenceInput | 'form', string>
>;

export function createDefaultInput(): WoodFenceInput {
  return {
    lengthM: '10',
    postSpacingM: '2.5',
    heightM: '1.8',
    railsPerSection: '2',
    picketWidthCm: '10',
    picketSpacingCm: '2',
  };
}

export function createEmptyInput(): WoodFenceInput {
  return {
    lengthM: '',
    postSpacingM: '',
    heightM: '',
    railsPerSection: '',
    picketWidthCm: '',
    picketSpacingCm: '',
  };
}

export function inputsEqual(a: WoodFenceInput, b: WoodFenceInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
