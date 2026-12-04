import { isSupportedCurrency } from '@/tools/shared/currency';
import {
  buildPricePerUnitResult,
  calculateOption,
  isUnitForKind,
} from './calculation';
import type {
  ProductOptionFields,
  ProductOptionResult,
  PricePerUnitFieldErrors,
  PricePerUnitInput,
  PricePerUnitResult,
} from './types';

const MAX_QTY = 1e15;
const MAX_COST = 1e15;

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

function optionIsBlank(opt: ProductOptionFields): boolean {
  return opt.quantity.trim() === '' && opt.cost.trim() === '';
}

function validateOption(
  opt: ProductOptionFields,
  prefix: 'optionA' | 'optionB',
  kind: PricePerUnitInput['kind'],
  errors: PricePerUnitFieldErrors
): ProductOptionResult | null {
  if (!isUnitForKind(opt.unit, kind)) {
    errors.form = 'Please select a valid measurement unit.';
    return null;
  }
  if (!isSupportedCurrency(opt.currency)) {
    errors.form = 'Please select a valid currency.';
    return null;
  }

  const labelPrefix = prefix === 'optionA' ? 'Option A' : 'Option B';
  const quantity = parsePositive(opt.quantity, `${labelPrefix} quantity`);
  if (!quantity.ok) {
    errors[`${prefix}.quantity`] = quantity.message;
  } else if (quantity.value > MAX_QTY) {
    errors[`${prefix}.quantity`] = 'Quantity is unrealistically large.';
  }

  const cost = parsePositive(opt.cost, `${labelPrefix} cost`, true);
  if (!cost.ok) {
    errors[`${prefix}.cost`] = cost.message;
  } else if (cost.value > MAX_COST) {
    errors[`${prefix}.cost`] = 'Cost is unrealistically large.';
  }

  if (
    errors[`${prefix}.quantity`] ||
    errors[`${prefix}.cost`] ||
    !quantity.ok ||
    !cost.ok
  ) {
    return null;
  }

  return calculateOption(
    quantity.value,
    opt.unit,
    cost.value,
    opt.currency,
    kind
  );
}

export function evaluatePricePerUnit(input: PricePerUnitInput): {
  errors: PricePerUnitFieldErrors;
  optionA: ProductOptionResult | null;
  optionB: ProductOptionResult | null;
  result: PricePerUnitResult | null;
} {
  const errors: PricePerUnitFieldErrors = {};
  const aBlank = optionIsBlank(input.optionA);
  const bBlank = optionIsBlank(input.optionB);

  if (aBlank && bBlank) {
    return { errors: {}, optionA: null, optionB: null, result: null };
  }

  const optionA = aBlank
    ? null
    : validateOption(input.optionA, 'optionA', input.kind, errors);
  const optionB = bBlank
    ? null
    : validateOption(input.optionB, 'optionB', input.kind, errors);

  if (!optionA || !optionB) {
    return { errors, optionA, optionB, result: null };
  }

  const built = buildPricePerUnitResult(optionA, optionB, input.kind);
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
