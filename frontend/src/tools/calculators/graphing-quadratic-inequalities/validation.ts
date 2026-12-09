import { buildQuadraticInequalityResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type GraphingQuadraticInequalitiesInput,
  type GraphingQuadraticInequalitiesResult,
  type GqiFieldErrors,
} from './types';

export function evaluateGraphingQuadraticInequalities(
  input: GraphingQuadraticInequalitiesInput,
): {
  errors: GqiFieldErrors;
  result: GraphingQuadraticInequalitiesResult | null;
  incomplete: boolean;
} {
  if (!input.a.trim() || !input.b.trim() || !input.c.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }

  const errors: GqiFieldErrors = {};
  const a = parseNumber(input.a);
  const b = parseNumber(input.b);
  const c = parseNumber(input.c);

  if (a == null) errors.a = 'Enter a valid coefficient a.';
  if (b == null) errors.b = 'Enter a valid coefficient b.';
  if (c == null) errors.c = 'Enter a valid coefficient c.';
  if (a != null && Math.abs(a) < 1e-15) {
    errors.a = 'a cannot be 0 — the expression must be quadratic.';
  }

  if (Object.keys(errors).length) {
    return { errors, result: null, incomplete: false };
  }

  return {
    errors: {},
    result: buildQuadraticInequalityResult(a!, b!, c!, input.op),
    incomplete: false,
  };
}

export function resetGraphingQuadraticInequalitiesCalculator(): GraphingQuadraticInequalitiesInput {
  return createDefaultInput();
}

export function clearGraphingQuadraticInequalitiesCalculator(): GraphingQuadraticInequalitiesInput {
  return createBlankInput();
}
