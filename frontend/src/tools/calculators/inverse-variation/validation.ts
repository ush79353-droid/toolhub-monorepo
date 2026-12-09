import { parseNumber, solveInverseVariation } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type InverseVariationFieldErrors,
  type InverseVariationInput,
  type InverseVariationResult,
} from './types';

export function evaluateInverseVariation(input: InverseVariationInput): {
  errors: InverseVariationFieldErrors;
  result: InverseVariationResult | null;
  incomplete: boolean;
} {
  const errors: InverseVariationFieldErrors = {};

  const parseField = (
    raw: string,
    key: 'y' | 'x' | 'k',
  ): number | null | undefined => {
    if (!raw.trim()) return undefined;
    const n = parseNumber(raw);
    if (n == null) {
      errors[key] = 'Please enter a valid number.';
      return null;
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

  const out = solveInverseVariation({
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

export function resetInverseVariationCalculator(): InverseVariationInput {
  return createDefaultInput();
}

export function clearInverseVariationCalculator(): InverseVariationInput {
  return createBlankInput();
}
