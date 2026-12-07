/**
 * Semitone Calculator — equal-temperament Hz → signed semitones & cents.
 * n = 12 × log₂(f₂ / f₁); cents = 1200 × log₂(f₂ / f₁) = 100 × n
 */

export const MODEL_NOTE =
  'n = 12 × log₂(f₂ / f₁) semitones; cents = 1200 × log₂(f₂ / f₁) = 100 × n. Positive means f₂ is higher than f₁.';

export const DISCLAIMER =
  'Educational equal-temperament measure of frequency distance. Real instruments and intonation systems may differ from 12-TET cents.';

export const GUIDANCE_NOTE =
  'Enter two frequencies in hertz. Semitone and cent distances update automatically and keep interval direction (up or down).';

export interface SemitoneInput {
  frequency1: string;
  frequency2: string;
}

export interface SemitoneResult {
  frequency1Hz: number;
  frequency2Hz: number;
  ratio: number;
  semitones: number;
  cents: number;
  semitonesLabel: string;
  centsLabel: string;
  direction: 'up' | 'down' | 'unison';
  interpretation: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type SemitoneFieldErrors = {
  frequency1?: string;
  frequency2?: string;
  form?: string;
};

export function createEmptyInput(): SemitoneInput {
  return {
    frequency1: '',
    frequency2: '',
  };
}

/** Reload defaults — common A440 vs A432 comparison. */
export function createDefaultInput(): SemitoneInput {
  return {
    frequency1: '432',
    frequency2: '440',
  };
}

export function createBlankInput(): SemitoneInput {
  return createEmptyInput();
}
