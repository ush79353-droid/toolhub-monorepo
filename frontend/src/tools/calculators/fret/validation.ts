import { calculateFrets } from './calculation';
import {
  MAX_FRET_COUNT,
  MIN_FRET_COUNT,
  type FretFieldErrors,
  type FretInput,
  type FretResult,
} from './types';

export function evaluateFrets(input: FretInput): {
  errors: FretFieldErrors;
  result: FretResult | null;
} {
  const errors: FretFieldErrors = {};
  const raw = input.scaleLength.trim();
  const scale = Number(raw);

  if (!raw) {
    errors.scaleLength = 'Enter a scale length.';
  } else if (!Number.isFinite(scale)) {
    errors.scaleLength = 'Scale length must be a number.';
  } else if (scale <= 0) {
    errors.scaleLength = 'Scale length must be greater than zero.';
  }

  if (
    !Number.isInteger(input.fretCount) ||
    input.fretCount < MIN_FRET_COUNT ||
    input.fretCount > MAX_FRET_COUNT
  ) {
    errors.fretCount = `Fret count must be an integer from ${MIN_FRET_COUNT} to ${MAX_FRET_COUNT}.`;
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return { errors, result: calculateFrets(input, scale) };
}
