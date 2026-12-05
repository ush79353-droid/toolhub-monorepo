import { convertPropagationDelay } from './calculation';
import type {
  PdFieldErrors,
  PropagationDelayInput,
  PropagationDelayResult,
} from './types';

export function validatePropagationInputs(
  input: PropagationDelayInput
): PdFieldErrors {
  const errors: PdFieldErrors = {};

  const distRaw = input.distance.trim();
  if (distRaw === '') {
    errors.distance = 'Distance is required.';
  } else {
    const d = Number(distRaw);
    if (!Number.isFinite(d)) {
      errors.distance = 'Distance must be a finite number.';
    } else if (d < 0) {
      errors.distance = 'Distance cannot be negative.';
    }
  }

  const vfRaw = input.velocityFactor.trim();
  if (vfRaw === '') {
    errors.velocityFactor = 'Velocity factor is required.';
  } else {
    const vf = Number(vfRaw);
    if (!Number.isFinite(vf)) {
      errors.velocityFactor = 'Velocity factor must be a finite number.';
    } else if (!(vf > 0)) {
      errors.velocityFactor = 'Velocity factor must be greater than zero.';
    } else if (vf > 1) {
      errors.velocityFactor =
        'Velocity factor must be ≤ 1 for conventional passive media.';
    }
  }

  return errors;
}

export function evaluatePropagationDelay(input: PropagationDelayInput): {
  errors: PdFieldErrors;
  result: PropagationDelayResult | null;
} {
  const errors = validatePropagationInputs(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const converted = convertPropagationDelay(input);
  if ('error' in converted) {
    errors.form = converted.error;
    return { errors, result: null };
  }

  return { errors, result: converted };
}
