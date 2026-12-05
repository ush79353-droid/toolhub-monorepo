import { generateNanoResult, isValidDate } from './calculation';
import type { NanoFieldErrors, NanoInput, NanoResult } from './types';

const MAX_GOAL = 50_000_000;

function parseIntField(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n) || !Number.isInteger(n)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value: n, blank: false, invalid: false };
}

function parsePositiveNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return { value: null, blank: false, invalid: true };
  return { value: n, blank: false, invalid: false };
}

export function evaluateNano(input: NanoInput): {
  errors: NanoFieldErrors;
  result: NanoResult | null;
} {
  const errors: NanoFieldErrors = {};

  const goal = parseIntField(input.goal);
  if (goal.blank || goal.invalid || goal.value == null) {
    errors.goal = 'Please enter a writing goal.';
  } else if (!(goal.value > 0)) {
    errors.goal = 'Goal must be greater than zero.';
  } else if (goal.value > MAX_GOAL) {
    errors.goal = 'Goal is too large.';
  }

  if (!isValidDate(input.startDate.trim())) {
    errors.startDate = 'Please enter a valid start date.';
  }
  if (!isValidDate(input.endDate.trim())) {
    errors.endDate = 'Please enter a valid end date.';
  }
  if (!isValidDate(input.todayDate.trim())) {
    errors.todayDate = 'Please enter a valid tracking date.';
  }

  if (
    !errors.startDate &&
    !errors.endDate &&
    input.startDate.trim() > input.endDate.trim()
  ) {
    errors.endDate = 'End date must be on or after the start date.';
  }

  const current = parseIntField(
    input.currentWords.trim() === '' ? '0' : input.currentWords
  );
  if (current.invalid || current.value == null) {
    errors.currentWords = 'Please enter a valid word count.';
  } else if (current.value < 0) {
    errors.currentWords = 'Word count cannot be negative.';
  } else if (current.value > MAX_GOAL * 2) {
    errors.currentWords = 'Word count is too large.';
  }

  const wpm = parsePositiveNumber(input.wordsPerMinute);
  if (wpm.blank || wpm.invalid || wpm.value == null) {
    errors.wordsPerMinute = 'Please enter words per minute.';
  } else if (!(wpm.value > 0)) {
    errors.wordsPerMinute = 'Words per minute must be greater than zero.';
  } else if (wpm.value > 10_000) {
    errors.wordsPerMinute = 'Words per minute is too large.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: generateNanoResult({
        goal: goal.value!,
        startDate: input.startDate.trim(),
        endDate: input.endDate.trim(),
        todayDate: input.todayDate.trim(),
        currentWords: current.value!,
        wordsPerMinute: wpm.value!,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate writing progress.' },
      result: null,
    };
  }
}
