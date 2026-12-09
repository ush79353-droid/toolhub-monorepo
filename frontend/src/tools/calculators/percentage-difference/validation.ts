import { buildPercentageDifferenceResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type PercentageDifferenceFieldErrors,
  type PercentageDifferenceInput,
  type PercentageDifferenceResult,
} from './types';

export function evaluatePercentageDifference(
  input: PercentageDifferenceInput,
): {
  errors: PercentageDifferenceFieldErrors;
  result: PercentageDifferenceResult | null;
  incomplete: boolean;
} {
  const aRaw = input.first;
  const bRaw = input.second;
  const a = parseNumber(aRaw);
  const b = parseNumber(bRaw);
  const errors: PercentageDifferenceFieldErrors = {};

  if (aRaw.trim() && a == null) errors.first = 'Enter a valid number.';
  if (bRaw.trim() && b == null) errors.second = 'Enter a valid number.';

  const filled = Boolean(aRaw.trim() && bRaw.trim());
  if (errors.first || errors.second) {
    return { errors, result: null, incomplete: !filled };
  }

  if (!filled) {
    return { errors, result: null, incomplete: true };
  }
  if (a == null || b == null) {
    return { errors, result: null, incomplete: true };
  }

  if (a === 0 && b === 0) {
    return {
      errors: {
        form: 'Both values are zero — percentage difference is undefined (average magnitude is zero).',
      },
      result: null,
      incomplete: false,
    };
  }

  const result = buildPercentageDifferenceResult({
    a,
    b,
    precision: input.precision,
  });
  if (!result) {
    return {
      errors: { form: 'Unable to calculate with these values.' },
      result: null,
      incomplete: false,
    };
  }
  return { errors: {}, result, incomplete: false };
}

export function resetPercentageDifferenceCalculator(): PercentageDifferenceInput {
  return createDefaultInput();
}

export function clearPercentageDifferenceCalculator(): PercentageDifferenceInput {
  return createBlankInput();
}
