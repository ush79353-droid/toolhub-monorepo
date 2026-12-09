import { buildAbsoluteValueResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type AbsoluteValueInput,
  type AbsoluteValueResult,
  type AvFieldErrors,
} from './types';

export function evaluateAbsoluteValue(input: AbsoluteValueInput): {
  errors: AvFieldErrors;
  result: AbsoluteValueResult | null;
  incomplete: boolean;
} {
  const raw = input.x;
  if (!raw.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }

  const x = parseNumber(raw);
  if (x == null) {
    return {
      errors: { x: 'Enter a valid finite number.' },
      result: null,
      incomplete: false,
    };
  }

  const result = buildAbsoluteValueResult(x);
  if (!result) {
    return {
      errors: { form: 'Unable to calculate with this value.' },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function resetAbsoluteValueCalculator(): AbsoluteValueInput {
  return createDefaultInput();
}

export function clearAbsoluteValueCalculator(): AbsoluteValueInput {
  return createBlankInput();
}
