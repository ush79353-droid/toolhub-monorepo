/** Adult Glasgow Coma Scale — E1–4, V1–5, M1–6 (+ NT). */

export type EyeChoice = '' | '4' | '3' | '2' | '1' | 'NT';
export type VerbalChoice = '' | '5' | '4' | '3' | '2' | '1' | 'NT';
export type MotorChoice = '' | '6' | '5' | '4' | '3' | '2' | '1' | 'NT';

export interface GcsInput {
  eye: EyeChoice;
  verbal: VerbalChoice;
  motor: MotorChoice;
}

export interface GcsResult {
  /** Null until all three components are numeric (not Select/NT). */
  total: number | null;
  notation: string;
  eyeLabel: string;
  verbalLabel: string;
  motorLabel: string;
  severity: string | null;
  disclaimer: string;
  sourceNote: string;
}

export type GcsFieldErrors = Record<string, never>;

export function createDefaultInput(): GcsInput {
  return { eye: '', verbal: '', motor: '' };
}

export function createEmptyInput(): GcsInput {
  return createDefaultInput();
}

export function inputsEqual(a: GcsInput, b: GcsInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
