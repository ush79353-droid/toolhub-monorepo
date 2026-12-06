import type { TaperResult } from './calculation';

export type { TaperResult };

export interface TaperInput {
  majorDiameterMm: string;
  minorDiameterMm: string;
  taperLengthMm: string;
  halfAngleDeg: string;
  taperRatio: string;
}

export type TaperFieldErrors = Partial<
  Record<keyof TaperInput | 'form', string>
>;

export function createDefaultInput(): TaperInput {
  return {
    majorDiameterMm: '',
    minorDiameterMm: '',
    taperLengthMm: '',
    halfAngleDeg: '',
    taperRatio: '',
  };
}

export function createEmptyInput(): TaperInput {
  return createDefaultInput();
}

export function inputsEqual(a: TaperInput, b: TaperInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
