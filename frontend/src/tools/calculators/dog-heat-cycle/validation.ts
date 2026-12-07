import { calculateDogHeatCycle } from './calculation';
import type {
  DogHeatCycleFieldErrors,
  DogHeatCycleInput,
  DogHeatCycleResult,
} from './types';

export interface DogHeatCycleValidation {
  isValid: boolean;
  errors: DogHeatCycleFieldErrors;
  result: DogHeatCycleResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateDogHeatCycleInput(
  input: DogHeatCycleInput,
): DogHeatCycleValidation {
  if (!input.firstDay.trim()) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: DogHeatCycleFieldErrors = {};
  const len = parseNum(input.cycleLengthMonths);
  if (input.useCustomLength && !len.blank) {
    if (len.invalid || len.value === null || !(len.value > 0)) {
      errors.cycleLengthMonths = 'Enter a positive cycle length in months.';
    }
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateDogHeatCycle({
      firstDay: input.firstDay,
      cycleLengthMonths:
        input.useCustomLength && !len.blank && len.value != null
          ? len.value
          : null,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        firstDay: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
