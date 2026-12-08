import { calculateTreeSpacing } from './calculation';
import type {
  TreeSpacingFieldErrors,
  TreeSpacingInput,
  TreeSpacingResult,
} from './types';

export function validateTreeSpacingInput(input: TreeSpacingInput): {
  errors: TreeSpacingFieldErrors;
  result: TreeSpacingResult | null;
} {
  try {
    return { errors: {}, result: calculateTreeSpacing(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
