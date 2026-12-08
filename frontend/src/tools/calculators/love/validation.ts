import { buildLoveResult, normalizeName } from './calculation';
import type { LoveFieldErrors, LoveInput, LoveResult } from './types';

export function validateLoveInput(input: LoveInput): LoveFieldErrors {
  const errors: LoveFieldErrors = {};
  if (!normalizeName(input.name1)) {
    errors.name1 = 'Enter the first person’s name.';
  }
  if (!normalizeName(input.name2)) {
    errors.name2 = 'Enter the second person’s name.';
  }
  return errors;
}

export function evaluateLove(input: LoveInput): {
  errors: LoveFieldErrors;
  result: LoveResult | null;
} {
  const errors = validateLoveInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }
  const result = buildLoveResult(input.name1, input.name2);
  if (!result) {
    return {
      errors: { form: 'Unable to calculate a score from these names.' },
      result: null,
    };
  }
  return { errors: {}, result };
}

export function resetLoveCalculator(): LoveInput {
  return { name1: '', name2: '' };
}
