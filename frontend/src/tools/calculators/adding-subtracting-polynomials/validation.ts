import {
  buildPolynomialResult,
  stringsToCoeffs,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  resizeCoeffs,
  type AddingSubtractingPolynomialsFieldErrors,
  type AddingSubtractingPolynomialsInput,
  type AddingSubtractingPolynomialsResult,
} from './types';

export function evaluateAddingSubtractingPolynomials(
  input: AddingSubtractingPolynomialsInput,
): {
  errors: AddingSubtractingPolynomialsFieldErrors;
  result: AddingSubtractingPolynomialsResult | null;
  incomplete: boolean;
} {
  const coeffsP = resizeCoeffs(input.coeffsP, input.degreeP);
  const coeffsQ = resizeCoeffs(input.coeffsQ, input.degreeQ);

  const p = stringsToCoeffs(coeffsP);
  const q = stringsToCoeffs(coeffsQ);

  const errors: AddingSubtractingPolynomialsFieldErrors = {};
  if (p.invalidIndex != null) {
    errors.coeffsP = 'Please enter a valid numerical coefficient.';
  }
  if (q.invalidIndex != null) {
    errors.coeffsQ = 'Please enter a valid numerical coefficient.';
  }
  if (errors.coeffsP || errors.coeffsQ) {
    return { errors, result: null, incomplete: true };
  }

  if (p.allBlank && q.allBlank) {
    return { errors: {}, result: null, incomplete: true };
  }

  const result = buildPolynomialResult({
    operation: input.operation,
    coeffsP: p.coeffs,
    coeffsQ: q.coeffs,
  });

  return { errors: {}, result, incomplete: false };
}

export function resetAddingSubtractingPolynomialsCalculator(): AddingSubtractingPolynomialsInput {
  return createDefaultInput();
}

export function clearAddingSubtractingPolynomialsCalculator(): AddingSubtractingPolynomialsInput {
  return createBlankInput();
}
