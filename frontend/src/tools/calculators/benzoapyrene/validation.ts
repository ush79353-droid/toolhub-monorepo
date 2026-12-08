import { calculateBenzoapyrene } from './calculation';
import type {
  BenzoapyreneFieldErrors,
  BenzoapyreneInput,
  BenzoapyreneResult,
} from './types';

export function validateBenzoapyreneInput(input: BenzoapyreneInput): {
  errors: BenzoapyreneFieldErrors;
  result: BenzoapyreneResult | null;
} {
  try {
    return { errors: {}, result: calculateBenzoapyrene(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
