import { calculateGlobalPlasticPolicy } from './calculation';
import type {
  GlobalPlasticPolicyFieldErrors,
  GlobalPlasticPolicyInput,
  GlobalPlasticPolicyResult,
} from './types';

export function validateGlobalPlasticPolicyInput(
  input: GlobalPlasticPolicyInput,
): {
  errors: GlobalPlasticPolicyFieldErrors;
  result: GlobalPlasticPolicyResult | null;
} {
  try {
    return { errors: {}, result: calculateGlobalPlasticPolicy(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
