import {
  evaluateReverseTimeInput,
  parsePositiveNumber,
} from './calculation';
import type {
  ReverseTimeFieldErrors,
  ReverseTimeInput,
  ReverseTimeResult,
} from './types';
import { TIME_UNIT_FIELDS } from './types';

export function validateReverseTimeInput(
  value: number
): boolean {
  return Number.isFinite(value) && value > 0;
}

export function validateReverseTimeForm(
  input: ReverseTimeInput
): ReverseTimeFieldErrors {
  const errors: ReverseTimeFieldErrors = {};
  let anyFilled = false;

  for (const field of TIME_UNIT_FIELDS) {
    const raw = input[field.inputKey].trim();
    if (raw === '') continue;
    anyFilled = true;
    const n = parsePositiveNumber(raw);
    if (n === null || Number.isNaN(n)) {
      errors[field.inputKey] = 'Enter a valid positive number.';
    } else if (n < 0) {
      errors[field.inputKey] = 'Frequency cannot be negative.';
    } else if (n === 0) {
      errors[field.inputKey] =
        'Zero frequency would make the interval infinite. Enter a positive rate.';
    } else if (!Number.isFinite(n)) {
      errors[field.inputKey] = 'Enter a finite positive number.';
    }
  }

  if (!anyFilled) {
    // empty form is allowed (no result); no form error
  }

  return errors;
}

export function hasFieldErrors(errors: ReverseTimeFieldErrors): boolean {
  return Object.values(errors).some(Boolean);
}

export function evaluateReverseTime(input: ReverseTimeInput): {
  errors: ReverseTimeFieldErrors;
  result: ReverseTimeResult | null;
} {
  const errors = validateReverseTimeForm(input);
  const hasValid =
    TIME_UNIT_FIELDS.some((f) => {
      const raw = input[f.inputKey].trim();
      if (raw === '') return false;
      const n = parsePositiveNumber(raw);
      return n != null && !Number.isNaN(n) && n > 0 && Number.isFinite(n);
    });

  if (!hasValid) {
    return {
      errors,
      result: hasFieldErrors(errors)
        ? null
        : evaluateReverseTimeInput(input),
    };
  }

  // Still compute results for valid fields even if siblings have errors
  try {
    return {
      errors,
      result: evaluateReverseTimeInput(input),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate reverse time for these inputs.' },
      result: null,
    };
  }
}
