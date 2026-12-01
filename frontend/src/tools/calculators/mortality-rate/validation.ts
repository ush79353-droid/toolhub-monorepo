import { calculateMortalityRate } from './calculation';
import type {
  MortalityRateFieldErrors,
  MortalityRateInput,
  MortalityRateResult,
} from './types';

export interface MortalityRateValidation {
  errors: MortalityRateFieldErrors;
  result: MortalityRateResult | null;
}

export function validateMortalityRateInput(
  input: MortalityRateInput,
): MortalityRateValidation {
  const errors: MortalityRateFieldErrors = {};
  if (input.numeratorRaw.trim() === '' || input.denominatorRaw.trim() === '') {
    return { errors: {}, result: null };
  }

  const num = Number(input.numeratorRaw);
  const den = Number(input.denominatorRaw);

  if (!Number.isFinite(num) || num < 0) {
    errors.numeratorRaw = 'Enter a non-negative count.';
  }
  if (!Number.isFinite(den) || den < 0) {
    errors.denominatorRaw = 'Enter a non-negative denominator.';
  }
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return {
    errors: {},
    result: calculateMortalityRate({
      mode: input.mode,
      numerator: num,
      denominator: den,
      scaleK: input.scaleK,
    }),
  };
}
