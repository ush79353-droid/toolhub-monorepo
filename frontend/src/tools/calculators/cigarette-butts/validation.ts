import { calculateCigaretteButts } from './calculation';
import type {
  CigaretteButtsFieldErrors,
  CigaretteButtsInput,
  CigaretteButtsResult,
} from './types';

export function validateCigaretteButtsInput(input: CigaretteButtsInput): {
  errors: CigaretteButtsFieldErrors;
  result: CigaretteButtsResult | null;
} {
  try {
    return { errors: {}, result: calculateCigaretteButts(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
