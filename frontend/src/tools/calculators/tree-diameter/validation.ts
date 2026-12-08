import { calculateTreeDiameter } from './calculation';
import type {
  TreeDiameterFieldErrors,
  TreeDiameterInput,
  TreeDiameterResult,
} from './types';

export function validateTreeDiameterInput(input: TreeDiameterInput): {
  errors: TreeDiameterFieldErrors;
  result: TreeDiameterResult | null;
} {
  try {
    return { errors: {}, result: calculateTreeDiameter(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
