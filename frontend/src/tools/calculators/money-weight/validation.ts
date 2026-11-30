/**
 * Money Weight Calculator — validation + evaluate (pure).
 */

import { getDenomination } from './denominations';
import {
  attachCompare,
  computeFromAmount,
  computeFromDenominations,
  computeFromWeight,
  toGrams,
} from './calculation';
import type {
  MoneyWeightFieldErrors,
  MoneyWeightInput,
  MoneyWeightResult,
  QuantityMap,
  WeightUnit,
} from './types';
import { QUANTITY_BILL_IDS, QUANTITY_COIN_IDS } from './denominations';

function trim(s: string): string {
  return s.trim();
}

function parseNonNegInt(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^-?\d+$/.test(t)) return null;
  const n = Number(t);
  return Number.isSafeInteger(n) ? n : null;
}

function parseNonNegFloat(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/** Dollars string → integer cents (exact for ≤2 decimal places). */
export function parseDollarsToCents(raw: string): number | null {
  const t = trim(raw).replace(/,/g, '');
  if (t === '') return null;
  if (!/^-?\d+(\.\d{1,2})?$/.test(t)) return null;
  const neg = t.startsWith('-');
  const body = neg ? t.slice(1) : t;
  const [whole, frac = ''] = body.split('.');
  const cents =
    Number(whole) * 100 + Number((frac + '00').slice(0, 2).padEnd(2, '0'));
  if (!Number.isSafeInteger(cents)) return null;
  return neg ? -cents : cents;
}

export function validateMoneyWeightInputs(input: MoneyWeightInput): {
  ok: boolean;
  errors: MoneyWeightFieldErrors;
} {
  const errors: MoneyWeightFieldErrors = {};

  if (input.mode === 'fromDenominations') {
    for (const key of [...QUANTITY_COIN_IDS, ...QUANTITY_BILL_IDS]) {
      const q = parseNonNegInt(input.quantities[key]);
      if (q === null || q < 0) {
        errors[`qty-${key}`] = 'Quantity must be a nonnegative whole number.';
      }
    }
  }

  if (input.mode === 'fromAmount') {
    const cents = parseDollarsToCents(input.amountDollars);
    if (cents === null || cents < 0) {
      errors.amountDollars = 'Enter a valid nonnegative dollar amount.';
    }
    if (!getDenomination(input.amountDenomId)) {
      errors.amountDenomId = 'Select a valid denomination.';
    }
  }

  if (input.mode === 'fromWeight') {
    const w = parseNonNegFloat(input.weightValue);
    if (w === null || w < 0) {
      errors.weightValue = 'Weight must be a nonnegative number.';
    }
    if (!getDenomination(input.weightDenomId)) {
      errors.weightDenomId = 'Select a valid denomination.';
    }
  }

  if (input.showCompare) {
    const c = parseDollarsToCents(input.compareAmountDollars);
    if (c === null || c < 0) {
      errors.compareAmountDollars = 'Enter a valid compare amount.';
    }
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateMoneyWeight(input: MoneyWeightInput): {
  errors: MoneyWeightFieldErrors;
  result: MoneyWeightResult | null;
} {
  const { ok, errors } = validateMoneyWeightInputs(input);
  if (!ok) return { errors, result: null };

  let result: MoneyWeightResult;

  if (input.mode === 'fromDenominations') {
    const quantities = { ...input.quantities } as QuantityMap;
    result = computeFromDenominations(quantities, input.pennyType);
  } else if (input.mode === 'fromAmount') {
    const cents = parseDollarsToCents(input.amountDollars)!;
    result = computeFromAmount(cents, input.amountDenomId, input.amountFit);
  } else {
    const grams = toGrams(
      parseNonNegFloat(input.weightValue)!,
      input.weightUnit as WeightUnit
    );
    result = computeFromWeight(grams, input.weightDenomId);
  }

  if (input.showCompare) {
    const c = parseDollarsToCents(input.compareAmountDollars)!;
    result = attachCompare(result, c);
  }

  return { errors: {}, result };
}
