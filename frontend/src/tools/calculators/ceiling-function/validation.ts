import { buildCeilingResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type CeilingInput,
  type CeilingResult,
  type CfFieldErrors,
} from './types';

export function evaluateCeiling(input: CeilingInput): {
  errors: CfFieldErrors;
  result: CeilingResult | null;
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

  const result = buildCeilingResult(x);
  if (!result) {
    return {
      errors: { form: 'Unable to calculate the ceiling of this value.' },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function resetCeilingCalculator(): CeilingInput {
  return createDefaultInput();
}

export function clearCeilingCalculator(): CeilingInput {
  return createBlankInput();
}
