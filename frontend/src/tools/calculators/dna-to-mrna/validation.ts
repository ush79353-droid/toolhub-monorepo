import { calculateDnaToMrna } from './calculation';
import type {
  DnaToMrnaFieldErrors,
  DnaToMrnaInput,
  DnaToMrnaResult,
} from './types';

export interface DnaToMrnaValidation {
  isValid: boolean;
  errors: DnaToMrnaFieldErrors;
  result: DnaToMrnaResult | null;
}

export function validateDnaToMrnaInput(
  input: DnaToMrnaInput,
): DnaToMrnaValidation {
  if (!input.sequence.trim()) {
    return { isValid: false, errors: {}, result: null };
  }

  try {
    const result = calculateDnaToMrna({
      direction: input.direction,
      sequence: input.sequence,
    });
    const errors: DnaToMrnaFieldErrors = {};
    if (result.invalidChars.length > 0) {
      errors.sequence = `Ignored invalid characters: ${result.invalidChars.join(', ')}`;
    }
    return { isValid: true, errors, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        sequence: err instanceof Error ? err.message : 'Could not convert.',
      },
      result: null,
    };
  }
}
