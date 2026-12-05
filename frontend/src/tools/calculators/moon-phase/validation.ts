import {
  calculateMoonPhase,
  withEventFocus,
} from './calculation';
import type {
  MoonPhaseFieldErrors,
  MoonPhaseInput,
  MoonPhaseResult,
} from './types';

const ISO = /^(\d{4})-(\d{2})-(\d{2})$/;

export function isValidCalendarDate(iso: string): boolean {
  const m = ISO.exec(iso.trim());
  if (!m) return false;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (y < 1600 || y > 2499) return false;
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === mo - 1 &&
    dt.getUTCDate() === d
  );
}

export function validateMoonPhaseInput(
  input: MoonPhaseInput
): MoonPhaseFieldErrors {
  const errors: MoonPhaseFieldErrors = {};
  if (!input.date.trim()) {
    errors.date = 'Please select a valid date to calculate the Moon phase.';
    return errors;
  }
  if (!isValidCalendarDate(input.date)) {
    errors.date = 'Please select a valid date to calculate the Moon phase.';
  }
  return errors;
}

export function hasFieldErrors(errors: MoonPhaseFieldErrors): boolean {
  return Boolean(errors.form || errors.date);
}

export function evaluateMoonPhase(input: MoonPhaseInput): {
  errors: MoonPhaseFieldErrors;
  result: MoonPhaseResult | null;
} {
  if (!input.date.trim()) {
    return {
      errors: {
        date: 'Please select a valid date to calculate the Moon phase.',
      },
      result: null,
    };
  }
  const errors = validateMoonPhaseInput(input);
  if (hasFieldErrors(errors)) {
    return { errors, result: null };
  }
  try {
    const base = calculateMoonPhase(input.date.trim());
    return { errors: {}, result: withEventFocus(base, input.eventFocus) };
  } catch {
    return {
      errors: {
        date: 'Please select a valid date to calculate the Moon phase.',
      },
      result: null,
    };
  }
}
