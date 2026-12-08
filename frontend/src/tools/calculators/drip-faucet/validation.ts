import { calculateDripFaucet } from './calculation';
import type {
  DripFaucetFieldErrors,
  DripFaucetInput,
  DripFaucetResult,
} from './types';

export function validateDripFaucetInput(input: DripFaucetInput): {
  errors: DripFaucetFieldErrors;
  result: DripFaucetResult | null;
} {
  try {
    return { errors: {}, result: calculateDripFaucet(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
