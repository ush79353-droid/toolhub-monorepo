import {
  calculateAgeOnOtherPlanets,
  compareCalendarDates,
  isValidDate,
} from './calculation';
import { localTodayIso } from './types';
import type {
  AgeOnOtherPlanetsFieldErrors,
  AgeOnOtherPlanetsInput,
  AgeOnOtherPlanetsResult,
} from './types';

const MAX_EARTH_AGE = 500;

function parseEarthAge(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (!/^\d+(\.\d+)?$/.test(trimmed)) return null;
  const n = Number(trimmed);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function evaluateAgeOnOtherPlanets(input: AgeOnOtherPlanetsInput): {
  errors: AgeOnOtherPlanetsFieldErrors;
  result: AgeOnOtherPlanetsResult | null;
} {
  const errors: AgeOnOtherPlanetsFieldErrors = {};
  const today = localTodayIso();

  if (input.mode === 'earth-age') {
    const parsed = parseEarthAge(input.earthAgeYears);
    if (parsed == null) {
      errors.earthAgeYears =
        input.earthAgeYears.trim() === ''
          ? 'Enter your age on Earth.'
          : 'Enter a valid non-negative number (decimals allowed).';
    } else if (parsed < 0) {
      errors.earthAgeYears = 'Age cannot be negative.';
    } else if (parsed > MAX_EARTH_AGE) {
      errors.earthAgeYears = `Enter an age of ${MAX_EARTH_AGE} years or less.`;
    }

    if (Object.keys(errors).length > 0) {
      return { errors, result: null };
    }

    try {
      return { errors, result: calculateAgeOnOtherPlanets(input) };
    } catch {
      return {
        errors: { form: 'Unable to calculate with the current Earth age.' },
        result: null,
      };
    }
  }

  const dob = input.dateOfBirth.trim();
  const ref = input.referenceDate.trim();

  if (!dob) {
    errors.dateOfBirth = 'Enter a date of birth.';
  } else if (!isValidDate(dob)) {
    errors.dateOfBirth = 'Enter a valid date of birth.';
  } else if (compareCalendarDates(dob, today) > 0) {
    errors.dateOfBirth = 'Date of birth cannot be in the future.';
  }

  if (!ref) {
    errors.referenceDate = 'Enter a reference date.';
  } else if (!isValidDate(ref)) {
    errors.referenceDate = 'Enter a valid reference date.';
  }

  if (
    !errors.dateOfBirth &&
    !errors.referenceDate &&
    dob &&
    ref &&
    compareCalendarDates(ref, dob) < 0
  ) {
    errors.referenceDate =
      'Reference date cannot be before the date of birth.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    const result = calculateAgeOnOtherPlanets(input);
    if (result.earthAgeYears > MAX_EARTH_AGE) {
      return {
        errors: {
          dateOfBirth: `Calculated Earth age exceeds ${MAX_EARTH_AGE} years.`,
        },
        result: null,
      };
    }
    return { errors, result };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current dates.' },
      result: null,
    };
  }
}
