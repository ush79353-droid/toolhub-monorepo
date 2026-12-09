import {
  buildComplexConjugateResult,
  parseNumber,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type ComplexConjugateFieldErrors,
  type ComplexConjugateInput,
  type ComplexConjugateResult,
} from './types';

export function evaluateComplexConjugate(input: ComplexConjugateInput): {
  errors: ComplexConjugateFieldErrors;
  result: ComplexConjugateResult | null;
  incomplete: boolean;
} {
  const errors: ComplexConjugateFieldErrors = {};
  const real = parseNumber(input.real);
  const imag = parseNumber(input.imag);

  if (input.real.trim() && real == null) {
    errors.real = 'Please enter a valid numerical value.';
  }
  if (input.imag.trim() && imag == null) {
    errors.imag = 'Please enter a valid numerical value.';
  }
  if (errors.real || errors.imag) {
    return { errors, result: null, incomplete: true };
  }

  const realFilled = Boolean(input.real.trim());
  const imagFilled = Boolean(input.imag.trim());

  // Allow one blank → treat as 0 when the other is filled
  if (!realFilled && !imagFilled) {
    return { errors: {}, result: null, incomplete: true };
  }

  const a = realFilled ? real! : 0;
  const b = imagFilled ? imag! : 0;

  if (real == null && realFilled) {
    return { errors, result: null, incomplete: true };
  }
  if (imag == null && imagFilled) {
    return { errors, result: null, incomplete: true };
  }

  const result = buildComplexConjugateResult(a, b);
  return { errors: {}, result, incomplete: false };
}

export function resetComplexConjugateCalculator(): ComplexConjugateInput {
  return createDefaultInput();
}

export function clearComplexConjugateCalculator(): ComplexConjugateInput {
  return createBlankInput();
}
