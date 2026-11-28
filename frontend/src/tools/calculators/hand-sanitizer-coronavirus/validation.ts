import { calculateHandSanitizer, toMl } from './calculation';
import type {
  HandSanitizerFieldErrors,
  HandSanitizerInput,
  HandSanitizerResult,
} from './types';

export interface HandSanitizerValidation {
  errors: HandSanitizerFieldErrors;
  result: HandSanitizerResult | null;
}

export function validateHandSanitizerInput(
  input: HandSanitizerInput,
): HandSanitizerValidation {
  const errors: HandSanitizerFieldErrors = {};

  let people = 0;
  if (input.peopleRaw.trim() === '') {
    return { errors: {}, result: null };
  }
  const p = Number(input.peopleRaw);
  if (!Number.isFinite(p) || p < 0 || !Number.isInteger(p)) {
    errors.peopleRaw = 'Enter a whole number of people (≥ 0).';
  } else {
    people = p;
  }

  let days: number | null = null;
  let availableMl: number | null = null;

  if (input.mode === 'need') {
    if (input.daysRaw.trim() === '') {
      if (Object.keys(errors).length === 0) {
        // Days blank → blank results (distinct from zero-day need).
        return { errors: {}, result: null };
      }
    } else {
      const d = Number(input.daysRaw);
      if (!Number.isFinite(d) || d < 0) {
        errors.daysRaw = 'Enter non-negative days.';
      } else {
        days = d;
      }
    }
  } else {
    if (input.availableVolumeRaw.trim() === '') {
      if (Object.keys(errors).length === 0) {
        return { errors: {}, result: null };
      }
    } else {
      const v = Number(input.availableVolumeRaw);
      if (!Number.isFinite(v) || v < 0) {
        errors.availableVolumeRaw = 'Enter a non-negative volume.';
      } else {
        availableMl = toMl(v, input.availableVolumeUnit);
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return {
    errors: {},
    result: calculateHandSanitizer(input, { people, days, availableMl }),
  };
}
