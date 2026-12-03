import {
  calculateStarWarsMarathon,
  toMinutes,
} from './calculation';
import { getContentById } from './catalog';
import type {
  StarWarsMarathonFieldErrors,
  StarWarsMarathonInput,
  StarWarsMarathonResult,
} from './types';

function parseNumber(
  raw: string,
  label: string,
  errors: StarWarsMarathonFieldErrors,
  key: keyof StarWarsMarathonFieldErrors,
  opts: { allowZero?: boolean; max?: number; required?: boolean } = {}
): number | null {
  const t = raw.trim();
  if (t === '') {
    if (opts.required === false) return opts.allowZero ? 0 : null;
    errors[key] = `Enter ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = `${label} must be a finite number.`;
    return null;
  }
  if (opts.allowZero ? n < 0 : n <= 0) {
    errors[key] = opts.allowZero
      ? `${label} cannot be negative.`
      : `${label} must be greater than zero.`;
    return null;
  }
  if (opts.max != null && n > opts.max) {
    errors[key] = `${label} is too large.`;
    return null;
  }
  return n;
}

export function evaluateStarWarsMarathon(input: StarWarsMarathonInput): {
  errors: StarWarsMarathonFieldErrors;
  result: StarWarsMarathonResult | null;
} {
  const errors: StarWarsMarathonFieldErrors = {};

  if (input.selectedIds.length === 0) {
    errors.selection = 'Select at least one movie or series.';
    return { errors, result: null };
  }

  const runtimes: Record<string, number> = {};
  for (const id of input.selectedIds) {
    const def = getContentById(id);
    const raw = input.runtimeOverrides[id] ?? '';
    const mins = Number(raw);
    if (!Number.isFinite(mins) || mins <= 0 || mins > 100_000) {
      errors.runtimes = `Runtime for each selected title must be a positive number of minutes (check ${def?.title ?? id}).`;
      return { errors, result: null };
    }
    runtimes[id] = mins;
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.startDate.trim())) {
    errors.startDate = 'Enter a valid start date (YYYY-MM-DD).';
    return { errors, result: null };
  }
  if (!/^\d{2}:\d{2}$/.test(input.startTime.trim())) {
    errors.startTime = 'Enter a valid start time (HH:MM).';
    return { errors, result: null };
  }

  let breakDuration = 0;
  let breakInterval = 90;
  if (input.breakPolicy !== 'none') {
    const bd = parseNumber(
      input.breakDuration,
      'break duration',
      errors,
      'breakDuration',
      { allowZero: true, max: 240, required: true }
    );
    if (bd == null) return { errors, result: null };
    breakDuration = bd;
  }
  if (input.breakPolicy === 'interval') {
    const bi = parseNumber(
      input.breakInterval,
      'break interval',
      errors,
      'breakInterval',
      { max: 24 * 60, required: true }
    );
    if (bi == null) return { errors, result: null };
    breakInterval = bi;
  }

  let sleepMinutes = 0;
  if (input.mode === 'continuous' && input.includeSleep) {
    const sm = parseNumber(
      input.sleepMinutes,
      'sleep minutes per night',
      errors,
      'sleepMinutes',
      { allowZero: true, max: 20 * 60, required: true }
    );
    if (sm == null) return { errors, result: null };
    sleepMinutes = sm;
  }

  let dailyWatchMinutes = 0;
  if (input.mode === 'daily') {
    const daily = parseNumber(
      input.dailyWatch,
      'daily watching time',
      errors,
      'dailyWatch',
      { max: 24 * 60, required: true }
    );
    if (daily == null) return { errors, result: null };
    dailyWatchMinutes = toMinutes(daily, input.dailyWatchUnit);
    if (!(dailyWatchMinutes > 0) || dailyWatchMinutes > 24 * 60) {
      errors.dailyWatch = 'Daily watching time must be between 0 and 24 hours.';
      return { errors, result: null };
    }
    if (!input.watchingWeekdays.some(Boolean)) {
      errors.form = 'Enable at least one weekday for daily watching.';
      return { errors, result: null };
    }
  } else {
    // Continuous still accepts optional daily field unused
    dailyWatchMinutes = 0;
  }

  const result = calculateStarWarsMarathon({
    selectedIds: input.selectedIds,
    viewingOrder: input.viewingOrder,
    customOrder: input.customOrder,
    runtimes,
    mode: input.mode,
    dailyWatchMinutes,
    startDate: input.startDate.trim(),
    startTime: input.startTime.trim(),
    weekdays: input.watchingWeekdays,
    breakPolicy: input.breakPolicy,
    breakDuration,
    breakInterval,
    includeSleep: input.includeSleep,
    sleepMinutes,
    keepTitlesIntact: input.keepTitlesIntact,
    completedIds: input.completedIds.filter((id) =>
      input.selectedIds.includes(id)
    ),
  });

  return { errors, result };
}
