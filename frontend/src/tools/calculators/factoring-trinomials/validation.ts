import { factorTrinomial, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type FactoringFieldErrors,
  type FactoringTrinomialsInput,
  type FactoringTrinomialsResult,
} from './types';

export function evaluateFactoringTrinomials(input: FactoringTrinomialsInput): {
  errors: FactoringFieldErrors;
  result: FactoringTrinomialsResult | null;
  incomplete: boolean;
} {
  const errors: FactoringFieldErrors = {};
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
      errors[key] = 'Please enter a valid number (or fraction like 3/2).';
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
        a: 'a cannot be 0 — the expression would not be a quadratic trinomial.',
      },
      result: null,
      incomplete: false,
    };
  }

  const result = factorTrinomial(
    values.a!,
    values.b!,
    values.c!,
    input.method,
  );
  return { errors: {}, result, incomplete: false };
}

export function resetFactoringTrinomialsCalculator(): FactoringTrinomialsInput {
  return createDefaultInput();
}

export function clearFactoringTrinomialsCalculator(): FactoringTrinomialsInput {
  return createBlankInput();
}
