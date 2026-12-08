import { calculateSheepGestation, isValidIsoDate } from './calculation';
import type {
  SheepGestationFieldErrors,
  SheepGestationInput,
  SheepGestationResult,
} from './types';

export function validateSheepGestationInput(input: SheepGestationInput): {
  errors: SheepGestationFieldErrors;
  result: SheepGestationResult | null;
  syncedInput?: SheepGestationInput;
} {
  const field = input.lastEdited;
  const raw = input[field].trim();
  if (!raw) {
    return { errors: { [field]: 'Enter a date.' }, result: null };
  }
  if (!isValidIsoDate(raw)) {
    return {
      errors: { [field]: 'Use a valid calendar date.' },
      result: null,
    };
  }

  try {
    const result = calculateSheepGestation(input);
    return {
      errors: {},
      result,
      syncedInput: {
        ...input,
        matingDate: result.matingDateIso,
        lambingDate: result.lambingDateIso,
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
