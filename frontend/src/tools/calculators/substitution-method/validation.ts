import { buildSubstitutionResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type SubFieldErrors,
  type SubstitutionInput,
  type SubstitutionResult,
} from './types';

const KEYS = ['a1', 'b1', 'c1', 'a2', 'b2', 'c2'] as const;

export function evaluateSubstitution(input: SubstitutionInput): {
  errors: SubFieldErrors;
  result: SubstitutionResult | null;
  incomplete: boolean;
} {
  const errors: SubFieldErrors = {};
  let anyEmpty = false;
  const values: Record<(typeof KEYS)[number], number | null> = {
    a1: null,
    b1: null,
    c1: null,
    a2: null,
    b2: null,
    c2: null,
  };

  for (const key of KEYS) {
    const raw = input[key];
    if (!raw.trim()) {
      anyEmpty = true;
      continue;
    }
    const n = parseNumber(raw);
    if (n == null) {
      errors[key] = 'Please enter a valid number.';
    } else {
      values[key] = n;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }
  if (anyEmpty) {
    return { errors: {}, result: null, incomplete: true };
  }

  const precision = Number.isFinite(input.precision)
    ? Math.min(12, Math.max(0, Math.round(input.precision)))
    : 4;

  return {
    errors: {},
    result: buildSubstitutionResult(
      values.a1!,
      values.b1!,
      values.c1!,
      values.a2!,
      values.b2!,
      values.c2!,
      precision,
    ),
    incomplete: false,
  };
}

export function resetSubstitutionCalculator(): SubstitutionInput {
  return createDefaultInput();
}

export function clearSubstitutionCalculator(): SubstitutionInput {
  return createBlankInput();
}
