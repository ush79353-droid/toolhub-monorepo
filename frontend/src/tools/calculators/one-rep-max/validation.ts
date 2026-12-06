import {
  EPLEY_MAX_REPS,
  NSCA_MAX_REPS,
  calculateOneRepMax,
} from './calculation';
import type {
  OneRepMaxFieldErrors,
  OneRepMaxInput,
  OneRepMaxResult,
} from './types';

export interface OneRepMaxValidation {
  isValid: boolean;
  errors: OneRepMaxFieldErrors;
  result: OneRepMaxResult | null;
}

export function validateOneRepMaxInput(
  input: OneRepMaxInput,
): OneRepMaxValidation {
  const weightRaw = input.weight.trim();
  const repsRaw = input.reps.trim();

  if (!weightRaw && !repsRaw) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: OneRepMaxFieldErrors = {};

  const weight = Number(weightRaw);
  if (!weightRaw || !Number.isFinite(weight) || weight <= 0) {
    errors.weight = 'Enter a positive load.';
  }

  const reps = Number(repsRaw);
  const maxReps =
    input.lift === 'notSpecified' ? EPLEY_MAX_REPS : NSCA_MAX_REPS;
  if (
    !repsRaw ||
    !Number.isFinite(reps) ||
    !Number.isInteger(reps) ||
    reps < 1
  ) {
    errors.reps = 'Enter a whole number of repetitions (≥ 1).';
  } else if (reps > maxReps) {
    errors.reps =
      input.lift === 'notSpecified'
        ? `Epley estimates support 1–${EPLEY_MAX_REPS} reps.`
        : `NSCA coefficients are defined for 1–${NSCA_MAX_REPS} reps.`;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateOneRepMax(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not estimate one-rep max.' },
      result: null,
    };
  }

  return { isValid: true, errors: {}, result };
}
