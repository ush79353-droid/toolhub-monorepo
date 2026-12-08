import { buildOscarMarathonResult } from './calculation';
import {
  type OscarMarathonFieldErrors,
  type OscarMarathonInput,
  type OscarMarathonResult,
} from './types';

function parsePositive(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

export function resolveBreakMinutes(input: OscarMarathonInput): number {
  if (!input.includeBreaks) return 0;
  if (input.breakPreset === 'custom') {
    return parsePositive(input.customBreakMinutes) ?? NaN;
  }
  if (input.breakPreset === '0') return 0;
  return Number(input.breakPreset);
}

export function resolveDailyWatchMinutes(input: OscarMarathonInput): number {
  if (input.dailyHoursPreset === 'custom') {
    const h = parsePositive(input.customDailyHours);
    return h == null ? NaN : h * 60;
  }
  return Number(input.dailyHoursPreset) * 60;
}

export function resolveMovieCountTarget(input: OscarMarathonInput): number {
  if (input.movieCountPreset === 'custom') {
    return parsePositive(input.customMovieCount) ?? NaN;
  }
  return Number(input.movieCountPreset);
}

export function validateOscarMarathonInput(
  input: OscarMarathonInput,
): OscarMarathonFieldErrors {
  const errors: OscarMarathonFieldErrors = {};
  if (input.selectedIds.length === 0) {
    errors.selection = 'Select at least one Oscar-winning film.';
  }
  if (input.movieCountPreset === 'custom') {
    const n = parsePositive(input.customMovieCount);
    if (n == null || n < 1 || n > 50 || !Number.isInteger(n)) {
      errors.customMovieCount = 'Enter a whole number of movies from 1–50.';
    }
  }
  if (input.includeBreaks && input.breakPreset === 'custom') {
    const b = parsePositive(input.customBreakMinutes);
    if (b == null || b > 180) {
      errors.customBreak = 'Enter break minutes from 0–180.';
    }
  }
  if (input.dailyHoursPreset === 'custom') {
    const h = parsePositive(input.customDailyHours);
    if (h == null || h <= 0 || h > 24) {
      errors.customDaily = 'Enter daily viewing hours from 0.5–24.';
    }
  }
  if (input.startDate.trim() && !/^\d{4}-\d{2}-\d{2}$/.test(input.startDate)) {
    errors.startDate = 'Use YYYY-MM-DD for the start date.';
  }
  return errors;
}

export function evaluateOscarMarathon(input: OscarMarathonInput): {
  errors: OscarMarathonFieldErrors;
  result: OscarMarathonResult | null;
} {
  const errors = validateOscarMarathonInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const breakMinutes = resolveBreakMinutes(input);
  const dailyWatchMinutes = resolveDailyWatchMinutes(input);
  if (!Number.isFinite(breakMinutes) || !Number.isFinite(dailyWatchMinutes)) {
    return {
      errors: { form: 'Check break and daily viewing values.' },
      result: null,
    };
  }

  const result = buildOscarMarathonResult({
    selectedIds: input.selectedIds,
    includeBreaks: input.includeBreaks,
    breakMinutes,
    mealBreaks: input.mealBreaks,
    dailyWatchMinutes,
    startDate: input.startDate,
    startTime: input.startTime || '18:00',
  });

  if (!result) {
    return {
      errors: { form: 'Unable to build a marathon plan from these inputs.' },
      result: null,
    };
  }

  return { errors: {}, result };
}
