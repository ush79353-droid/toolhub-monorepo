import { parseNumber, solveDirectVariation } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type DirectVariationFieldErrors,
  type DirectVariationInput,
  type DirectVariationResult,
} from './types';

export function evaluateDirectVariation(input: DirectVariationInput): {
  errors: DirectVariationFieldErrors;
  result: DirectVariationResult | null;
  incomplete: boolean;
} {
  const errors: DirectVariationFieldErrors = {};

  const parseField = (
    raw: string,
    key: 'y' | 'x' | 'k',
  ): number | null | undefined => {
    if (!raw.trim()) return undefined; // missing
    const n = parseNumber(raw);
    if (n == null) {
      errors[key] = 'Please enter a valid number.';
      return null; // invalid
    }
    return n;
  };

  const y = parseField(input.y, 'y');
  const x = parseField(input.x, 'x');
  const k = parseField(input.k, 'k');

  if (errors.y || errors.x || errors.k) {
    return { errors, result: null, incomplete: true };
  }

  const knownCount = [y, x, k].filter((v) => v !== undefined).length;
  if (knownCount < 2) {
    return { errors: {}, result: null, incomplete: true };
  }

  const out = solveDirectVariation({
    y: y === undefined ? null : y,
    x: x === undefined ? null : x,
    k: k === undefined ? null : k,
  });

  if (!out.ok) {
    return {
      errors: { form: out.error },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result: out.result, incomplete: false };
}

export function resetDirectVariationCalculator(): DirectVariationInput {
  return createDefaultInput();
}

export function clearDirectVariationCalculator(): DirectVariationInput {
  return createBlankInput();
}
