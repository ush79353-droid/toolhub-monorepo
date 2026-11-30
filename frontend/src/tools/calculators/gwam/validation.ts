/**
 * GWAM Calculator — validation (pure).
 */

import { computeGwam, fromMinutes, toMinutes } from './calculation';
import type {
  GwamFieldErrors,
  GwamInput,
  GwamResult,
  TimeUnit,
} from './types';

function trim(s: string): string {
  return s.trim();
}

function parseIntStrict(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^-?\d+$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function parsePositiveNumber(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function convertTimeUnitValue(
  valueRaw: string,
  from: TimeUnit,
  to: TimeUnit
): string {
  const n = parsePositiveNumber(valueRaw);
  if (n === null || n < 0) return valueRaw;
  const minutes = toMinutes(n, from);
  const converted = fromMinutes(minutes, to);
  if (!Number.isFinite(converted)) return valueRaw;
  // Prefer clean integers when very close.
  if (Math.abs(converted - Math.round(converted)) < 1e-9) {
    return String(Math.round(converted));
  }
  const rounded = Math.round(converted * 1e6) / 1e6;
  return String(rounded);
}

export function validateGwamInputs(input: GwamInput): {
  ok: boolean;
  errors: GwamFieldErrors;
} {
  const errors: GwamFieldErrors = {};

  let wordsForErrors = 0;

  if (input.wordMode === 'actual') {
    if (trim(input.totalWords) === '') {
      errors.totalWords = 'Total words typed is required.';
    } else {
      const w = parseIntStrict(input.totalWords);
      if (w === null || w < 0 || !Number.isSafeInteger(w)) {
        errors.totalWords =
          'Total words must be a nonnegative whole number (no decimals).';
      } else {
        wordsForErrors = w;
      }
    }
  } else {
    if (trim(input.totalCharacters) === '') {
      errors.totalCharacters = 'Characters typed is required.';
    } else {
      const c = parseIntStrict(input.totalCharacters);
      if (c === null || c < 0 || !Number.isSafeInteger(c)) {
        errors.totalCharacters =
          'Characters must be a nonnegative whole number.';
      } else {
        wordsForErrors = c / 5;
      }
    }
  }

  if (trim(input.timeValue) === '') {
    errors.timeValue = 'Typing time is required.';
  } else {
    const t = parsePositiveNumber(input.timeValue);
    if (t === null || t <= 0) {
      errors.timeValue = 'Typing time must be greater than zero.';
    }
  }

  if (input.showAccuracy) {
    if (trim(input.errors) === '') {
      errors.errors = 'Enter uncorrected word errors (use 0 if none).';
    } else {
      const e = parseIntStrict(input.errors);
      if (e === null || e < 0) {
        errors.errors = 'Errors must be a nonnegative whole number.';
      } else if (
        !errors.totalWords &&
        !errors.totalCharacters &&
        e > wordsForErrors
      ) {
        errors.errors =
          'Uncorrected word errors cannot exceed words used in the calculation.';
      }
    }
  }

  if (input.showTarget) {
    const t = parsePositiveNumber(input.targetGwam);
    if (t === null || t <= 0) {
      errors.targetGwam = 'Target GWAM must be greater than zero.';
    }
  }

  if (input.showEstimator) {
    const w = parseIntStrict(input.estimateWords);
    if (w === null || w < 0) {
      errors.estimateWords =
        'Estimate word count must be a nonnegative whole number.';
    }
    const g = parsePositiveNumber(input.estimateGwam);
    if (g === null || g <= 0) {
      errors.estimateGwam = 'Estimate GWAM must be greater than zero.';
    }
  }

  if (input.showCompare) {
    for (const [raw, field, label] of [
      [input.sessionAWords, 'sessionAWords', 'Session A words'],
      [input.sessionBWords, 'sessionBWords', 'Session B words'],
    ] as const) {
      const w = parseIntStrict(raw);
      if (w === null || w < 0) {
        errors[field] = `${label} must be a nonnegative whole number.`;
      }
    }
    for (const [raw, field, label] of [
      [input.sessionATime, 'sessionATime', 'Session A time'],
      [input.sessionBTime, 'sessionBTime', 'Session B time'],
    ] as const) {
      const t = parsePositiveNumber(raw);
      if (t === null || t <= 0) {
        errors[field] = `${label} must be greater than zero.`;
      }
    }
    for (const [raw, field] of [
      [input.sessionAErrors, 'sessionAErrors'],
      [input.sessionBErrors, 'sessionBErrors'],
    ] as const) {
      const e = parseIntStrict(raw);
      if (e === null || e < 0) {
        errors[field] = 'Session errors must be a nonnegative whole number.';
      }
    }
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateGwam(input: GwamInput): {
  errors: GwamFieldErrors;
  result: GwamResult | null;
} {
  const { ok, errors } = validateGwamInputs(input);
  if (!ok) return { errors, result: null };

  const totalWords =
    input.wordMode === 'actual' ? parseIntStrict(input.totalWords) : null;
  const totalCharacters =
    input.wordMode === 'standard5'
      ? parseIntStrict(input.totalCharacters)
      : null;

  const timeValue = parsePositiveNumber(input.timeValue)!;
  const errorsCount = input.showAccuracy
    ? parseIntStrict(input.errors)!
    : 0;

  const result = computeGwam({
    wordMode: input.wordMode,
    totalWords,
    totalCharacters,
    timeValue,
    timeUnit: input.timeUnit,
    showAccuracy: input.showAccuracy,
    errors: errorsCount,
    targetGwam: input.showTarget
      ? parsePositiveNumber(input.targetGwam)
      : null,
    estimateWords: input.showEstimator
      ? parseIntStrict(input.estimateWords)
      : null,
    estimateGwam: input.showEstimator
      ? parsePositiveNumber(input.estimateGwam)
      : null,
    compare: input.showCompare
      ? {
          aWords: parseIntStrict(input.sessionAWords)!,
          aTime: parsePositiveNumber(input.sessionATime)!,
          aUnit: input.sessionAUnit,
          aErrors: parseIntStrict(input.sessionAErrors)!,
          bWords: parseIntStrict(input.sessionBWords)!,
          bTime: parsePositiveNumber(input.sessionBTime)!,
          bUnit: input.sessionBUnit,
          bErrors: parseIntStrict(input.sessionBErrors)!,
        }
      : null,
    progress: input.showProgress ? input.progressSessions : null,
  });

  return { errors: {}, result };
}
