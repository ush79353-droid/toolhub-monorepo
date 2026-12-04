import { isSupportedCurrency } from '@/tools/shared/currency';
import { calculateCostPerDuration } from './calculation';
import type {
  CostPerMinuteFieldErrors,
  CostPerMinuteInput,
  CostPerMinuteResult,
  DurationUnit,
} from './types';

const MAX_DURATION = 1e12;
const MAX_COST = 1e15;

function parsePositive(
  raw: string,
  label: string,
  allowZero = false
): { ok: true; value: number } | { ok: false; message: string } {
  const trimmed = raw.trim().replace(/,/g, '');
  if (!trimmed) {
    return { ok: false, message: `Enter ${label}.` };
  }
  if (!/^-?\d+(\.\d+)?$/.test(trimmed)) {
    return { ok: false, message: `${label} must be a number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, message: `${label} must be a number.` };
  }
  if (allowZero ? value < 0 : value <= 0) {
    return {
      ok: false,
      message: allowZero
        ? `${label} cannot be negative.`
        : `${label} must be greater than zero.`,
    };
  }
  return { ok: true, value };
}

function isDurationUnit(u: string): u is DurationUnit {
  return u === 'sec' || u === 'min' || u === 'hr' || u === 'day';
}

export function evaluateCostPerMinute(input: CostPerMinuteInput): {
  errors: CostPerMinuteFieldErrors;
  result: CostPerMinuteResult | null;
} {
  const errors: CostPerMinuteFieldErrors = {};
  const blank =
    input.duration.trim() === '' && input.cost.trim() === '';

  if (blank) {
    return { errors: {}, result: null };
  }

  if (!isDurationUnit(input.durationUnit)) {
    return { errors: { form: 'Invalid duration unit.' }, result: null };
  }
  if (!isSupportedCurrency(input.currency)) {
    return { errors: { form: 'Unsupported currency.' }, result: null };
  }

  const duration = parsePositive(input.duration, 'duration');
  if (!duration.ok) {
    errors.duration = duration.message;
  } else if (duration.value > MAX_DURATION) {
    errors.duration = 'Duration is unrealistically large.';
  }

  const cost = parsePositive(input.cost, 'cost', true);
  if (!cost.ok) {
    errors.cost = cost.message;
  } else if (cost.value > MAX_COST) {
    errors.cost = 'Cost is unrealistically large.';
  }

  if (errors.duration || errors.cost || !duration.ok || !cost.ok) {
    return { errors, result: null };
  }

  const result = calculateCostPerDuration(
    duration.value,
    input.durationUnit,
    cost.value,
    input.currency
  );
  if (!result) {
    return {
      errors: { form: 'Unable to calculate cost per duration.' },
      result: null,
    };
  }
  return { errors, result };
}
