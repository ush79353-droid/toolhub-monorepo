import { calculateTramadolForDogs } from './calculation';
import type {
  TramadolForDogsFieldErrors,
  TramadolForDogsInput,
  TramadolForDogsResult,
} from './types';

export function validateTramadolForDogsInput(input: TramadolForDogsInput): {
  errors: TramadolForDogsFieldErrors;
  result: TramadolForDogsResult | null;
} {
  try {
    return { errors: {}, result: calculateTramadolForDogs(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
