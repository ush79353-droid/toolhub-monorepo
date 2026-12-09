import {
  buildFractionToPercentResult,
  buildPercentToFractionResult,
  parseNumber,
} from './calculation';
import {
  createBlankFractionInput,
  createBlankPercentInput,
  createDefaultFractionInput,
  createDefaultPercentInput,
  type FractionFieldErrors,
  type FractionToPercentInput,
  type FractionToPercentResult,
  type PercentFieldErrors,
  type PercentToFractionInput,
  type PercentToFractionResult,
} from './types';

export function validateFractionInput(
  input: FractionToPercentInput,
): FractionFieldErrors {
  const errors: FractionFieldErrors = {};
  const nRaw = input.numerator.trim();
  const dRaw = input.denominator.trim();

  if (nRaw) {
    const n = parseNumber(input.numerator);
    if (n == null) errors.numerator = 'Enter a valid number.';
  }
  if (dRaw) {
    const d = parseNumber(input.denominator);
    if (d == null) {
      errors.denominator = 'Enter a valid number.';
    } else if (d === 0) {
      errors.denominator = 'Denominator cannot be zero.';
    }
  }
  return errors;
}

export function evaluateFractionToPercent(input: FractionToPercentInput): {
  errors: FractionFieldErrors;
  result: FractionToPercentResult | null;
  incomplete: boolean;
} {
  const errors = validateFractionInput(input);
  if (errors.numerator || errors.denominator) {
    return { errors, result: null, incomplete: true };
  }

  if (!input.numerator.trim() || !input.denominator.trim()) {
    return { errors, result: null, incomplete: true };
  }

  const numerator = parseNumber(input.numerator);
  const denominator = parseNumber(input.denominator);
  if (numerator == null || denominator == null) {
    return { errors, result: null, incomplete: true };
  }
  if (denominator === 0) {
    return {
      errors: { denominator: 'Denominator cannot be zero.' },
      result: null,
      incomplete: false,
    };
  }

  const result = buildFractionToPercentResult({
    numerator,
    denominator,
    precision: input.precision,
  });
  if (!result) {
    return {
      errors: { form: 'Unable to convert this fraction.' },
      result: null,
      incomplete: false,
    };
  }
  return { errors: {}, result, incomplete: false };
}

export function validatePercentInput(
  input: PercentToFractionInput,
): PercentFieldErrors {
  const errors: PercentFieldErrors = {};
  if (input.percentage.trim()) {
    const p = parseNumber(input.percentage);
    if (p == null) errors.percentage = 'Enter a valid percentage.';
  }
  return errors;
}

export function evaluatePercentToFraction(input: PercentToFractionInput): {
  errors: PercentFieldErrors;
  result: PercentToFractionResult | null;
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
    return { errors, result: null, incomplete: true };
  }

  const result = buildPercentToFractionResult({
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

export function resetFractionCalculator(): FractionToPercentInput {
  return createDefaultFractionInput();
}

export function clearFractionCalculator(
  precision: FractionToPercentInput['precision'] = 2,
): FractionToPercentInput {
  return createBlankFractionInput(precision);
}

export function resetPercentCalculator(): PercentToFractionInput {
  return createDefaultPercentInput();
}

export function clearPercentCalculator(
  precision: PercentToFractionInput['precision'] = 2,
): PercentToFractionInput {
  return createBlankPercentInput(precision);
}
