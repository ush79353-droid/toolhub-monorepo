import { calculateTreeHeight } from './calculation';
import type {
  TreeHeightFieldErrors,
  TreeHeightInput,
  TreeHeightResult,
} from './types';

export function validateTreeHeightInput(input: TreeHeightInput): {
  errors: TreeHeightFieldErrors;
  result: TreeHeightResult | null;
} {
  try {
    return { errors: {}, result: calculateTreeHeight(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
