import { buildEgyptianResult, parseNonNegInt } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type EfFieldErrors,
  type EgyptianFractionsInput,
  type EgyptianFractionsResult,
} from './types';

export function evaluateEgyptianFractions(input: EgyptianFractionsInput): {
  errors: EfFieldErrors;
  result: EgyptianFractionsResult | null;
  incomplete: boolean;
} {
  const nEmpty = !input.numerator.trim();
  const dEmpty = !input.denominator.trim();
  if (nEmpty || dEmpty) {
    return { errors: {}, result: null, incomplete: true };
  }

  const errors: EfFieldErrors = {};
  const n = parseNonNegInt(input.numerator);
  const d = parseNonNegInt(input.denominator);

  if (!n.ok) {
    if (n.reason === 'negative') {
      errors.numerator =
        'Negative numerators are not supported — Egyptian unit fractions are positive.';
    } else if (n.reason === 'too_large') {
      errors.numerator = 'Numerator is too large.';
    } else {
      errors.numerator = 'Enter a non-negative whole number.';
    }
  }
  if (!d.ok) {
    if (d.reason === 'negative') {
      errors.denominator =
        'Negative denominators are not supported — use a positive denominator.';
    } else if (d.reason === 'too_large') {
      errors.denominator = 'Denominator is too large.';
    } else {
      errors.denominator = 'Enter a positive whole number.';
    }
  } else if (d.value === 0n) {
    errors.denominator = 'Denominator cannot be zero.';
    errors.form = 'Denominator cannot be zero.';
  }

  if (Object.keys(errors).length) {
    return { errors, result: null, incomplete: false };
  }

  const built = buildEgyptianResult(n.ok ? n.value : 0n, d.ok ? d.value : 1n);
  if ('error' in built) {
    return {
      errors: { form: built.error },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result: built, incomplete: false };
}

export function resetEgyptianFractionsCalculator(): EgyptianFractionsInput {
  return createDefaultInput();
}

export function clearEgyptianFractionsCalculator(): EgyptianFractionsInput {
  return createBlankInput();
}
