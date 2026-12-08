import { calculateTreeAge } from './calculation';
import type { TreeAgeFieldErrors, TreeAgeInput, TreeAgeResult } from './types';

export function validateTreeAgeInput(input: TreeAgeInput): {
  errors: TreeAgeFieldErrors;
  result: TreeAgeResult | null;
} {
  try {
    return { errors: {}, result: calculateTreeAge(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
