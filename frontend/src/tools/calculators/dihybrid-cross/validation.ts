import { calculateDihybridCross } from './calculation';
import type {
  DihybridCrossFieldErrors,
  DihybridCrossInput,
  DihybridCrossResult,
} from './types';

export interface DihybridCrossValidation {
  isValid: boolean;
  errors: DihybridCrossFieldErrors;
  result: DihybridCrossResult | null;
}

export function validateDihybridCrossInput(
  input: DihybridCrossInput,
): DihybridCrossValidation {
  try {
    const result = calculateDihybridCross(input);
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
