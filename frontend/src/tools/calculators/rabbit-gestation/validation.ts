import { calculateRabbitGestation, isValidIsoDate } from './calculation';
import type {
  RabbitGestationFieldErrors,
  RabbitGestationInput,
  RabbitGestationResult,
} from './types';

export function validateRabbitGestationInput(input: RabbitGestationInput): {
  errors: RabbitGestationFieldErrors;
  result: RabbitGestationResult | null;
  syncedInput?: RabbitGestationInput;
} {
  const errors: RabbitGestationFieldErrors = {};
  const field = input.lastEdited;
  const raw = input[field];
  if (!raw.trim()) {
    errors[field] = 'Enter a date.';
    return { errors, result: null };
  }
  if (!isValidIsoDate(raw.trim())) {
    errors[field] = 'Use a valid calendar date.';
    return { errors, result: null };
  }

  try {
    const result = calculateRabbitGestation(input);
    return {
      errors: {},
      result,
      syncedInput: {
        ...input,
        conceptionDate: result.conceptionDateIso,
        palpateDate: result.palpateDateIso,
        nestBoxDate: result.nestBoxDateIso,
        birthDate: result.birthDateIso,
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
