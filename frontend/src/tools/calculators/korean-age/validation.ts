import {
  buildResult,
  calculateKoreanAgeFromBirthYear,
  calculateKoreanAgeFromCurrentAge,
} from './calculation';
import type {
  KoreanAgeFieldErrors,
  KoreanAgeInput,
  KoreanAgeResult,
} from './types';
import { MAX_AGE, MIN_YEAR, localCalendarYear } from './types';

function parseYear(
  raw: string,
  emptyMessage: string
): { value: number | null; error?: string } {
  const t = raw.trim();
  if (t === '') return { value: null, error: emptyMessage };
  if (!/^-?\d+$/.test(t)) {
    return { value: null, error: 'Please enter a valid calendar year.' };
  }
  const n = Number(t);
  if (!Number.isSafeInteger(n)) {
    return { value: null, error: 'Please enter a valid calendar year.' };
  }
  if (n < MIN_YEAR) {
    return { value: null, error: 'Please enter a valid calendar year.' };
  }
  if (n > 9999) {
    return { value: null, error: 'Please enter a valid calendar year.' };
  }
  return { value: n };
}

function parseAge(
  raw: string
): { value: number | null; error?: string } {
  const t = raw.trim();
  if (t === '') {
    return { value: null, error: 'Please enter a valid current age.' };
  }
  if (!/^\d+$/.test(t)) {
    return { value: null, error: 'Please enter a valid current age.' };
  }
  const n = Number(t);
  if (!Number.isSafeInteger(n) || n < 0) {
    return { value: null, error: 'Please enter a valid current age.' };
  }
  if (n > MAX_AGE) {
    return {
      value: null,
      error: `Please enter an age of ${MAX_AGE} or less.`,
    };
  }
  return { value: n };
}

export function evaluateKoreanAge(input: KoreanAgeInput): {
  errors: KoreanAgeFieldErrors;
  result: KoreanAgeResult | null;
} {
  const errors: KoreanAgeFieldErrors = {};
  const todayYear = localCalendarYear();

  const cy = parseYear(input.currentYear, 'Please enter a valid calendar year.');
  if (cy.error) errors.currentYear = cy.error;
  else if (cy.value != null && cy.value > todayYear + 1) {
    // Allow a modest edit window; reject wildly future "current" years.
    errors.currentYear = 'Please enter a valid calendar year.';
  }

  if (input.method === 'birth-year') {
    const by = parseYear(
      input.birthYear,
      'Please enter your year of birth.'
    );
    if (by.error) errors.birthYear = by.error;
    else if (
      by.value != null &&
      cy.value != null &&
      by.value > cy.value
    ) {
      errors.birthYear = 'Birth year cannot be in the future.';
    }

    if (errors.currentYear || errors.birthYear || cy.value == null || by.value == null) {
      return { errors, result: null };
    }

    const koreanAge = calculateKoreanAgeFromBirthYear(cy.value, by.value);
    if (!Number.isFinite(koreanAge) || koreanAge < 1) {
      errors.form = 'Unable to calculate a valid traditional Korean age.';
      return { errors, result: null };
    }

    return {
      errors,
      result: buildResult({
        method: 'birth-year',
        currentYear: cy.value,
        birthYear: by.value,
        currentAge: null,
        koreanAge,
      }),
    };
  }

  const age = parseAge(input.currentAge);
  if (age.error) errors.currentAge = age.error;

  if (errors.currentYear || errors.currentAge || cy.value == null || age.value == null) {
    return { errors, result: null };
  }

  const koreanAge = calculateKoreanAgeFromCurrentAge(age.value);
  if (!Number.isFinite(koreanAge) || koreanAge < 1) {
    errors.form = 'Unable to calculate a valid traditional Korean age.';
    return { errors, result: null };
  }

  return {
    errors,
    result: buildResult({
      method: 'current-age',
      currentYear: cy.value,
      birthYear: null,
      currentAge: age.value,
      koreanAge,
    }),
  };
}
