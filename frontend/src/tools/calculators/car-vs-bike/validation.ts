import { calculateCarVsBike } from './calculation';
import type {
  CarVsBikeFieldErrors,
  CarVsBikeInput,
  CarVsBikeResult,
} from './types';

export function validateCarVsBikeInput(input: CarVsBikeInput): {
  errors: CarVsBikeFieldErrors;
  result: CarVsBikeResult | null;
} {
  try {
    return { errors: {}, result: calculateCarVsBike(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
