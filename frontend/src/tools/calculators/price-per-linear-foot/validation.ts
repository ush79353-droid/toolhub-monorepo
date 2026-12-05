import { isSupportedCurrency } from '@/tools/shared/currency';
import {
  buildPricePerLinearFootResult,
  calculateOption,
} from './calculation';
import type {
  LengthUnit,
  MaterialOptionFields,
  MaterialOptionResult,
  PricePerLinearFootFieldErrors,
  PricePerLinearFootInput,
  PricePerLinearFootResult,
} from './types';

const MAX_LENGTH = 1e12;
const MAX_COST = 1e15;

const UNITS = new Set<LengthUnit>(['ft', 'in', 'yd', 'm', 'cm', 'mm']);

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

function isLengthUnit(u: string): u is LengthUnit {
  return UNITS.has(u as LengthUnit);
}

function optionIsBlank(opt: MaterialOptionFields): boolean {
  return opt.length.trim() === '' && opt.cost.trim() === '';
}

function validateOption(
  opt: MaterialOptionFields,
  prefix: 'optionA' | 'optionB',
  errors: PricePerLinearFootFieldErrors
): MaterialOptionResult | null {
  if (!isLengthUnit(opt.lengthUnit)) {
    errors.form = 'Please select a valid length unit.';
    return null;
  }
  if (!isSupportedCurrency(opt.currency)) {
    errors.form = 'Unsupported currency.';
    return null;
  }

  const labelPrefix = prefix === 'optionA' ? 'Option A' : 'Option B';
  const length = parsePositive(opt.length, `${labelPrefix} material length`);
  if (!length.ok) {
    errors[`${prefix}.length`] = length.message;
  } else if (length.value > MAX_LENGTH) {
    errors[`${prefix}.length`] = 'Material length is unrealistically large.';
  }

  const cost = parsePositive(opt.cost, `${labelPrefix} total cost`, true);
  if (!cost.ok) {
    errors[`${prefix}.cost`] = cost.message;
  } else if (cost.value > MAX_COST) {
    errors[`${prefix}.cost`] = 'Total cost is unrealistically large.';
  }

  if (
    errors[`${prefix}.length`] ||
    errors[`${prefix}.cost`] ||
    !length.ok ||
    !cost.ok
  ) {
    return null;
  }

  return calculateOption(
    length.value,
    opt.lengthUnit,
    cost.value,
    opt.currency
  );
}

export function evaluatePricePerLinearFoot(
  input: PricePerLinearFootInput
): {
  errors: PricePerLinearFootFieldErrors;
  optionA: MaterialOptionResult | null;
  optionB: MaterialOptionResult | null;
  result: PricePerLinearFootResult | null;
} {
  const errors: PricePerLinearFootFieldErrors = {};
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

  const built = buildPricePerLinearFootResult(optionA, optionB);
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
