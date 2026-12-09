import { buildPercentErrorResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type PercentErrorFieldErrors,
  type PercentErrorInput,
  type PercentErrorResult,
} from './types';

export function evaluatePercentError(input: PercentErrorInput): {
  errors: PercentErrorFieldErrors;
  result: PercentErrorResult | null;
  incomplete: boolean;
} {
  const errors: PercentErrorFieldErrors = {};
  const tvRaw = input.trueValue;
  const ovRaw = input.observedValue;
  const tv = parseNumber(tvRaw);
  const ov = parseNumber(ovRaw);

  if (tvRaw.trim() && tv == null) errors.trueValue = 'Enter a valid number.';
  if (ovRaw.trim() && ov == null)
    errors.observedValue = 'Enter a valid number.';

  const filled = Boolean(tvRaw.trim() && ovRaw.trim());
  if (errors.trueValue || errors.observedValue) {
    return { errors, result: null, incomplete: !filled };
  }

  if (!filled) {
    return { errors, result: null, incomplete: true };
  }
  if (tv == null || ov == null) {
    return { errors, result: null, incomplete: true };
  }

  if (tv === 0) {
    return {
      errors: {
        trueValue:
          'Percent error is undefined when the true value is zero.',
      },
      result: null,
      incomplete: false,
    };
  }

  const result = buildPercentErrorResult({
    trueValue: tv,
    observedValue: ov,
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

export function resetPercentErrorCalculator(): PercentErrorInput {
  return createDefaultInput();
}

export function clearPercentErrorCalculator(): PercentErrorInput {
  return createBlankInput();
}
