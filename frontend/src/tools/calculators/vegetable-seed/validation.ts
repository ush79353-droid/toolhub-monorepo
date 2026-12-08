import { calculateVegetableSeed } from './calculation';
import type {
  VegetableSeedFieldErrors,
  VegetableSeedInput,
  VegetableSeedResult,
} from './types';

export function validateVegetableSeedInput(input: VegetableSeedInput): {
  errors: VegetableSeedFieldErrors;
  result: VegetableSeedResult | null;
} {
  try {
    return { errors: {}, result: calculateVegetableSeed(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
