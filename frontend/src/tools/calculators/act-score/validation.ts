import { buildActScoreResult } from './calculation';
import { SECTION_MAX } from './conversion-tables';
import type {
  ActScoreFieldErrors,
  ActScoreInput,
  ActScoreResult,
} from './types';

function parseRaw(raw: string, max: number): number | null {
  const t = raw.trim();
  if (!t) return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isInteger(n) || n < 0 || n > max) return null;
  return n;
}

export function validateActScoreInput(
  input: ActScoreInput,
): ActScoreFieldErrors {
  const errors: ActScoreFieldErrors = {};

  const e = parseRaw(input.englishRaw, SECTION_MAX.english);
  if (input.englishRaw.trim() && e == null) {
    errors.englishRaw = `Enter an integer 0–${SECTION_MAX.english}.`;
  }
  const m = parseRaw(input.mathRaw, SECTION_MAX.math);
  if (input.mathRaw.trim() && m == null) {
    errors.mathRaw = `Enter an integer 0–${SECTION_MAX.math}.`;
  }
  const r = parseRaw(input.readingRaw, SECTION_MAX.reading);
  if (input.readingRaw.trim() && r == null) {
    errors.readingRaw = `Enter an integer 0–${SECTION_MAX.reading}.`;
  }
  const s = parseRaw(input.scienceRaw, SECTION_MAX.science);
  if (input.scienceRaw.trim() && s == null) {
    errors.scienceRaw = `Enter an integer 0–${SECTION_MAX.science}.`;
  }

  return errors;
}

export function evaluateActScore(input: ActScoreInput): {
  errors: ActScoreFieldErrors;
  result: ActScoreResult | null;
  incomplete: boolean;
} {
  const errors = validateActScoreInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  const e = parseRaw(input.englishRaw, SECTION_MAX.english);
  const m = parseRaw(input.mathRaw, SECTION_MAX.math);
  const r = parseRaw(input.readingRaw, SECTION_MAX.reading);
  const s = parseRaw(input.scienceRaw, SECTION_MAX.science);

  if (e == null || m == null || r == null || s == null) {
    return { errors: {}, result: null, incomplete: true };
  }

  const result = buildActScoreResult({
    englishRaw: e,
    mathRaw: m,
    readingRaw: r,
    scienceRaw: s,
  });

  if (!result) {
    return {
      errors: { form: 'Unable to convert one or more raw scores.' },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function applyActScoreEdit(
  prev: ActScoreInput,
  patch: Partial<ActScoreInput>,
): ActScoreInput {
  return { ...prev, ...patch };
}
