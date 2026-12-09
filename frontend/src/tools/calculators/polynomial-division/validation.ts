import {
  buildDivisionResult,
  isZeroPolynomial,
  parsePolynomial,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type PdFieldErrors,
  type PolynomialDivisionInput,
  type PolynomialDivisionResult,
} from './types';

export function evaluatePolynomialDivision(
  input: PolynomialDivisionInput,
): {
  errors: PdFieldErrors;
  result: PolynomialDivisionResult | null;
  incomplete: boolean;
} {
  const errors: PdFieldErrors = {};
  const divRaw = input.dividend.trim();
  const dorRaw = input.divisor.trim();

  if (!divRaw && !dorRaw) {
    return { errors: {}, result: null, incomplete: true };
  }

  if (!divRaw) errors.dividend = 'Enter the dividend polynomial P(x).';
  if (!dorRaw) errors.divisor = 'Enter the divisor polynomial D(x).';

  const p = divRaw ? parsePolynomial(divRaw) : { coeffs: [], error: null };
  const d = dorRaw ? parsePolynomial(dorRaw) : { coeffs: [], error: null };

  if (divRaw && p.error) errors.dividend = p.error;
  if (dorRaw && d.error) errors.divisor = d.error;

  if (errors.dividend || errors.divisor) {
    return { errors, result: null, incomplete: true };
  }

  if (isZeroPolynomial(d.coeffs)) {
    return {
      errors: {
        divisor:
          'Division by the zero polynomial is undefined. Please enter a nonzero divisor.',
      },
      result: null,
      incomplete: false,
    };
  }

  const result = buildDivisionResult({
    dividend: p.coeffs,
    divisor: d.coeffs,
    method: input.method,
  });

  return { errors: {}, result, incomplete: false };
}

export function resetPolynomialDivisionCalculator(): PolynomialDivisionInput {
  return createDefaultInput();
}

export function clearPolynomialDivisionCalculator(): PolynomialDivisionInput {
  return createBlankInput();
}
