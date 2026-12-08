import { calculateTrihybridCross } from './calculation';
import type {
  TrihybridCrossFieldErrors,
  TrihybridCrossInput,
  TrihybridCrossResult,
} from './types';

export function validateTrihybridCrossInput(input: TrihybridCrossInput): {
  errors: TrihybridCrossFieldErrors;
  result: TrihybridCrossResult | null;
} {
  try {
    return { errors: {}, result: calculateTrihybridCross(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
