/**
 * Unit Price — input validation (pure).
 */

import { isSupportedCurrency } from '@/tools/shared/currency';
import {
  calculateUnitPrice,
  parseProductOption,
  toBase,
} from './calculation';
import type {
  ProductOptionInput,
  UnitPriceFieldErrors,
  UnitPriceInput,
  UnitPriceResult,
} from './types';
import { compareTargets, unitsForKind } from './types';

function trim(s: string): string {
  return s.trim();
}

function parseNumber(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function unitAllowed(
  unit: string,
  kind: UnitPriceInput['kind']
): boolean {
  return unitsForKind(kind).some((u) => u.value === unit);
}

function validateProduct(
  opt: ProductOptionInput,
  prefix: 'optionA' | 'optionB',
  kind: UnitPriceInput['kind'],
  errors: UnitPriceFieldErrors
): void {
  if (!unitAllowed(opt.unit, kind)) {
    errors.form = 'These measurement types cannot be compared directly.';
  }
  if (trim(opt.quantity) === '') {
    errors[`${prefix}.quantity`] = 'Quantity is required.';
  } else {
    const q = parseNumber(opt.quantity);
    if (q === null) errors[`${prefix}.quantity`] = 'Quantity must be a number.';
    else if (q <= 0)
      errors[`${prefix}.quantity`] = 'Quantity must be greater than zero.';
  }
  if (trim(opt.price) === '') {
    errors[`${prefix}.price`] = 'Price is required.';
  } else {
    const p = parseNumber(opt.price);
    if (p === null) errors[`${prefix}.price`] = 'Price must be a number.';
    else if (p < 0) errors[`${prefix}.price`] = 'Price cannot be negative.';
  }
  if (trim(opt.packages) === '') {
    errors[`${prefix}.packages`] = 'Package count is required.';
  } else {
    const pk = parseNumber(opt.packages);
    if (pk === null || pk <= 0)
      errors[`${prefix}.packages`] = 'Package count must be greater than zero.';
  }
  if (opt.discountType === 'percent') {
    const d = parseNumber(opt.discountValue);
    if (d === null || d < 0 || d > 100) {
      errors[`${prefix}.discountValue`] =
        'Percent discount must be between 0 and 100.';
    }
  }
  if (opt.discountType === 'fixed' || opt.discountType === 'coupon') {
    const d = parseNumber(
      opt.discountType === 'coupon' ? opt.coupon : opt.discountValue
    );
    const price = parseNumber(opt.price);
    if (d === null || d < 0) {
      errors[`${prefix}.discountValue`] = 'Discount cannot be negative.';
    } else if (price !== null && d > price) {
      errors[`${prefix}.discountValue`] =
        'Discount cannot exceed the package price.';
    }
  }
  if (opt.discountType === 'bogo') {
    const buy = parseNumber(opt.bogoBuy);
    const get = parseNumber(opt.bogoGet);
    if (buy === null || buy < 1 || get === null || get < 0) {
      errors[`${prefix}.discountValue`] = 'Invalid Buy X Get Y values.';
    }
  }
  if (opt.taxMode !== 'none') {
    const t = parseNumber(opt.taxPercent);
    if (t === null || t < 0 || t > 100) {
      errors[`${prefix}.taxPercent`] = 'Tax percent must be 0–100.';
    }
  }
}

export function validateUnitPriceInputs(input: UnitPriceInput): {
  ok: boolean;
  errors: UnitPriceFieldErrors;
} {
  const errors: UnitPriceFieldErrors = {};

  if (!isSupportedCurrency(input.currency)) {
    errors.form = 'Unsupported currency.';
  }

  validateProduct(input.optionA, 'optionA', input.kind, errors);
  validateProduct(input.optionB, 'optionB', input.kind, errors);

  if (
    !unitAllowed(input.optionA.unit, input.kind) ||
    !unitAllowed(input.optionB.unit, input.kind)
  ) {
    errors.form = 'These measurement types cannot be compared directly.';
  }

  if (trim(input.desiredQty) !== '') {
    const d = parseNumber(input.desiredQty);
    if (d === null || d < 0) {
      errors.desiredQty = 'Desired quantity must be a non-negative number.';
    }
    if (!unitAllowed(input.desiredQtyUnit, input.kind)) {
      errors.desiredQty = 'Desired quantity unit is incompatible.';
    }
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateUnitPrice(input: UnitPriceInput): {
  errors: UnitPriceFieldErrors;
  result: UnitPriceResult | null;
} {
  const { ok, errors } = validateUnitPriceInputs(input);
  if (!ok) return { errors, result: null };

  const targets = compareTargets(input.kind);
  const targetId = targets.some((t) => t.id === input.compareTargetId)
    ? input.compareTargetId
    : targets[0].id;

  let desiredQtyBase: number | null = null;
  if (trim(input.desiredQty) !== '') {
    const q = Number(input.desiredQty);
    desiredQtyBase = toBase(q, input.desiredQtyUnit, input.kind);
  }

  const result = calculateUnitPrice({
    currency: input.currency,
    kind: input.kind,
    compareTargetId: targetId,
    desiredQtyBase,
    optionA: parseProductOption(input.optionA),
    optionB: parseProductOption(input.optionB),
  });

  if (
    !Number.isFinite(result.optionA.unitPriceBase) ||
    !Number.isFinite(result.optionB.unitPriceBase)
  ) {
    return {
      errors: { form: 'Could not compute a finite unit price.' },
      result: null,
    };
  }

  return { errors: {}, result };
}
