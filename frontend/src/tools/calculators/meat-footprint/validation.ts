import { calculateMeatFootprint } from './calculation';
import type {
  MeatFootprintFieldErrors,
  MeatFootprintInput,
  MeatFootprintResult,
} from './types';

export function validateMeatFootprintInput(input: MeatFootprintInput): {
  errors: MeatFootprintFieldErrors;
  result: MeatFootprintResult | null;
} {
  try {
    return { errors: {}, result: calculateMeatFootprint(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
