import { calculateSwineGestation, isValidIsoDate } from './calculation';
import type {
  SwineGestationFieldErrors,
  SwineGestationInput,
  SwineGestationResult,
} from './types';

export function validateSwineGestationInput(input: SwineGestationInput): {
  errors: SwineGestationFieldErrors;
  result: SwineGestationResult | null;
  syncedInput?: SwineGestationInput;
} {
  const field = input.lastEdited;
  const raw = input[field].trim();
  if (!raw) return { errors: { [field]: 'Enter a date.' }, result: null };
  if (!isValidIsoDate(raw)) {
    return {
      errors: { [field]: 'Use a valid calendar date.' },
      result: null,
    };
  }

  try {
    const result = calculateSwineGestation(input);
    return {
      errors: {},
      result,
      syncedInput: {
        ...input,
        breedingDate: result.breedingDateIso,
        farrowingDate: result.farrowingDateIso,
      },
    };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
