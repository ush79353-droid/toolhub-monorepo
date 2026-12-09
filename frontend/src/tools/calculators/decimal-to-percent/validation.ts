import {
  buildDecimalToPercentResult,
  buildPercentToDecimalResult,
  parseNumber,
} from './calculation';
import {
  createBlankDecimalInput,
  createBlankPercentInput,
  createDefaultDecimalInput,
  createDefaultPercentInput,
  type DecimalFieldErrors,
  type DecimalToPercentInput,
  type DecimalToPercentResult,
  type PercentFieldErrors,
  type PercentToDecimalInput,
  type PercentToDecimalResult,
} from './types';

export function validateDecimalInput(
  input: DecimalToPercentInput,
): DecimalFieldErrors {
  const errors: DecimalFieldErrors = {};
  if (input.decimal.trim()) {
    const n = parseNumber(input.decimal);
    if (n == null) {
      errors.decimal = 'Enter a valid decimal number.';
    }
  }
  return errors;
}

export function evaluateDecimalToPercent(input: DecimalToPercentInput): {
  errors: DecimalFieldErrors;
  result: DecimalToPercentResult | null;
  incomplete: boolean;
} {
  const errors = validateDecimalInput(input);
  if (errors.decimal) {
    return { errors, result: null, incomplete: true };
  }
  if (!input.decimal.trim()) {
    return { errors, result: null, incomplete: true };
  }

  const decimal = parseNumber(input.decimal);
  if (decimal == null) {
    return {
      errors: { decimal: 'Enter a valid decimal number.' },
      result: null,
      incomplete: false,
    };
  }

  const result = buildDecimalToPercentResult({
    decimal,
    precision: input.precision,
  });
  if (!result) {
    return {
      errors: { form: 'Unable to convert this decimal (value may be too large).' },
      result: null,
      incomplete: false,
    };
  }
  return { errors: {}, result, incomplete: false };
}

export function validatePercentInput(
  input: PercentToDecimalInput,
): PercentFieldErrors {
  const errors: PercentFieldErrors = {};
  if (input.percentage.trim()) {
    const n = parseNumber(input.percentage);
    if (n == null) {
      errors.percentage = 'Enter a valid percentage.';
    }
  }
  return errors;
}

export function evaluatePercentToDecimal(input: PercentToDecimalInput): {
  errors: PercentFieldErrors;
  result: PercentToDecimalResult | null;
  incomplete: boolean;
} {
  const errors = validatePercentInput(input);
  if (errors.percentage) {
    return { errors, result: null, incomplete: true };
  }
  if (!input.percentage.trim()) {
    return { errors, result: null, incomplete: true };
  }

  const percentage = parseNumber(input.percentage);
  if (percentage == null) {
    return {
      errors: { percentage: 'Enter a valid percentage.' },
      result: null,
      incomplete: false,
    };
  }

  const result = buildPercentToDecimalResult({
    percentage,
    precision: input.precision,
  });
  if (!result) {
    return {
      errors: { form: 'Unable to convert this percentage.' },
      result: null,
      incomplete: false,
    };
  }
  return { errors: {}, result, incomplete: false };
}

export function resetDecimalConverter(): DecimalToPercentInput {
  return createDefaultDecimalInput();
}

export function clearDecimalConverter(
  precision: DecimalToPercentInput['precision'] = 2,
): DecimalToPercentInput {
  return createBlankDecimalInput(precision);
}

export function resetPercentConverter(): PercentToDecimalInput {
  return createDefaultPercentInput();
}

export function clearPercentConverter(
  precision: PercentToDecimalInput['precision'] = 2,
): PercentToDecimalInput {
  return createBlankPercentInput(precision);
}
