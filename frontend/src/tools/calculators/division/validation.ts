import {
  buildDivisionResult,
  formatNum,
  isWholeNumber,
  parseNumber,
  parsePrecision,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type DivFieldErrors,
  type DivisionInput,
  type DivisionResult,
} from './types';

export function evaluateDivision(input: DivisionInput): {
  errors: DivFieldErrors;
  result: DivisionResult | null;
  incomplete: boolean;
} {
  const aEmpty = !input.a.trim();
  const bEmpty = !input.b.trim();
  if (aEmpty || bEmpty) {
    return { errors: {}, result: null, incomplete: true };
  }

  const errors: DivFieldErrors = {};
  const a = parseNumber(input.a);
  const b = parseNumber(input.b);
  const precision = parsePrecision(input.precision);

  if (a == null) {
    errors.a = 'Please enter a valid numerical value.';
  }
  if (b == null) {
    errors.b = 'Please enter a valid numerical value.';
  } else if (b === 0) {
    errors.b = 'Division by zero is undefined.';
    errors.form = 'Division by zero is undefined.';
  }
  if (precision == null) {
    errors.precision = 'Precision must be an integer from 0 to 12.';
  }

  if (
    (input.mode === 'integer' || input.mode === 'long') &&
    a != null &&
    b != null &&
    b !== 0
  ) {
    if (!isWholeNumber(a) || !isWholeNumber(b)) {
      errors.form =
        'Integer and long-division modes require whole-number dividend and divisor.';
      if (!isWholeNumber(a)) errors.a = 'Enter a whole number for this mode.';
      if (!isWholeNumber(b)) errors.b = 'Enter a whole number for this mode.';
    }
  }

  if (Object.keys(errors).length) {
    return { errors, result: null, incomplete: false };
  }

  const result = buildDivisionResult(
    a!,
    b!,
    input,
    formatNum(a!),
    formatNum(b!),
    precision!,
  );

  if (!result) {
    return {
      errors: { form: 'Unable to compute this division.' },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function resetDivisionCalculator(): DivisionInput {
  return createDefaultInput();
}

export function clearDivisionCalculator(): DivisionInput {
  return createBlankInput();
}
