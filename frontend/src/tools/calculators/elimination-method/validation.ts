import { buildEliminationResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type EliminationFieldErrors,
  type EliminationInput,
  type EliminationResult,
} from './types';

const KEYS = ['a1', 'b1', 'c1', 'a2', 'b2', 'c2'] as const;

export function evaluateElimination(input: EliminationInput): {
  errors: EliminationFieldErrors;
  result: EliminationResult | null;
  incomplete: boolean;
} {
  const errors: EliminationFieldErrors = {};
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

  const a1 = values.a1!;
  const b1 = values.b1!;
  const c1 = values.c1!;
  const a2 = values.a2!;
  const b2 = values.b2!;
  const c2 = values.c2!;

  // Both left sides zero with inconsistent / tautology constants still classifiable via Δ
  const result = buildEliminationResult(
    a1,
    b1,
    c1,
    a2,
    b2,
    c2,
    input.eliminate,
  );
  return { errors: {}, result, incomplete: false };
}

export function resetEliminationCalculator(): EliminationInput {
  return createDefaultInput();
}

export function clearEliminationCalculator(): EliminationInput {
  return createBlankInput();
}
