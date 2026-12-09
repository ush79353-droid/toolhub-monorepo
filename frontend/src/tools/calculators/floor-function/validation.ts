import { buildFloorResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type FfFieldErrors,
  type FloorInput,
  type FloorResult,
} from './types';

export function evaluateFloor(input: FloorInput): {
  errors: FfFieldErrors;
  result: FloorResult | null;
  incomplete: boolean;
} {
  const raw = input.x;
  if (!raw.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }

  const x = parseNumber(raw);
  if (x == null) {
    return {
      errors: { x: 'Please enter a valid real number.' },
      result: null,
      incomplete: false,
    };
  }

  const result = buildFloorResult(x);
  if (!result) {
    return {
      errors: { form: 'Unable to calculate the floor of this value.' },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function resetFloorFunctionCalculator(): FloorInput {
  return createDefaultInput();
}

export function clearFloorFunctionCalculator(): FloorInput {
  return createBlankInput();
}
