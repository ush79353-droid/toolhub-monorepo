export interface PrivacyFenceInput {
  lengthM: string;
  postSpacingM: string;
  heightM: string;
  railsPerSection: string;
  picketWidthCm: string;
  picketSpacingCm: string;
}

export interface PrivacyFenceResult {
  posts: number;
  sections: number;
  postLengthM: number;
  rails: number;
  pickets: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PrivacyFenceFieldErrors = Partial<
  Record<keyof PrivacyFenceInput | 'form', string>
>;

export function createDefaultInput(): PrivacyFenceInput {
  return {
    lengthM: '',
    postSpacingM: '2.5',
    heightM: '',
    railsPerSection: '2',
    picketWidthCm: '',
    picketSpacingCm: '',
  };
}

export function createEmptyInput(): PrivacyFenceInput {
  return {
    lengthM: '',
    postSpacingM: '',
    heightM: '',
    railsPerSection: '',
    picketWidthCm: '',
    picketSpacingCm: '',
  };
}

export function inputsEqual(a: PrivacyFenceInput, b: PrivacyFenceInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
