import { calculateVegetableYield } from './calculation';
import type {
  VegetableYieldFieldErrors,
  VegetableYieldInput,
  VegetableYieldResult,
} from './types';

export function validateVegetableYieldInput(input: VegetableYieldInput): {
  errors: VegetableYieldFieldErrors;
  result: VegetableYieldResult | null;
} {
  try {
    return { errors: {}, result: calculateVegetableYield(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
