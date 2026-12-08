import { calculateGravel } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type GravelFieldErrors,
  type GravelInput,
  type GravelResult,
} from './types';

export function evaluateGravel(input: GravelInput): {
  errors: GravelFieldErrors;
  result: GravelResult | null;
} {
  try {
    return { errors: {}, result: calculateGravel(input) };
  } catch (err) {
    return {
      errors: {
        form:
          err instanceof Error ? err.message : 'Unable to calculate gravel.',
      },
      result: null,
    };
  }
}

export function resetGravelCalculator(): GravelInput {
  return createDefaultInput();
}

export function clearGravelCalculator(): GravelInput {
  return createBlankInput();
}
