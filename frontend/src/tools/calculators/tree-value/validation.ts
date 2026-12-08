import { calculateTreeValue } from './calculation';
import type {
  TreeValueFieldErrors,
  TreeValueInput,
  TreeValueResult,
} from './types';

export function validateTreeValueInput(input: TreeValueInput): {
  errors: TreeValueFieldErrors;
  result: TreeValueResult | null;
} {
  try {
    return { errors: {}, result: calculateTreeValue(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
