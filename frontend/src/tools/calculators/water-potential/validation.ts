import { calculateWaterPotential } from './calculation';
import type {
  WaterPotentialFieldErrors,
  WaterPotentialInput,
  WaterPotentialResult,
} from './types';

export function validateWaterPotentialInput(input: WaterPotentialInput): {
  errors: WaterPotentialFieldErrors;
  result: WaterPotentialResult | null;
} {
  try {
    return { errors: {}, result: calculateWaterPotential(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
