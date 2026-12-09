import { buildRationalZerosResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  MAX_DEGREE,
  MIN_DEGREE,
  type RationalZerosInput,
  type RationalZerosResult,
  type RzFieldErrors,
} from './types';

export function evaluateRationalZeros(input: RationalZerosInput): {
  errors: RzFieldErrors;
  result: RationalZerosResult | null;
  incomplete: boolean;
} {
  const errors: RzFieldErrors = {};
  const degree = Math.min(
    MAX_DEGREE,
    Math.max(MIN_DEGREE, Math.round(input.degree) || MIN_DEGREE),
  );

  const allEmpty = input.coeffs
    .slice(0, degree + 1)
    .every((c) => !(c ?? '').trim());
  if (allEmpty) {
    return { errors: {}, result: null, incomplete: true };
  }

  const coeffs: number[] = [];
  for (let i = 0; i <= degree; i++) {
    const raw = (input.coeffs[i] ?? '').trim();
    if (!raw) {
      coeffs.push(0);
      continue;
    }
    const n = parseNumber(raw);
    if (n == null) {
      return {
        errors: { coeffs: 'Please enter valid numerical coefficients.' },
        result: null,
        incomplete: true,
      };
    }
    coeffs.push(n);
  }

  const leading = coeffs[degree] ?? 0;
  if (Math.abs(leading) < 1e-14) {
    return {
      errors: {
        leading:
          'Leading coefficient cannot be 0. Raise the degree or enter a nonzero aₙ.',
      },
      result: null,
      incomplete: false,
    };
  }

  const result = buildRationalZerosResult(coeffs, input.showSynthetic);
  return { errors: {}, result, incomplete: false };
}

export function resetRationalZerosCalculator(): RationalZerosInput {
  return createDefaultInput();
}

export function clearRationalZerosCalculator(): RationalZerosInput {
  return createBlankInput();
}
