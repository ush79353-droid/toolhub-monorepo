import { calculateHandDryingFootprint } from './calculation';
import type {
  HandDryingFootprintFieldErrors,
  HandDryingFootprintInput,
  HandDryingFootprintResult,
} from './types';

export function validateHandDryingFootprintInput(
  input: HandDryingFootprintInput,
): {
  errors: HandDryingFootprintFieldErrors;
  result: HandDryingFootprintResult | null;
} {
  try {
    return { errors: {}, result: calculateHandDryingFootprint(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
