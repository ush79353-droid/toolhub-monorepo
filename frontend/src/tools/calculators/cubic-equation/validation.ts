import { parseNumber, solveCubicEquation } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type CubicEquationFieldErrors,
  type CubicEquationInput,
  type CubicEquationResult,
} from './types';

export function evaluateCubicEquation(input: CubicEquationInput): {
  errors: CubicEquationFieldErrors;
  result: CubicEquationResult | null;
  incomplete: boolean;
} {
  const errors: CubicEquationFieldErrors = {};
  const fields = [
    ['a', input.a],
    ['b', input.b],
    ['c', input.c],
    ['d', input.d],
  ] as const;

  let anyEmpty = false;
  const values: Record<'a' | 'b' | 'c' | 'd', number | null> = {
    a: null,
    b: null,
    c: null,
    d: null,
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

  if (errors.a || errors.b || errors.c || errors.d) {
    return { errors, result: null, incomplete: true };
  }

  if (anyEmpty) {
    return { errors: {}, result: null, incomplete: true };
  }

  if (values.a === 0) {
    return {
      errors: {
        a: 'a cannot be 0 — the equation would not be cubic.',
      },
      result: null,
      incomplete: false,
    };
  }

  const result = solveCubicEquation({
    a: values.a!,
    b: values.b!,
    c: values.c!,
    d: values.d!,
    precision: input.precision,
  });

  return { errors: {}, result, incomplete: false };
}

export function resetCubicEquationCalculator(): CubicEquationInput {
  return createDefaultInput();
}

export function clearCubicEquationCalculator(): CubicEquationInput {
  return createBlankInput();
}
