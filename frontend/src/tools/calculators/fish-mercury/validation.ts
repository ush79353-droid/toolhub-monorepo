import { calculateFishMercury } from './calculation';
import type {
  FishMercuryFieldErrors,
  FishMercuryInput,
  FishMercuryResult,
} from './types';

export function validateFishMercuryInput(input: FishMercuryInput): {
  errors: FishMercuryFieldErrors;
  result: FishMercuryResult | null;
} {
  try {
    return { errors: {}, result: calculateFishMercury(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
