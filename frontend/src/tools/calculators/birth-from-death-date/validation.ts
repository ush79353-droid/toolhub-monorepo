import {
  MAX_DAYS,
  MAX_MONTHS,
  MAX_YEARS,
  calculateBirthFromDeath,
  normalizeDate,
} from './calculation';
import type {
  BirthFromDeathFieldErrors,
  BirthFromDeathInput,
  BirthFromDeathResult,
} from './types';
import { localTodayIso } from './types';

function parseAge(
  raw: string,
  unit: BirthFromDeathInput['ageUnit']
): { ok: true; value: number } | { ok: false; message: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, message: 'Enter an age at death.' };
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

  return { ok: true, value };
}

export function evaluateBirthFromDeath(input: BirthFromDeathInput): {
  errors: BirthFromDeathFieldErrors;
  result: BirthFromDeathResult | null;
} {
  const errors: BirthFromDeathFieldErrors = {};
  const deathIso = normalizeDate(input.deathDate);

  if (!input.deathDate.trim()) {
    errors.deathDate = 'Enter a death date.';
  } else if (!deathIso) {
    errors.deathDate = 'Enter a valid death date.';
  }

  const ageParsed = parseAge(input.age, input.ageUnit);
  if (!ageParsed.ok) {
    errors.age = ageParsed.message;
  }

  if (Object.keys(errors).length > 0 || !deathIso || !ageParsed.ok) {
    return { errors, result: null };
  }

  try {
    const result = calculateBirthFromDeath(
      deathIso,
      ageParsed.value,
      input.ageUnit
    );
    // Soft note only — future death dates are allowed as hypothetical.
    if (deathIso > localTodayIso()) {
      // no hard error
    }
    return { errors, result };
  } catch {
    return {
      errors: {
        form: 'Could not calculate a birth date for these inputs.',
      },
      result: null,
    };
  }
}
