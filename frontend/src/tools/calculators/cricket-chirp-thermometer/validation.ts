import { calculateCricketChirpThermometer } from './calculation';
import type {
  CricketChirpThermometerFieldErrors,
  CricketChirpThermometerInput,
  CricketChirpThermometerResult,
} from './types';

export interface CricketChirpThermometerValidation {
  isValid: boolean;
  errors: CricketChirpThermometerFieldErrors;
  result: CricketChirpThermometerResult | null;
}

export function validateCricketChirpThermometerInput(
  input: CricketChirpThermometerInput,
): CricketChirpThermometerValidation {
  const raw = input.chirps.trim();
  if (raw === '') {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: CricketChirpThermometerFieldErrors = {};
  if (!/^\d+$/.test(raw)) {
    errors.chirps = 'Enter a non-negative whole number of chirps.';
  }
  const chirps = Number(raw);
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateCricketChirpThermometer({
      formula: input.formula,
      chirps,
      intervalSec: input.intervalSec,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
