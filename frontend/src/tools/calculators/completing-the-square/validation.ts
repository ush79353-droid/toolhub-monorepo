import {
  buildCompletingTheSquareResult,
  parseNumber,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type CompletingTheSquareFieldErrors,
  type CompletingTheSquareInput,
  type CompletingTheSquareResult,
} from './types';

export function evaluateCompletingTheSquare(
  input: CompletingTheSquareInput,
): {
  errors: CompletingTheSquareFieldErrors;
  result: CompletingTheSquareResult | null;
  incomplete: boolean;
} {
  const errors: CompletingTheSquareFieldErrors = {};
  const a = parseNumber(input.a);
  const b = parseNumber(input.b);
  const c = parseNumber(input.c);

  if (input.a.trim() && a == null) {
    errors.a = 'Please enter a valid numerical coefficient.';
  }
  if (input.b.trim() && b == null) {
    errors.b = 'Please enter a valid numerical coefficient.';
  }
  if (input.c.trim() && c == null) {
    errors.c = 'Please enter a valid numerical coefficient.';
  }
  if (errors.a || errors.b || errors.c) {
    return { errors, result: null, incomplete: true };
  }

  const filled =
    Boolean(input.a.trim()) &&
    Boolean(input.b.trim()) &&
    Boolean(input.c.trim());
  if (!filled) {
    const soft: CompletingTheSquareFieldErrors = {};
    if (!input.a.trim()) soft.a = 'Please enter coefficient a.';
    if (!input.b.trim() && input.a.trim() && input.c.trim()) {
      soft.b = 'Please enter coefficient b.';
    }
    if (!input.c.trim() && input.a.trim() && input.b.trim()) {
      soft.c = 'Please enter coefficient c.';
    }
    // Allow empty soft prompts only when partially filled
    if (!input.a.trim() && !input.b.trim() && !input.c.trim()) {
      return { errors: {}, result: null, incomplete: true };
    }
    return { errors: soft, result: null, incomplete: true };
  }

  if (a == null || b == null || c == null) {
    return { errors, result: null, incomplete: true };
  }

  if (a === 0) {
    return {
      errors: {
        a: 'a cannot be 0 — the equation would not be quadratic.',
      },
      result: null,
      incomplete: false,
    };
  }

  const result = buildCompletingTheSquareResult({
    a,
    b,
    c,
    complexMode: input.complexMode,
    precision: input.precision,
  });
  return { errors: {}, result, incomplete: false };
}

export function resetCompletingTheSquareCalculator(): CompletingTheSquareInput {
  return createDefaultInput();
}

export function clearCompletingTheSquareCalculator(): CompletingTheSquareInput {
  return createBlankInput();
}
