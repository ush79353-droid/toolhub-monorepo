import { isSupportedCurrency } from '@/tools/shared/currency';
import {
  buildCostPerMileResult,
  calculateOption,
} from './calculation';
import type {
  CostOptionFields,
  CostOptionResult,
  CostPerMileFieldErrors,
  CostPerMileInput,
  CostPerMileResult,
  DistanceUnit,
} from './types';

const MAX_DISTANCE = 1e9;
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

function isDistanceUnit(u: string): u is DistanceUnit {
  return u === 'mi' || u === 'km';
}

function optionIsBlank(opt: CostOptionFields): boolean {
  return opt.distance.trim() === '' && opt.cost.trim() === '';
}

function validateOption(
  opt: CostOptionFields,
  prefix: 'optionA' | 'optionB',
  errors: CostPerMileFieldErrors
): CostOptionResult | null {
  if (!isDistanceUnit(opt.distanceUnit)) {
    errors.form = 'Invalid distance unit.';
    return null;
  }
  if (!isSupportedCurrency(opt.currency)) {
    errors.form = 'Unsupported currency.';
    return null;
  }

  const labelPrefix = prefix === 'optionA' ? 'Option A' : 'Option B';
  const dist = parsePositive(opt.distance, `${labelPrefix} distance`);
  if (!dist.ok) {
    errors[`${prefix}.distance`] = dist.message;
  } else if (dist.value > MAX_DISTANCE) {
    errors[`${prefix}.distance`] = 'Distance is unrealistically large.';
  }

  const cost = parsePositive(opt.cost, `${labelPrefix} cost`, true);
  if (!cost.ok) {
    errors[`${prefix}.cost`] = cost.message;
  } else if (cost.value > MAX_COST) {
    errors[`${prefix}.cost`] = 'Cost is unrealistically large.';
  }

  if (
    errors[`${prefix}.distance`] ||
    errors[`${prefix}.cost`] ||
    !dist.ok ||
    !cost.ok
  ) {
    return null;
  }

  return calculateOption(dist.value, opt.distanceUnit, cost.value, opt.currency);
}

export function evaluateCostPerMile(input: CostPerMileInput): {
  errors: CostPerMileFieldErrors;
  optionA: CostOptionResult | null;
  optionB: CostOptionResult | null;
  result: CostPerMileResult | null;
} {
  const errors: CostPerMileFieldErrors = {};
  const aBlank = optionIsBlank(input.optionA);
  const bBlank = optionIsBlank(input.optionB);

  if (aBlank && bBlank) {
    return { errors: {}, optionA: null, optionB: null, result: null };
  }

  const optionA = aBlank
    ? null
    : validateOption(input.optionA, 'optionA', errors);
  const optionB = bBlank
    ? null
    : validateOption(input.optionB, 'optionB', errors);

  if (!optionA || !optionB) {
    return { errors, optionA, optionB, result: null };
  }

  const built = buildCostPerMileResult(optionA, optionB);
  if ('error' in built) {
    return {
      errors: { ...errors, form: built.error },
      optionA,
      optionB,
      result: null,
    };
  }
  return { errors, optionA, optionB, result: built };
}
