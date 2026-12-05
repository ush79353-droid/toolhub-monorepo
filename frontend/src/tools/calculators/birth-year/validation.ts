import {
  MAX_DAYS,
  MAX_MONTHS,
  MAX_YEARS,
  calculateBirthYear,
  normalizeDate,
} from './calculation';
import type {
  BirthYearFieldErrors,
  BirthYearInput,
  BirthYearResult,
} from './types';

function parseAge(
  raw: string,
  unit: BirthYearInput['ageUnit']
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
    unit === 'years' ? MAX_YEARS : unit === 'months' ? MAX_MONTHS : MAX_DAYS;
  if (value > max) {
    return {
      ok: false,
      message: `Age is too large for ${unit} (max ${max.toLocaleString('en-US')}).`,
    };
  }

  if (unit === 'days' && !Number.isInteger(value)) {
    return {
      ok: false,
      message: 'Age in days must be a whole number.',
    };
  }

  if (unit === 'months' && !Number.isInteger(value)) {
    return {
      ok: false,
      message: 'Age in months must be a whole number.',
    };
  }

  return { ok: true, value };
}

export function evaluateBirthYear(input: BirthYearInput): {
  errors: BirthYearFieldErrors;
  result: BirthYearResult | null;
} {
  const errors: BirthYearFieldErrors = {};
  const referenceIso = normalizeDate(input.referenceDate);

  if (!input.referenceDate.trim()) {
    errors.referenceDate = 'Enter a reference date.';
  } else if (!referenceIso) {
    errors.referenceDate = 'Enter a valid reference date.';
  }

  const ageParsed = parseAge(input.age, input.ageUnit);
  if (!ageParsed.ok) {
    errors.age = ageParsed.message;
  }

  if (Object.keys(errors).length > 0 || !referenceIso || !ageParsed.ok) {
    return { errors, result: null };
  }

  try {
    const result = calculateBirthYear(
      referenceIso,
      ageParsed.value,
      input.ageUnit,
      input.birthdayRelation
    );
    if (result.birthYear < 1 || result.birthYear > 9999) {
      return {
        errors: {
          form: 'Calculated birth year is out of supported range.',
        },
        result: null,
      };
    }
    return { errors, result };
  } catch {
    return {
      errors: { form: 'Could not calculate a birth year for these inputs.' },
      result: null,
    };
  }
}
