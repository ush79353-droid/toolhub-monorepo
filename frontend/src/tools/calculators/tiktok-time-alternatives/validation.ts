import { calculateTikTokTimeAlternatives } from './calculation';
import {
  ACTIVITY_OPTIONS,
  DIFFICULTY_OPTIONS,
  type TikTokFieldErrors,
  type TikTokTimeInput,
  type TikTokTimeResult,
} from './types';

function parseNonNeg(
  raw: string,
  field: string,
  errors: TikTokFieldErrors,
  opts?: { allowZero?: boolean; required?: boolean }
): number | null {
  const t = raw.trim();
  if (!t) {
    if (opts?.required === false) return null;
    errors[field] = 'Enter a number.';
    return null;
  }
  if (!/^-?\d+(\.\d+)?$/.test(t)) {
    errors[field] = 'Enter a valid number.';
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[field] = 'Enter a valid number.';
    return null;
  }
  if (n < 0) {
    errors[field] = 'Cannot be negative.';
    return null;
  }
  if (!opts?.allowZero && n === 0) {
    errors[field] = 'Must be greater than zero.';
    return null;
  }
  return n;
}

export function evaluateTikTokTimeAlternatives(
  input: TikTokTimeInput
): { errors: TikTokFieldErrors; result: TikTokTimeResult | null } {
  const errors: TikTokFieldErrors = {};

  const sessions = parseNonNeg(input.sessions, 'sessions', errors, {
    allowZero: true,
  });
  const sessionDuration = parseNonNeg(
    input.sessionDuration,
    'sessionDuration',
    errors,
    { allowZero: true }
  );
  const weight = parseNonNeg(input.weight, 'weight', errors);
  const averageVideoMinutes = parseNonNeg(
    input.averageVideoMinutes,
    'averageVideoMinutes',
    errors
  );
  const averagePodcastMinutes = parseNonNeg(
    input.averagePodcastMinutes,
    'averagePodcastMinutes',
    errors
  );
  const readingPagesPerHour = parseNonNeg(
    input.readingPagesPerHour,
    'readingPagesPerHour',
    errors
  );

  if (sessions != null && !Number.isInteger(sessions)) {
    errors.sessions = 'Sessions must be a whole number.';
  }

  if (!DIFFICULTY_OPTIONS.some((d) => d.value === input.difficulty)) {
    errors.difficulty = 'Invalid difficulty.';
  }
  if (!ACTIVITY_OPTIONS.some((a) => a.value === input.activity)) {
    errors.activity = 'Invalid activity.';
  }
  if (!input.language.trim()) {
    errors.language = 'Select or enter a language.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (
    sessions == null ||
    sessionDuration == null ||
    weight == null ||
    averageVideoMinutes == null ||
    averagePodcastMinutes == null ||
    readingPagesPerHour == null
  ) {
    return { errors, result: null };
  }

  try {
    const result = calculateTikTokTimeAlternatives({
      sessions,
      frequency: input.frequency,
      sessionDuration,
      durationUnit: input.durationUnit,
      language: input.language.trim(),
      difficulty: input.difficulty,
      activity: input.activity,
      weight,
      weightUnit: input.weightUnit,
      averageVideoMinutes,
      averagePodcastMinutes,
      readingPagesPerHour,
    });
    return { errors, result };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
}
