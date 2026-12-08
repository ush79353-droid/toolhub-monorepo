import { calculateCarryingCapacity } from './calculation';
import type {
  CarryingCapacityFieldErrors,
  CarryingCapacityInput,
  CarryingCapacityResult,
} from './types';

export function validateCarryingCapacityInput(input: CarryingCapacityInput): {
  errors: CarryingCapacityFieldErrors;
  result: CarryingCapacityResult | null;
} {
  try {
    return { errors: {}, result: calculateCarryingCapacity(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
