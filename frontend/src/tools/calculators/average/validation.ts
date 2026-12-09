import { buildAverageResult } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type AverageInput,
  type AverageResult,
  type AvgFieldErrors,
} from './types';

export function evaluateAverage(input: AverageInput): {
  errors: AvgFieldErrors;
  result: AverageResult | null;
  incomplete: boolean;
} {
  if (!input.numbers.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }

  const built = buildAverageResult(input.numbers);
  if ('error' in built) {
    return {
      errors: { numbers: built.error, form: built.error },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result: built, incomplete: false };
}

export function resetAverageCalculator(): AverageInput {
  return createDefaultInput();
}

export function clearAverageCalculator(): AverageInput {
  return createBlankInput();
}
