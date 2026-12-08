import { calculateCostOfOwningADog } from './calculation';
import type {
  CostOfOwningADogFieldErrors,
  CostOfOwningADogInput,
  CostOfOwningADogResult,
} from './types';

export function validateCostOfOwningADogInput(input: CostOfOwningADogInput): {
  errors: CostOfOwningADogFieldErrors;
  result: CostOfOwningADogResult | null;
} {
  try {
    return { errors: {}, result: calculateCostOfOwningADog(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
