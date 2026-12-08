import { calculateWaterSolubleFertilizer } from './calculation';
import type {
  WaterSolubleFertilizerFieldErrors,
  WaterSolubleFertilizerInput,
  WaterSolubleFertilizerResult,
} from './types';

export function validateWaterSolubleFertilizerInput(
  input: WaterSolubleFertilizerInput,
): {
  errors: WaterSolubleFertilizerFieldErrors;
  result: WaterSolubleFertilizerResult | null;
} {
  try {
    return { errors: {}, result: calculateWaterSolubleFertilizer(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
