import { analyzeDescartes, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type DescartesRuleOfSignsFieldErrors,
  type DescartesRuleOfSignsInput,
  type DescartesRuleOfSignsResult,
} from './types';

export function evaluateDescartesRuleOfSigns(
  input: DescartesRuleOfSignsInput,
): {
  errors: DescartesRuleOfSignsFieldErrors;
  result: DescartesRuleOfSignsResult | null;
  incomplete: boolean;
} {
  const errors: DescartesRuleOfSignsFieldErrors = {};
  const degree = input.degree;
  const coeffs: number[] = [];
  let anyEmpty = false;
  let anyInvalid = false;

  for (let i = 0; i <= degree; i++) {
    const raw = input.coeffs[i] ?? '';
    if (!raw.trim()) {
      anyEmpty = true;
      coeffs.push(0); // treat blank as 0 when others filled — but require all for simplicity?
      continue;
    }
    const n = parseNumber(raw);
    if (n == null) {
      anyInvalid = true;
      errors.coeffs = 'Please enter valid numerical coefficients.';
      break;
    }
    coeffs.push(n);
  }

  if (anyInvalid) {
    return { errors, result: null, incomplete: true };
  }

  // Require at least one filled coefficient and leading nonzero
  const allEmpty = input.coeffs
    .slice(0, degree + 1)
    .every((c) => !c.trim());
  if (allEmpty) {
    return { errors: {}, result: null, incomplete: true };
  }

  // Fill blanks as 0 once at least one coeff is present
  if (anyEmpty) {
    for (let i = 0; i <= degree; i++) {
      if (!(input.coeffs[i] ?? '').trim()) coeffs[i] = 0;
    }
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

  const result = analyzeDescartes(coeffs);
  return { errors: {}, result, incomplete: false };
}

export function resetDescartesRuleOfSignsCalculator(): DescartesRuleOfSignsInput {
  return createDefaultInput();
}

export function clearDescartesRuleOfSignsCalculator(): DescartesRuleOfSignsInput {
  return createBlankInput();
}
