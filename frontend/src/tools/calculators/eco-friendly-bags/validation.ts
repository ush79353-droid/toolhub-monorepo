import { calculateEcoFriendlyBags } from './calculation';
import type {
  EcoFriendlyBagsFieldErrors,
  EcoFriendlyBagsInput,
  EcoFriendlyBagsResult,
} from './types';

export function validateEcoFriendlyBagsInput(input: EcoFriendlyBagsInput): {
  errors: EcoFriendlyBagsFieldErrors;
  result: EcoFriendlyBagsResult | null;
} {
  try {
    return { errors: {}, result: calculateEcoFriendlyBags(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
