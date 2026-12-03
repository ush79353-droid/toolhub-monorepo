import { chineseNewYearHasOccurred, parseIsoDate } from './calendars';
import {
  buildChineseBirthDateResult,
  buildChineseCurrentAgeResult,
  buildHijriBirthDateResult,
} from './calculation';
import type {
  LunarAgeFieldErrors,
  LunarAgeInput,
  LunarAgeResult,
} from './types';
import {
  MAX_AGE,
  MAX_SUPPORTED_YEAR,
  MIN_SUPPORTED_YEAR,
  localTodayIso,
} from './types';

function parseAge(
  raw: string
): { value: number | null; error?: string } {
  const t = raw.trim();
  if (t === '') {
    return { value: null, error: 'Please enter your current age.' };
  }
  if (!/^\d+$/.test(t)) {
    return { value: null, error: 'Please enter a valid whole-number age.' };
  }
  const n = Number(t);
  if (!Number.isSafeInteger(n) || n < 0) {
    return { value: null, error: 'Please enter a valid whole-number age.' };
  }
  if (n > MAX_AGE) {
    return {
      value: null,
      error: `Please enter an age of ${MAX_AGE} or less.`,
    };
  }
  return { value: n };
}

function validateDateField(
  raw: string,
  emptyMessage: string,
  opts: { allowFuture: boolean; todayIso: string }
): { value: string | null; error?: string } {
  const t = raw.trim();
  if (t === '') return { value: null, error: emptyMessage };
  const d = parseIsoDate(t);
  if (!d) {
    return { value: null, error: 'Please enter a valid date.' };
  }
  const y = d.getFullYear();
  if (y < MIN_SUPPORTED_YEAR || y > MAX_SUPPORTED_YEAR) {
    return {
      value: null,
      error: `This date is outside the supported calendar range (${MIN_SUPPORTED_YEAR}–${MAX_SUPPORTED_YEAR}).`,
    };
  }
  if (!opts.allowFuture && t > opts.todayIso) {
    return { value: null, error: 'Birth date cannot be in the future.' };
  }
  return { value: t };
}

export function evaluateLunarAge(
  input: LunarAgeInput,
  todayIso: string = localTodayIso()
): {
  errors: LunarAgeFieldErrors;
  result: LunarAgeResult | null;
} {
  const errors: LunarAgeFieldErrors = {};

  try {
    if (input.calendarType === 'chinese') {
      if (input.chineseMode === 'current-age') {
        const age = parseAge(input.currentAge);
        if (age.error) errors.currentAge = age.error;
        if (age.value == null) return { errors, result: null };
        return {
          errors,
          result: buildChineseCurrentAgeResult(
            age.value,
            input.chineseNewYearOccurred
          ),
        };
      }

      const birth = validateDateField(
        input.birthDate,
        'Please enter your date of birth.',
        { allowFuture: false, todayIso }
      );
      if (birth.error) errors.birthDate = birth.error;
      const current = validateDateField(
        input.currentDate || todayIso,
        'Please enter a valid current date.',
        { allowFuture: true, todayIso: '9999-12-31' }
      );
      if (current.error) errors.currentDate = current.error;
      if (!birth.value || !current.value) return { errors, result: null };
      if (birth.value > current.value) {
        errors.birthDate = 'Birth date cannot be after the current date.';
        return { errors, result: null };
      }
      return {
        errors,
        result: buildChineseBirthDateResult(birth.value, current.value),
      };
    }

    // Hijri — birth date only (no Chinese New Year checkbox)
    const birth = validateDateField(
      input.birthDate,
      'Please enter your date of birth.',
      { allowFuture: false, todayIso }
    );
    if (birth.error) errors.birthDate = birth.error;
    const current = validateDateField(
      input.currentDate || todayIso,
      'Please enter a valid current date.',
      { allowFuture: true, todayIso: '9999-12-31' }
    );
    if (current.error) errors.currentDate = current.error;
    if (!birth.value || !current.value) return { errors, result: null };
    if (birth.value > current.value) {
      errors.birthDate = 'Birth date cannot be after the current date.';
      return { errors, result: null };
    }
    return {
      errors,
      result: buildHijriBirthDateResult(birth.value, current.value),
    };
  } catch {
    errors.form =
      'Unable to convert that date with the selected calendar. Try another date in range.';
    return { errors, result: null };
  }
}

export function defaultCnyOccurred(todayIso: string = localTodayIso()): boolean {
  const d = parseIsoDate(todayIso);
  if (!d) return true;
  try {
    return chineseNewYearHasOccurred(d);
  } catch {
    return true;
  }
}
