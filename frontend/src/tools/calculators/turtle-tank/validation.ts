import { calculateTurtleTank } from './calculation';
import type {
  TurtleTankFieldErrors,
  TurtleTankInput,
  TurtleTankResult,
} from './types';

export function validateTurtleTankInput(input: TurtleTankInput): {
  errors: TurtleTankFieldErrors;
  result: TurtleTankResult | null;
} {
  try {
    return { errors: {}, result: calculateTurtleTank(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
