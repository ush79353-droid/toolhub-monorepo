import { buildAddSubFractionsResult, parseInteger, parseWhole } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type AddSubFractionsInput,
  type AddSubFractionsResult,
  type AsfFieldErrors,
  type FractionParts,
} from './types';

function validateParts(
  parts: FractionParts,
  format: AddSubFractionsInput['format'],
  prefix: 'first' | 'second',
): AsfFieldErrors {
  const errors: AsfFieldErrors = {};
  const denRaw = parts.denominator.trim();
  const numRaw = parts.numerator.trim();
  const wholeRaw = parts.whole.trim();

  if (format === 'mixed' && wholeRaw && parseWhole(wholeRaw, true) == null) {
    if (prefix === 'first') errors.firstWhole = 'Enter a valid whole number.';
    else errors.secondWhole = 'Enter a valid whole number.';
  }

  if (numRaw && parseInteger(numRaw) == null) {
    if (prefix === 'first') errors.firstNum = 'Enter a valid integer numerator.';
    else errors.secondNum = 'Enter a valid integer numerator.';
  }

  if (denRaw) {
    const den = parseInteger(denRaw);
    if (den == null) {
      if (prefix === 'first')
        errors.firstDen = 'Enter a valid integer denominator.';
      else errors.secondDen = 'Enter a valid integer denominator.';
    } else if (den === 0) {
      if (prefix === 'first') errors.firstDen = 'Denominator cannot be zero.';
      else errors.secondDen = 'Denominator cannot be zero.';
    }
  }

  return errors;
}

function partsComplete(
  parts: FractionParts,
  format: AddSubFractionsInput['format'],
): boolean {
  if (!parts.numerator.trim() || !parts.denominator.trim()) return false;
  if (format === 'mixed') {
    // whole may be empty (=0)
    return true;
  }
  return true;
}

export function evaluateAddSubFractions(input: AddSubFractionsInput): {
  errors: AsfFieldErrors;
  result: AddSubFractionsResult | null;
  incomplete: boolean;
} {
  const e1 = validateParts(input.first, input.format, 'first');
  const e2 = validateParts(input.second, input.format, 'second');
  const errors = { ...e1, ...e2 };

  if (
    Object.keys(errors).length > 0 &&
    (errors.firstDen ||
      errors.secondDen ||
      errors.firstNum ||
      errors.secondNum ||
      errors.firstWhole ||
      errors.secondWhole)
  ) {
    // If fields are incomplete, prefer incomplete over hard errors for empty
    const firstDone = partsComplete(input.first, input.format);
    const secondDone = partsComplete(input.second, input.format);
    if (!firstDone || !secondDone) {
      return { errors, result: null, incomplete: true };
    }
  }

  if (
    !partsComplete(input.first, input.format) ||
    !partsComplete(input.second, input.format)
  ) {
    return { errors, result: null, incomplete: true };
  }

  if (
    errors.firstDen ||
    errors.secondDen ||
    errors.firstNum ||
    errors.secondNum ||
    errors.firstWhole ||
    errors.secondWhole
  ) {
    return { errors, result: null, incomplete: false };
  }

  const built = buildAddSubFractionsResult(
    input.operation,
    input.format,
    input.first,
    input.second,
  );

  if ('error' in built) {
    return {
      errors: { form: built.error },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result: built, incomplete: false };
}

export function resetAddSubFractionsCalculator(): AddSubFractionsInput {
  return createDefaultInput();
}

export function clearAddSubFractionsCalculator(): AddSubFractionsInput {
  return createBlankInput();
}
