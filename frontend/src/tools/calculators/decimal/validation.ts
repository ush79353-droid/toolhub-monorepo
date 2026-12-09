import { buildDecimalResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type DecFieldErrors,
  type DecimalInput,
  type DecimalResult,
} from './types';

function needsB(mode: DecimalInput['mode']): boolean {
  return (
    mode === 'add' ||
    mode === 'subtract' ||
    mode === 'multiply' ||
    mode === 'divide' ||
    mode === 'compare' ||
    mode === 'fromFraction'
  );
}

export function evaluateDecimal(input: DecimalInput): {
  errors: DecFieldErrors;
  result: DecimalResult | null;
  incomplete: boolean;
} {
  if (!input.a.trim() || (needsB(input.mode) && !input.b.trim())) {
    return { errors: {}, result: null, incomplete: true };
  }

  const a = parseNumber(input.a);
  const errors: DecFieldErrors = {};
  if (a == null) errors.a = 'Please enter a valid decimal number.';

  let b: number | null = null;
  if (needsB(input.mode)) {
    b = parseNumber(input.b);
    if (b == null) errors.b = 'Please enter a valid decimal number.';
  }

  const prec = Number(input.precision.trim());
  if (
    input.precision.trim() &&
    (!Number.isInteger(prec) || prec < 0 || prec > 10)
  ) {
    errors.precision = 'Precision must be a whole number from 0 to 10.';
  }

  if (Object.keys(errors).length) {
    return {
      errors: { ...errors, form: 'Please enter valid numerical values.' },
      result: null,
      incomplete: false,
    };
  }

  if (
    (input.mode === 'divide' || input.mode === 'fromFraction') &&
    b === 0
  ) {
    return {
      errors: {
        b: 'Division by zero is undefined.',
        form: 'Division by zero is undefined.',
      },
      result: null,
      incomplete: false,
    };
  }

  const result = buildDecimalResult(
    input.mode,
    input.a,
    input.b,
    input.precision,
  );
  if (!result) {
    return {
      errors: { form: 'Unable to calculate with these inputs.' },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function resetDecimalCalculator(): DecimalInput {
  return createDefaultInput();
}

export function clearDecimalCalculator(): DecimalInput {
  return createBlankInput();
}
