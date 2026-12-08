import { calculateMulch } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type MulchFieldErrors,
  type MulchInput,
  type MulchResult,
} from './types';

export function evaluateMulch(input: MulchInput): {
  errors: MulchFieldErrors;
  result: MulchResult | null;
} {
  try {
    return { errors: {}, result: calculateMulch(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Unable to calculate mulch.',
      },
      result: null,
    };
  }
}

export function resetMulchCalculator(): MulchInput {
  return createDefaultInput();
}

export function clearMulchCalculator(): MulchInput {
  return createBlankInput();
}
