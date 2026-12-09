import { buildTimePercentageResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type TimePercentageFieldErrors,
  type TimePercentageInput,
  type TimePercentageResult,
} from './types';

export function evaluateTimePercentage(input: TimePercentageInput): {
  errors: TimePercentageFieldErrors;
  result: TimePercentageResult | null;
  incomplete: boolean;
} {
  const errors: TimePercentageFieldErrors = {};
  const aRaw = input.firstAmount;
  const bRaw = input.secondAmount;
  const a = parseNumber(aRaw);
  const b = parseNumber(bRaw);

  if (aRaw.trim() && a == null) errors.firstAmount = 'Enter a valid number.';
  if (bRaw.trim() && b == null) errors.secondAmount = 'Enter a valid number.';

  if (a != null && a < 0) {
    errors.firstAmount = 'Duration cannot be negative.';
  }
  if (b != null && b < 0) {
    errors.secondAmount = 'Duration cannot be negative.';
  }

  const filled = Boolean(aRaw.trim() && bRaw.trim());
  if (errors.firstAmount || errors.secondAmount) {
    return { errors, result: null, incomplete: !filled };
  }

  if (!filled) {
    return { errors, result: null, incomplete: true };
  }
  if (a == null || b == null) {
    return { errors, result: null, incomplete: true };
  }

  if (b === 0) {
    return {
      errors: {
        secondAmount:
          'The second time duration must be greater than zero to calculate the percentage.',
      },
      result: null,
      incomplete: false,
    };
  }

  const result = buildTimePercentageResult({
    firstAmount: a,
    firstUnit: input.firstUnit,
    secondAmount: b,
    secondUnit: input.secondUnit,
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

export function resetTimePercentageCalculator(): TimePercentageInput {
  return createDefaultInput();
}

export function clearTimePercentageCalculator(): TimePercentageInput {
  return createBlankInput();
}
