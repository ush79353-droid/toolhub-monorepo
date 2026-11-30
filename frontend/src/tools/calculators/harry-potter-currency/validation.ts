import {
  calculateFromDenomination,
  calculateFromParts,
} from './calculation';
import type {
  HarryPotterCurrencyFieldErrors,
  HarryPotterCurrencyInput,
  HarryPotterCurrencyResult,
} from './types';

const MAX_DIGITS = 36; // practical bigint display bound

function parseWholeCoin(
  raw: string,
  label: string,
  errors: HarryPotterCurrencyFieldErrors,
  key: keyof HarryPotterCurrencyFieldErrors,
  required: boolean
): bigint | null {
  const t = raw.trim();
  if (t === '') {
    if (required) {
      errors[key] = `Enter a nonnegative whole number of ${label}.`;
      return null;
    }
    return 0n;
  }
  if (!/^\d+$/.test(t)) {
    errors[key] = `Please enter a nonnegative whole number of ${label}.`;
    return null;
  }
  if (t.length > MAX_DIGITS) {
    errors[key] = `${label} value is too large.`;
    return null;
  }
  return BigInt(t);
}

export function evaluateHarryPotterCurrency(
  input: HarryPotterCurrencyInput
): {
  errors: HarryPotterCurrencyFieldErrors;
  result: HarryPotterCurrencyResult | null;
} {
  const errors: HarryPotterCurrencyFieldErrors = {};

  if (input.mode === 'mixed') {
    const g = parseWholeCoin(
      input.galleons,
      'Galleons',
      errors,
      'galleons',
      false
    );
    const s = parseWholeCoin(
      input.sickles,
      'Sickles',
      errors,
      'sickles',
      false
    );
    const k = parseWholeCoin(input.knuts, 'Knuts', errors, 'knuts', false);

    if (
      input.galleons.trim() === '' &&
      input.sickles.trim() === '' &&
      input.knuts.trim() === ''
    ) {
      return { errors, result: null };
    }

    if (g == null || s == null || k == null) {
      return { errors, result: null };
    }

    return { errors, result: calculateFromParts(g, s, k) };
  }

  const amount = parseWholeCoin(
    input.fromAmount,
    DENOM_LABEL(input.fromDenomination),
    errors,
    'fromAmount',
    true
  );
  if (amount == null) {
    return { errors, result: null };
  }
  return {
    errors,
    result: calculateFromDenomination(amount, input.fromDenomination),
  };
}

function DENOM_LABEL(
  d: HarryPotterCurrencyInput['fromDenomination']
): string {
  if (d === 'galleons') return 'Galleons';
  if (d === 'sickles') return 'Sickles';
  return 'Knuts';
}
