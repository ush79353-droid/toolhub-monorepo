import { isSupportedCurrency } from '@/tools/shared/currency';
import {
  buildPricePerPoundResult,
  calculateOption,
} from './calculation';
import type {
  ProductOptionFields,
  ProductOptionResult,
  PricePerPoundFieldErrors,
  PricePerPoundInput,
  PricePerPoundResult,
  WeightUnit,
} from './types';

const MAX_WEIGHT = 1e12;
const MAX_COST = 1e15;

const UNITS = new Set<WeightUnit>(['lb', 'oz', 'g', 'kg', 'mg']);

function parsePositive(
  raw: string,
  label: string,
  allowZero = false
): { ok: true; value: number } | { ok: false; message: string } {
  const trimmed = raw.trim().replace(/,/g, '');
  if (!trimmed) {
    return { ok: false, message: `Please enter a valid ${label}.` };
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

function isWeightUnit(u: string): u is WeightUnit {
  return UNITS.has(u as WeightUnit);
}

function optionIsBlank(opt: ProductOptionFields): boolean {
  return opt.weight.trim() === '' && opt.cost.trim() === '';
}

function validateOption(
  opt: ProductOptionFields,
  prefix: 'optionA' | 'optionB',
  errors: PricePerPoundFieldErrors
): ProductOptionResult | null {
  if (!isWeightUnit(opt.weightUnit)) {
    errors.form = 'Please select a valid weight unit.';
    return null;
  }
  if (!isSupportedCurrency(opt.currency)) {
    errors.form = 'Unsupported currency.';
    return null;
  }

  const labelPrefix = prefix === 'optionA' ? 'Option A' : 'Option B';
  const weight = parsePositive(opt.weight, `${labelPrefix} weight`);
  if (!weight.ok) {
    errors[`${prefix}.weight`] = weight.message;
  } else if (weight.value > MAX_WEIGHT) {
    errors[`${prefix}.weight`] = 'Weight is unrealistically large.';
  }

  const cost = parsePositive(opt.cost, `${labelPrefix} cost`, true);
  if (!cost.ok) {
    errors[`${prefix}.cost`] = cost.message;
  } else if (cost.value > MAX_COST) {
    errors[`${prefix}.cost`] = 'Cost is unrealistically large.';
  }

  if (
    errors[`${prefix}.weight`] ||
    errors[`${prefix}.cost`] ||
    !weight.ok ||
    !cost.ok
  ) {
    return null;
  }

  return calculateOption(
    weight.value,
    opt.weightUnit,
    cost.value,
    opt.currency
  );
}

export function evaluatePricePerPound(input: PricePerPoundInput): {
  errors: PricePerPoundFieldErrors;
  optionA: ProductOptionResult | null;
  optionB: ProductOptionResult | null;
  result: PricePerPoundResult | null;
} {
  const errors: PricePerPoundFieldErrors = {};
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

  const built = buildPricePerPoundResult(optionA, optionB);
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
