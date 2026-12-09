import { buildDiscriminantResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type DiscriminantFieldErrors,
  type DiscriminantInput,
  type DiscriminantResult,
} from './types';

export function evaluateDiscriminant(input: DiscriminantInput): {
  errors: DiscriminantFieldErrors;
  result: DiscriminantResult | null;
  incomplete: boolean;
} {
  const errors: DiscriminantFieldErrors = {};
  const fields = [
    ['a', input.a],
    ['b', input.b],
    ['c', input.c],
  ] as const;

  let anyEmpty = false;
  const values: { a: number | null; b: number | null; c: number | null } = {
    a: null,
    b: null,
    c: null,
  };

  for (const [key, raw] of fields) {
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

  if (errors.a || errors.b || errors.c) {
    return { errors, result: null, incomplete: true };
  }
  if (anyEmpty) {
    return { errors: {}, result: null, incomplete: true };
  }

  if (values.a === 0) {
    return {
      errors: {
        a: 'a cannot be 0 — the equation would not be quadratic.',
      },
      result: null,
      incomplete: false,
    };
  }

  const result = buildDiscriminantResult(
    values.a!,
    values.b!,
    values.c!,
    input.mode,
  );
  return { errors: {}, result, incomplete: false };
}

export function resetDiscriminantCalculator(): DiscriminantInput {
  return createDefaultInput();
}

export function clearDiscriminantCalculator(): DiscriminantInput {
  return createBlankInput();
}
