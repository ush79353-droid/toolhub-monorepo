import { calculateKayaIdentity } from './calculation';
import type {
  KayaIdentityFieldErrors,
  KayaIdentityInput,
  KayaIdentityResult,
} from './types';

export function validateKayaIdentityInput(input: KayaIdentityInput): {
  errors: KayaIdentityFieldErrors;
  result: KayaIdentityResult | null;
} {
  try {
    return { errors: {}, result: calculateKayaIdentity(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
