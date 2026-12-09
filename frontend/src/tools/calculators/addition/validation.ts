import { buildAdditionResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type AddFieldErrors,
  type AdditionInput,
  type AdditionResult,
} from './types';

export function evaluateAddition(input: AdditionInput): {
  errors: AddFieldErrors;
  result: AdditionResult | null;
  incomplete: boolean;
} {
  const errors: AddFieldErrors = {};
  const aRaw = input.a;
  const bRaw = input.b;

  if (!aRaw.trim() && !bRaw.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }

  const a = parseNumber(aRaw);
  const b = parseNumber(bRaw);

  if (aRaw.trim() && a == null) errors.a = 'Enter a valid number.';
  if (bRaw.trim() && b == null) errors.b = 'Enter a valid number.';

  if (!aRaw.trim() || !bRaw.trim()) {
    return { errors, result: null, incomplete: true };
  }

  if (a == null || b == null) {
    return { errors, result: null, incomplete: true };
  }

  const result = buildAdditionResult(a, b, aRaw, bRaw);
  if (!result) {
    return {
      errors: { form: 'Unable to calculate with these values.' },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function resetAdditionCalculator(): AdditionInput {
  return createDefaultInput();
}

export function clearAdditionCalculator(): AdditionInput {
  return createBlankInput();
}
