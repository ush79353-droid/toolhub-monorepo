import { calculateLinearInches } from './calculation';
import type {
  LinearInchesFieldErrors,
  LinearInchesInput,
  LinearInchesResult,
} from './types';

const MAX_INCHES = 1_000_000;

function parseNonNegative(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  if (!/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function evaluateLinearInches(input: LinearInchesInput): {
  errors: LinearInchesFieldErrors;
  result: LinearInchesResult | null;
} {
  const errors: LinearInchesFieldErrors = {};

  const length = parseNonNegative(input.length);
  if (length == null) {
    errors.length = 'Please enter a valid length.';
  } else if (length < 0) {
    errors.length = 'Measurements cannot be negative.';
  }

  const width = parseNonNegative(input.width);
  if (width == null) {
    errors.width = 'Please enter a valid width.';
  } else if (width < 0) {
    errors.width = 'Measurements cannot be negative.';
  }

  const height = parseNonNegative(input.height);
  if (height == null) {
    errors.height = 'Please enter a valid height.';
  } else if (height < 0) {
    errors.height = 'Measurements cannot be negative.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const result = calculateLinearInches({
    length: length!,
    lengthUnit: input.lengthUnit,
    width: width!,
    widthUnit: input.widthUnit,
    height: height!,
    heightUnit: input.heightUnit,
  });

  if (
    result.lengthInches > MAX_INCHES ||
    result.widthInches > MAX_INCHES ||
    result.heightInches > MAX_INCHES
  ) {
    return {
      errors: { form: 'One or more dimensions are outside the supported range.' },
      result: null,
    };
  }

  return { errors, result };
}
