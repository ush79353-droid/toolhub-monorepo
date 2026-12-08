import { calculateHydroelectricPower } from './calculation';
import type {
  HydroelectricPowerFieldErrors,
  HydroelectricPowerInput,
  HydroelectricPowerResult,
} from './types';

export function validateHydroelectricPowerInput(
  input: HydroelectricPowerInput,
): {
  errors: HydroelectricPowerFieldErrors;
  result: HydroelectricPowerResult | null;
} {
  try {
    return { errors: {}, result: calculateHydroelectricPower(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
