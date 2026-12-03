import {
  calculateAgeDifference,
  isValidDate,
} from './calculation';
import type {
  AgeDifferenceFieldErrors,
  AgeDifferenceInput,
  AgeDifferenceResult,
  CalendarDifference,
} from './types';

function parseNonNegInt(
  raw: string,
  label: string,
  allowEmptyAsZero: boolean
): { ok: true; value: number } | { ok: false; message: string } {
  const t = raw.trim();
  if (t === '') {
    if (allowEmptyAsZero) return { ok: true, value: 0 };
    return { ok: false, message: `Please enter ${label}.` };
  }
  if (!/^\d+$/.test(t)) {
    return { ok: false, message: `${label} must be a whole number.` };
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    return { ok: false, message: `${label} cannot be negative.` };
  }
  if (n > 200000) {
    return { ok: false, message: `${label} is too large.` };
  }
  return { ok: true, value: n };
}

function parseAgeParts(
  years: string,
  months: string,
  days: string,
  who: string,
  errors: AgeDifferenceFieldErrors,
  yearKey: keyof AgeDifferenceFieldErrors,
  monthKey: keyof AgeDifferenceFieldErrors,
  dayKey: keyof AgeDifferenceFieldErrors
): CalendarDifference | null {
  const y = parseNonNegInt(years, `${who}'s years`, false);
  const m = parseNonNegInt(months, `${who}'s months`, true);
  const d = parseNonNegInt(days, `${who}'s days`, true);
  if (!y.ok) errors[yearKey] = y.message;
  if (!m.ok) errors[monthKey] = m.message;
  if (!d.ok) errors[dayKey] = d.message;
  if (!y.ok || !m.ok || !d.ok) return null;
  if (m.value > 600) {
    errors[monthKey] = `${who}'s months is too large.`;
    return null;
  }
  if (d.value > 36600) {
    errors[dayKey] = `${who}'s days is too large.`;
    return null;
  }
  // Normalize months >= 12 into years for cleaner display math
  const extraYears = Math.floor(m.value / 12);
  return {
    years: y.value + extraYears,
    months: m.value % 12,
    days: d.value,
  };
}

export function evaluateAgeDifference(input: AgeDifferenceInput): {
  errors: AgeDifferenceFieldErrors;
  result: AgeDifferenceResult | null;
} {
  const errors: AgeDifferenceFieldErrors = {};

  if (input.method === 'age') {
    const a = parseAgeParts(
      input.p1Years,
      input.p1Months,
      input.p1Days,
      'Person 1',
      errors,
      'p1Years',
      'p1Months',
      'p1Days'
    );
    const b = parseAgeParts(
      input.p2Years,
      input.p2Months,
      input.p2Days,
      'Person 2',
      errors,
      'p2Years',
      'p2Months',
      'p2Days'
    );
    if (!a || !b) return { errors, result: null };
    return {
      errors,
      result: calculateAgeDifference({ method: 'age', age1: a, age2: b }),
    };
  }

  if (input.method === 'date-of-birth') {
    if (!input.p1BirthDate.trim()) {
      errors.p1BirthDate = "Please enter Person 1's date of birth.";
    } else if (!isValidDate(input.p1BirthDate)) {
      errors.p1BirthDate = 'Please enter a valid date of birth.';
    }
    if (!input.p2BirthDate.trim()) {
      errors.p2BirthDate = "Please enter Person 2's date of birth.";
    } else if (!isValidDate(input.p2BirthDate)) {
      errors.p2BirthDate = 'Please enter a valid date of birth.';
    }
    if (errors.p1BirthDate || errors.p2BirthDate) {
      return { errors, result: null };
    }
    return {
      errors,
      result: calculateAgeDifference({
        method: 'date-of-birth',
        birthDate1: input.p1BirthDate.trim(),
        birthDate2: input.p2BirthDate.trim(),
      }),
    };
  }

  // birth-year
  const y1 = parseNonNegInt(input.p1BirthYear, "Person 1's birth year", false);
  const y2 = parseNonNegInt(input.p2BirthYear, "Person 2's birth year", false);
  if (!y1.ok) errors.p1BirthYear = y1.message;
  if (!y2.ok) errors.p2BirthYear = y2.message;
  if (y1.ok && (y1.value < 1 || y1.value > 9999)) {
    errors.p1BirthYear = 'Please enter a valid birth year.';
  }
  if (y2.ok && (y2.value < 1 || y2.value > 9999)) {
    errors.p2BirthYear = 'Please enter a valid birth year.';
  }
  if (errors.p1BirthYear || errors.p2BirthYear) {
    return { errors, result: null };
  }
  return {
    errors,
    result: calculateAgeDifference({
      method: 'birth-year',
      birthYear1: y1.ok ? y1.value : 0,
      birthYear2: y2.ok ? y2.value : 0,
    }),
  };
}
