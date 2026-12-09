import { buildAssociativeResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type ApFieldErrors,
  type AssociativeInput,
  type AssociativeResult,
} from './types';

export function evaluateAssociative(input: AssociativeInput): {
  errors: ApFieldErrors;
  result: AssociativeResult | null;
  incomplete: boolean;
} {
  const errors: ApFieldErrors = {};
  const { a: aRaw, b: bRaw, c: cRaw } = input;

  if (!aRaw.trim() && !bRaw.trim() && !cRaw.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }

  const a = parseNumber(aRaw);
  const b = parseNumber(bRaw);
  const c = parseNumber(cRaw);

  if (aRaw.trim() && a == null) errors.a = 'Enter a valid number.';
  if (bRaw.trim() && b == null) errors.b = 'Enter a valid number.';
  if (cRaw.trim() && c == null) errors.c = 'Enter a valid number.';

  if (!aRaw.trim() || !bRaw.trim() || !cRaw.trim()) {
    return { errors, result: null, incomplete: true };
  }

  if (a == null || b == null || c == null) {
    return { errors, result: null, incomplete: true };
  }

  const result = buildAssociativeResult(
    input.operation,
    a,
    b,
    c,
    aRaw,
    bRaw,
    cRaw,
  );
  if (!result) {
    return {
      errors: { form: 'Unable to calculate with these values.' },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function resetAssociativeCalculator(): AssociativeInput {
  return createDefaultInput();
}

export function clearAssociativeCalculator(): AssociativeInput {
  return createBlankInput();
}
