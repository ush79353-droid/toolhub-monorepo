import { calculateTreeLeaves } from './calculation';
import type {
  TreeLeavesFieldErrors,
  TreeLeavesInput,
  TreeLeavesResult,
} from './types';

export function validateTreeLeavesInput(input: TreeLeavesInput): {
  errors: TreeLeavesFieldErrors;
  result: TreeLeavesResult | null;
} {
  try {
    return { errors: {}, result: calculateTreeLeaves(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
