import { calculateCo2BreathingEmission } from './calculation';
import type {
  Co2BreathingEmissionFieldErrors,
  Co2BreathingEmissionInput,
  Co2BreathingEmissionResult,
} from './types';

export function validateCo2BreathingEmissionInput(
  input: Co2BreathingEmissionInput,
): {
  errors: Co2BreathingEmissionFieldErrors;
  result: Co2BreathingEmissionResult | null;
} {
  try {
    return { errors: {}, result: calculateCo2BreathingEmission(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
