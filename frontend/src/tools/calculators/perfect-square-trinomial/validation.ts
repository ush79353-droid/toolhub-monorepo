import { analyzePerfectSquare, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type PerfectSquareTrinomialInput,
  type PerfectSquareTrinomialResult,
  type PstFieldErrors,
} from './types';

export function evaluatePerfectSquareTrinomial(
  input: PerfectSquareTrinomialInput,
): {
  errors: PstFieldErrors;
  result: PerfectSquareTrinomialResult | null;
  incomplete: boolean;
} {
  const errors: PstFieldErrors = {};
  const aRaw = input.a.trim();
  const bRaw = input.b.trim();
  const cRaw = input.c.trim();

  if (!aRaw && !bRaw && !cRaw) {
    return { errors: {}, result: null, incomplete: true };
  }

  const a = aRaw ? parseNumber(aRaw) : null;
  const b = bRaw ? parseNumber(bRaw) : null;
  const c = cRaw ? parseNumber(cRaw) : null;

  if (aRaw && a == null) errors.a = 'Enter a valid number for a.';
  if (bRaw && b == null) errors.b = 'Enter a valid number for b.';
  if (cRaw && c == null) errors.c = 'Enter a valid number for c.';

  if (!aRaw) errors.a = errors.a ?? 'Enter coefficient a.';
  if (!bRaw) errors.b = errors.b ?? 'Enter coefficient b.';
  if (!cRaw) errors.c = errors.c ?? 'Enter coefficient c.';

  if (errors.a || errors.b || errors.c) {
    return { errors, result: null, incomplete: true };
  }

  const result = analyzePerfectSquare(a!, b!, c!);
  return { errors: {}, result, incomplete: false };
}

export function resetPerfectSquareTrinomialCalculator(): PerfectSquareTrinomialInput {
  return createDefaultInput();
}

export function clearPerfectSquareTrinomialCalculator(): PerfectSquareTrinomialInput {
  return createBlankInput();
}
