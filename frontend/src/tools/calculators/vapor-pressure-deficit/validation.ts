import { calculateVaporPressureDeficit } from './calculation';
import type {
  VaporPressureDeficitFieldErrors,
  VaporPressureDeficitInput,
  VaporPressureDeficitResult,
} from './types';

export function validateVaporPressureDeficitInput(
  input: VaporPressureDeficitInput,
): {
  errors: VaporPressureDeficitFieldErrors;
  result: VaporPressureDeficitResult | null;
} {
  try {
    return { errors: {}, result: calculateVaporPressureDeficit(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
