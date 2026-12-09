import { buildFloorDivisionResult, parseScaled } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type FloorDivFieldErrors,
  type FloorDivisionInput,
  type FloorDivisionResult,
} from './types';

export function evaluateFloorDivision(input: FloorDivisionInput): {
  errors: FloorDivFieldErrors;
  result: FloorDivisionResult | null;
  incomplete: boolean;
} {
  const aEmpty = !input.a.trim();
  const bEmpty = !input.b.trim();
  if (aEmpty || bEmpty) {
    return { errors: {}, result: null, incomplete: true };
  }

  const errors: FloorDivFieldErrors = {};
  const a = parseScaled(input.a);
  const b = parseScaled(input.b);

  if (!a.ok) {
    errors.a =
      a.reason === 'too_large'
        ? 'Number is too large (max 18 significant digits).'
        : a.reason === 'too_precise'
          ? 'Too many decimal places (max 12).'
          : 'Please enter a valid numerical value.';
  }
  if (!b.ok) {
    errors.b =
      b.reason === 'too_large'
        ? 'Number is too large (max 18 significant digits).'
        : b.reason === 'too_precise'
          ? 'Too many decimal places (max 12).'
          : 'Please enter a valid numerical value.';
  } else if (b.coeff === 0n) {
    errors.b = 'Division by zero is undefined.';
    errors.form = 'Division by zero is undefined.';
  }

  if (Object.keys(errors).length || !a.ok || !b.ok) {
    return { errors, result: null, incomplete: false };
  }

  const result = buildFloorDivisionResult(a, b);
  if (!result) {
    return {
      errors: { form: 'Unable to compute floor division.' },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function resetFloorDivisionCalculator(): FloorDivisionInput {
  return createDefaultInput();
}

export function clearFloorDivisionCalculator(): FloorDivisionInput {
  return createBlankInput();
}
