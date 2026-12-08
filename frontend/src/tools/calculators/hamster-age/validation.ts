import { calculateHamsterAge, toMonths } from './calculation';
import type {
  HamsterAgeFieldErrors,
  HamsterAgeInput,
  HamsterAgeResult,
} from './types';

export interface HamsterAgeValidation {
  isValid: boolean;
  errors: HamsterAgeFieldErrors;
  result: HamsterAgeResult | null;
}

export function validateHamsterAgeInput(
  input: HamsterAgeInput,
): HamsterAgeValidation {
  const cleaned = input.hamsterAge.trim().replace(/,/g, '');
  if (cleaned === '') return { isValid: false, errors: {}, result: null };
  const raw = Number(cleaned);
  if (!Number.isFinite(raw) || raw < 0) {
    return {
      isValid: false,
      errors: { hamsterAge: 'Enter a non-negative age.' },
      result: null,
    };
  }
  try {
    const months = toMonths(raw, input.unit);
    const result = calculateHamsterAge({ hamsterAgeMonths: months });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
