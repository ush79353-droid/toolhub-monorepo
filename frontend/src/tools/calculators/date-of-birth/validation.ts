import {
  MAX_DAYS,
  MAX_MONTHS,
  MAX_WEEKS,
  MAX_YEARS,
  calculateAgeFromDateOfBirth,
  calculateEstimatedDateOfBirth,
  compareCalendarDates,
  normalizeDate,
} from './calculation';
import type {
  AgeUnit,
  DateOfBirthFieldErrors,
  DateOfBirthInput,
  DateOfBirthResult,
} from './types';

function parseAge(
  raw: string,
  unit: AgeUnit
): { ok: true; value: number } | { ok: false; message: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, message: 'Enter an age.' };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, message: 'Enter a valid numeric age.' };
  }
  if (value < 0) {
    return { ok: false, message: 'Age cannot be negative.' };
  }

  const max =
    unit === 'years'
      ? MAX_YEARS
      : unit === 'months'
        ? MAX_MONTHS
        : unit === 'weeks'
          ? MAX_WEEKS
          : MAX_DAYS;

  if (value > max) {
    return {
      ok: false,
      message: `Age is too large for ${unit} (max ${max.toLocaleString('en-US')}).`,
    };
  }

  if ((unit === 'days' || unit === 'weeks') && !Number.isInteger(value)) {
    // Allow fractional weeks via days remainder; require whole days/weeks integers
    // for days; weeks may be fractional (handled in engine). Days must be whole.
    if (unit === 'days') {
      return { ok: false, message: 'Age in days must be a whole number.' };
    }
  }

  return { ok: true, value };
}

export function evaluateDateOfBirth(input: DateOfBirthInput): {
  errors: DateOfBirthFieldErrors;
  result: DateOfBirthResult | null;
} {
  const errors: DateOfBirthFieldErrors = {};
  const referenceIso = normalizeDate(input.referenceDate);
  const dobIso = normalizeDate(input.dateOfBirth);
  const hasDob = Boolean(input.dateOfBirth.trim());
  const hasAge = Boolean(input.age.trim());

  if (!input.referenceDate.trim()) {
    errors.referenceDate = 'Enter the On (reference) date.';
  } else if (!referenceIso) {
    errors.referenceDate = 'Enter a valid On date.';
  }

  if (hasDob) {
    if (!dobIso) {
      errors.dateOfBirth = 'Enter a valid date of birth.';
    }
  }

  let ageParsed: { ok: true; value: number } | { ok: false; message: string } | null =
    null;
  if (hasAge) {
    ageParsed = parseAge(input.age, input.ageUnit);
    if (!ageParsed.ok) {
      errors.age = ageParsed.message;
    }
  }

  if (!hasDob && !hasAge) {
    errors.form =
      'Enter a date of birth to calculate age, or an age to estimate a birth date.';
  }

  if (Object.keys(errors).length > 0 || !referenceIso) {
    return { errors, result: null };
  }

  // Prefer known DOB → age mode when DOB is present.
  if (hasDob && dobIso) {
    if (compareCalendarDates(referenceIso, dobIso) < 0) {
      return {
        errors: {
          dateOfBirth:
            'Date of birth cannot be after the On (reference) date.',
        },
        result: null,
      };
    }

    try {
      return {
        errors: {},
        result: calculateAgeFromDateOfBirth(
          dobIso,
          referenceIso,
          input.countHoursAndMinutes
        ),
      };
    } catch {
      return {
        errors: { form: 'Unable to calculate age for these dates.' },
        result: null,
      };
    }
  }

  // Age → estimated DOB
  if (hasAge && ageParsed?.ok) {
    try {
      return {
        errors: {},
        result: calculateEstimatedDateOfBirth(
          referenceIso,
          ageParsed.value,
          input.ageUnit,
          input.countHoursAndMinutes
        ),
      };
    } catch {
      return {
        errors: {
          form: 'Unable to estimate a date of birth for these inputs.',
        },
        result: null,
      };
    }
  }

  return { errors, result: null };
}
