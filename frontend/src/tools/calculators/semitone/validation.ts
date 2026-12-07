import { calculateSemitone } from './calculation';
import {
  type SemitoneFieldErrors,
  type SemitoneInput,
  type SemitoneResult,
} from './types';

function parsePositiveHz(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

export function validateSemitoneInput(
  input: SemitoneInput,
): SemitoneFieldErrors {
  const errors: SemitoneFieldErrors = {};

  if (parsePositiveHz(input.frequency1) == null) {
    errors.frequency1 = 'Enter a frequency greater than zero (Hz).';
  }
  if (parsePositiveHz(input.frequency2) == null) {
    errors.frequency2 = 'Enter a frequency greater than zero (Hz).';
  }

  return errors;
}

export function hasSemitoneErrors(errors: SemitoneFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function evaluateSemitone(input: SemitoneInput): {
  errors: SemitoneFieldErrors;
  result: SemitoneResult | null;
} {
  const errors = validateSemitoneInput(input);
  if (hasSemitoneErrors(errors)) {
    return { errors, result: null };
  }
  try {
    return { errors, result: calculateSemitone(input) };
  } catch (e) {
    return {
      errors: {
        form: e instanceof Error ? e.message : 'Calculation failed.',
      },
      result: null,
    };
  }
}
