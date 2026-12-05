import { isSupportedCurrency } from '@/tools/shared/currency';
import {
  buildPricePerRoundResult,
  calculateOption,
} from './calculation';
import type {
  ProductOptionFields,
  ProductOptionResult,
  PricePerRoundFieldErrors,
  PricePerRoundInput,
  PricePerRoundResult,
} from './types';

const MAX_ROUNDS = 1e12;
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
  return opt.rounds.trim() === '' && opt.cost.trim() === '';
}

function validateOption(
  opt: ProductOptionFields,
  prefix: 'optionA' | 'optionB',
  errors: PricePerRoundFieldErrors
): ProductOptionResult | null {
  if (!isSupportedCurrency(opt.currency)) {
    errors.form = 'Please select a valid currency.';
    return null;
  }

  const labelPrefix = prefix === 'optionA' ? 'Option A' : 'Option B';
  const rounds = parsePositive(
    opt.rounds,
    `${labelPrefix} number of rounds`
  );
  if (!rounds.ok) {
    errors[`${prefix}.rounds`] = rounds.message;
  } else if (rounds.value > MAX_ROUNDS) {
    errors[`${prefix}.rounds`] = 'Number of rounds is unrealistically large.';
  }

  const cost = parsePositive(opt.cost, `${labelPrefix} cost`, true);
  if (!cost.ok) {
    errors[`${prefix}.cost`] = cost.message;
  } else if (cost.value > MAX_COST) {
    errors[`${prefix}.cost`] = 'Cost is unrealistically large.';
  }

  if (
    errors[`${prefix}.rounds`] ||
    errors[`${prefix}.cost`] ||
    !rounds.ok ||
    !cost.ok
  ) {
    return null;
  }

  return calculateOption(rounds.value, cost.value, opt.currency);
}

export function evaluatePricePerRound(input: PricePerRoundInput): {
  errors: PricePerRoundFieldErrors;
  optionA: ProductOptionResult | null;
  optionB: ProductOptionResult | null;
  result: PricePerRoundResult | null;
} {
  const errors: PricePerRoundFieldErrors = {};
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

  const built = buildPricePerRoundResult(optionA, optionB);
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
