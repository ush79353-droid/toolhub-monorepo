import { buildComplexNumberResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  isBinaryOperation,
  type ComplexNumberFieldErrors,
  type ComplexNumberInput,
  type ComplexNumberResult,
} from './types';

function parsePart(
  raw: string,
  label: string,
): { value: number | null; error?: string; empty: boolean } {
  const empty = !raw.trim();
  if (empty) return { value: null, empty: true };
  const value = parseNumber(raw);
  if (value == null) {
    return {
      value: null,
      empty: false,
      error: `Please enter a valid ${label}.`,
    };
  }
  return { value, empty: false };
}

export function evaluateComplexNumber(input: ComplexNumberInput): {
  errors: ComplexNumberFieldErrors;
  result: ComplexNumberResult | null;
  incomplete: boolean;
} {
  const errors: ComplexNumberFieldErrors = {};
  const aP = parsePart(input.a, 'real part a');
  const bP = parsePart(input.b, 'imaginary part b');
  const cP = parsePart(input.c, 'real part c');
  const dP = parsePart(input.d, 'imaginary part d');

  if (aP.error) errors.a = aP.error;
  if (bP.error) errors.b = bP.error;
  if (cP.error) errors.c = cP.error;
  if (dP.error) errors.d = dP.error;

  if (errors.a || errors.b || errors.c || errors.d) {
    return { errors, result: null, incomplete: true };
  }

  const z1Empty = aP.empty && bP.empty;
  if (z1Empty) {
    return { errors: {}, result: null, incomplete: true };
  }

  const binary = isBinaryOperation(input.operation);
  if (binary && cP.empty && dP.empty) {
    return { errors: {}, result: null, incomplete: true };
  }

  const z1 = {
    re: aP.empty ? 0 : aP.value!,
    im: bP.empty ? 0 : bP.value!,
  };
  const z2 = {
    re: cP.empty ? 0 : cP.value!,
    im: dP.empty ? 0 : dP.value!,
  };

  const built = buildComplexNumberResult({
    z1,
    z2,
    operation: input.operation,
    precision: input.precision,
    angleUnit: input.angleUnit,
  });

  if (!built.ok) {
    return {
      errors: { form: built.error },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result: built.result, incomplete: false };
}

export function resetComplexNumberCalculator(): ComplexNumberInput {
  return createDefaultInput();
}

export function clearComplexNumberCalculator(): ComplexNumberInput {
  return createBlankInput();
}
