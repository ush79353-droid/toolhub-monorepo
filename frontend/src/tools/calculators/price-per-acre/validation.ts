import { isSupportedCurrency } from '@/tools/shared/currency';
import {
  buildPricePerAcreResult,
  calculateOption,
} from './calculation';
import type {
  LandAreaUnit,
  LandOptionFields,
  LandOptionResult,
  PricePerAcreFieldErrors,
  PricePerAcreInput,
  PricePerAcreResult,
} from './types';

const MAX_AREA = 1e12;
const MAX_COST = 1e15;

const UNITS = new Set<LandAreaUnit>([
  'acre',
  'sqft',
  'sqm',
  'hectare',
  'sqyd',
]);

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

function isLandAreaUnit(u: string): u is LandAreaUnit {
  return UNITS.has(u as LandAreaUnit);
}

function optionIsBlank(opt: LandOptionFields): boolean {
  return opt.area.trim() === '' && opt.cost.trim() === '';
}

function validateOption(
  opt: LandOptionFields,
  prefix: 'optionA' | 'optionB',
  errors: PricePerAcreFieldErrors
): LandOptionResult | null {
  if (!isLandAreaUnit(opt.areaUnit)) {
    errors.form = 'Please select a valid land-area unit.';
    return null;
  }
  if (!isSupportedCurrency(opt.currency)) {
    errors.form = 'Unsupported currency.';
    return null;
  }

  const labelPrefix = prefix === 'optionA' ? 'Option A' : 'Option B';
  const area = parsePositive(opt.area, `${labelPrefix} land area`);
  if (!area.ok) {
    errors[`${prefix}.area`] = area.message;
  } else if (area.value > MAX_AREA) {
    errors[`${prefix}.area`] = 'Land area is unrealistically large.';
  }

  const cost = parsePositive(opt.cost, `${labelPrefix} total cost`, true);
  if (!cost.ok) {
    errors[`${prefix}.cost`] = cost.message;
  } else if (cost.value > MAX_COST) {
    errors[`${prefix}.cost`] = 'Total cost is unrealistically large.';
  }

  if (
    errors[`${prefix}.area`] ||
    errors[`${prefix}.cost`] ||
    !area.ok ||
    !cost.ok
  ) {
    return null;
  }

  return calculateOption(area.value, opt.areaUnit, cost.value, opt.currency);
}

export function evaluatePricePerAcre(input: PricePerAcreInput): {
  errors: PricePerAcreFieldErrors;
  optionA: LandOptionResult | null;
  optionB: LandOptionResult | null;
  result: PricePerAcreResult | null;
} {
  const errors: PricePerAcreFieldErrors = {};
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

  const built = buildPricePerAcreResult(optionA, optionB);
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
