import {
  calculateTaktTime,
  convertTimeToSeconds,
} from './calculation';
import type {
  TaktFieldErrors,
  TaktTimeInput,
  TaktTimeResult,
} from './types';

function parsePos(
  raw: string,
  label: string,
  errors: TaktFieldErrors,
  key: keyof TaktFieldErrors,
  opts?: { allowZero?: boolean; max?: number }
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    errors[key] = `Enter ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = `${label} must be a number.`;
    return null;
  }
  if (opts?.allowZero ? n < 0 : n <= 0) {
    errors[key] = opts?.allowZero
      ? `${label} cannot be negative.`
      : `${label} must be greater than zero.`;
    return null;
  }
  if (opts?.max != null && n > opts.max) {
    errors[key] = `${label} must be ≤ ${opts.max}.`;
    return null;
  }
  return n;
}

export function evaluateTaktTime(input: TaktTimeInput): {
  errors: TaktFieldErrors;
  result: TaktTimeResult | null;
} {
  const errors: TaktFieldErrors = {};

  if (input.mode === 'weekly') {
    const dailyHours = parsePos(
      input.dailyHours,
      'daily production hours',
      errors,
      'dailyHours',
      { max: 24 }
    );
    const breakHours = parsePos(
      input.breakHours,
      'break / non-production hours',
      errors,
      'breakHours',
      { allowZero: true, max: 24 }
    );
    const workingDays = parsePos(
      input.workingDays,
      'working days per week',
      errors,
      'workingDays',
      { max: 7 }
    );
    const weeklyDemand = parsePos(
      input.weeklyDemand,
      'weekly consumer demand',
      errors,
      'weeklyDemand',
      { max: 1e12 }
    );

    if (
      dailyHours != null &&
      breakHours != null &&
      dailyHours <= breakHours
    ) {
      errors.breakHours =
        'Break hours must be less than daily production hours.';
    }

    if (
      dailyHours == null ||
      breakHours == null ||
      workingDays == null ||
      weeklyDemand == null ||
      Object.keys(errors).length > 0
    ) {
      return { errors, result: null };
    }

    return {
      errors,
      result: calculateTaktTime({
        mode: 'weekly',
        availableSeconds: 0,
        demand: weeklyDemand,
        demandUnit: input.demandUnit,
        dailyHours,
        breakHours,
        workingDays,
      }),
    };
  }

  const availableTime = parsePos(
    input.availableTime,
    'available production time',
    errors,
    'availableTime',
    { max: 1e9 }
  );
  const demand = parsePos(
    input.demand,
    'consumer demand',
    errors,
    'demand',
    { max: 1e12 }
  );

  let batchSize: number | undefined;
  if (input.mode === 'batch') {
    const b = parsePos(input.batchSize, 'batch size', errors, 'batchSize', {
      max: 1e12,
    });
    if (b != null) batchSize = b;
  }

  if (
    availableTime == null ||
    demand == null ||
    (input.mode === 'batch' && batchSize == null) ||
    Object.keys(errors).length > 0
  ) {
    return { errors, result: null };
  }

  return {
    errors,
    result: calculateTaktTime({
      mode: input.mode,
      availableSeconds: convertTimeToSeconds(availableTime, input.timeUnit),
      demand,
      demandUnit: input.demandUnit,
      batchSize,
    }),
  };
}
