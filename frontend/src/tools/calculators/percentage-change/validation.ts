import { buildPercentageChangeResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type ChangeMode,
  type PercentageChangeFieldErrors,
  type PercentageChangeInput,
  type PercentageChangeResult,
} from './types';

function modeErrors(
  mode: ChangeMode,
  a: number | null,
  b: number | null,
  aRaw: string,
  bRaw: string,
  direction: string,
): PercentageChangeFieldErrors {
  const errors: PercentageChangeFieldErrors = {};
  if (aRaw.trim() && a == null) errors.a = 'Enter a valid number.';
  if (bRaw.trim() && b == null) errors.b = 'Enter a valid number.';
  if (a == null || b == null) return errors;

  switch (mode) {
    case 'change':
    case 'increase':
    case 'decrease':
      if (a === 0) {
        errors.a =
          'Original value cannot be zero — percentage change is undefined.';
      }
      break;
    case 'difference':
      break;
    case 'reverse':
      if (direction === 'decrease' && b >= 100) {
        errors.b = 'Decrease must be less than 100%.';
      }
      if (direction === 'increase' && b <= -100) {
        errors.b = 'Increase rate must be greater than −100%.';
      }
      break;
    case 'final':
      if (direction === 'decrease' && b >= 100) {
        errors.b = 'Decrease must be less than 100%.';
      }
      break;
    default:
      break;
  }
  return errors;
}

export function evaluatePercentageChange(input: PercentageChangeInput): {
  errors: PercentageChangeFieldErrors;
  result: PercentageChangeResult | null;
  incomplete: boolean;
} {
  const mode = input.openMode;
  const fields = input.fields[mode];
  const a = parseNumber(fields.a);
  const b = parseNumber(fields.b);

  const errors = modeErrors(
    mode,
    a,
    b,
    fields.a,
    fields.b,
    fields.direction,
  );
  if (errors.a || errors.b || errors.form) {
    return { errors, result: null, incomplete: true };
  }

  if (!fields.a.trim() || !fields.b.trim()) {
    return { errors, result: null, incomplete: true };
  }
  if (a == null || b == null) {
    return { errors, result: null, incomplete: true };
  }

  // Both zeros for change modes
  if (
    (mode === 'change' || mode === 'increase' || mode === 'decrease') &&
    a === 0 &&
    b === 0
  ) {
    return {
      errors: {
        form:
          'Both values are zero — conventional percentage change is undefined.',
      },
      result: null,
      incomplete: false,
    };
  }

  const result = buildPercentageChangeResult({
    mode,
    a,
    b,
    direction: fields.direction,
    precision: input.precision,
  });
  if (!result) {
    return {
      errors: { form: 'Unable to calculate with these values.' },
      result: null,
      incomplete: false,
    };
  }
  return { errors: {}, result, incomplete: false };
}

export function resetPercentageChangeCalculator(): PercentageChangeInput {
  return createDefaultInput();
}

export function clearPercentageChangeCalculator(): PercentageChangeInput {
  return createBlankInput();
}
