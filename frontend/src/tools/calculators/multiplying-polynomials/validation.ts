import { buildMultiplicationResult, stringsToCoeffs } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  resizeCoeffs,
  type MultiplyingPolynomialsFieldErrors,
  type MultiplyingPolynomialsInput,
  type MultiplyingPolynomialsResult,
} from './types';

export function evaluateMultiplyingPolynomials(
  input: MultiplyingPolynomialsInput,
): {
  errors: MultiplyingPolynomialsFieldErrors;
  result: MultiplyingPolynomialsResult | null;
  incomplete: boolean;
} {
  const coeffsP1 = resizeCoeffs(input.coeffsP1, input.degreeP1);
  const coeffsP2 = resizeCoeffs(input.coeffsP2, input.degreeP2);

  const p1 = stringsToCoeffs(coeffsP1);
  const p2 = stringsToCoeffs(coeffsP2);

  const errors: MultiplyingPolynomialsFieldErrors = {};
  if (p1.invalidIndex != null) {
    errors.coeffsP1 = 'Please enter a valid numerical coefficient.';
  }
  if (p2.invalidIndex != null) {
    errors.coeffsP2 = 'Please enter a valid numerical coefficient.';
  }
  if (errors.coeffsP1 || errors.coeffsP2) {
    return { errors, result: null, incomplete: true };
  }

  if (p1.allBlank && p2.allBlank) {
    return { errors: {}, result: null, incomplete: true };
  }

  const result = buildMultiplicationResult({
    coeffsP1: p1.coeffs,
    coeffsP2: p2.coeffs,
  });

  return { errors: {}, result, incomplete: false };
}

export function resetMultiplyingPolynomialsCalculator(): MultiplyingPolynomialsInput {
  return createDefaultInput();
}

export function clearMultiplyingPolynomialsCalculator(): MultiplyingPolynomialsInput {
  return createBlankInput();
}
