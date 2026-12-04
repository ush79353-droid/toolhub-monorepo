/**
 * Pure price-per-round engine — no React / Mongo / HTTP.
 * Currency amounts are denomination-only (no FX).
 */

import {
  formatCurrencyValue,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import type {
  ProductOptionFields,
  ProductOptionResult,
  PricePerRoundResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

const TIE_TOL = 1e-12;

export function roundN(n: number, digits = 8): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function calculatePricePerRound(
  cost: number,
  rounds: number
): number {
  if (
    !Number.isFinite(cost) ||
    !Number.isFinite(rounds) ||
    rounds <= 0 ||
    cost < 0
  ) {
    return NaN;
  }
  return cost / rounds;
}

export function calculateOption(
  rounds: number,
  cost: number,
  currency: SupportedCurrency
): ProductOptionResult | null {
  const pricePerRound = calculatePricePerRound(cost, rounds);
  if (!Number.isFinite(pricePerRound)) return null;
  return { rounds, cost, currency, pricePerRound };
}

export function compareProductOptions(
  optionA: ProductOptionResult,
  optionB: ProductOptionResult
):
  | Pick<
      PricePerRoundResult,
      'cheaperOption' | 'savingsPerRound' | 'savingsPercentage' | 'currency'
    >
  | { error: string } {
  if (optionA.currency !== optionB.currency) {
    return {
      error:
        'Please use the same currency for both options. Currency is denomination-only (no FX).',
    };
  }
  const a = optionA.pricePerRound;
  const b = optionB.pricePerRound;
  const max = Math.max(a, b);
  if (Math.abs(a - b) <= TIE_TOL * Math.max(1, max)) {
    return {
      cheaperOption: 'equal',
      savingsPerRound: 0,
      savingsPercentage: 0,
      currency: optionA.currency,
    };
  }

  if (a < b) {
    const savings = b - a;
    return {
      cheaperOption: 'A',
      savingsPerRound: savings,
      savingsPercentage: a === 0 ? null : (savings / a) * 100,
      currency: optionA.currency,
    };
  }

  const savings = a - b;
  return {
    cheaperOption: 'B',
    savingsPerRound: savings,
    savingsPercentage: b === 0 ? null : (savings / b) * 100,
    currency: optionA.currency,
  };
}

export function buildPricePerRoundResult(
  optionA: ProductOptionResult,
  optionB: ProductOptionResult
): PricePerRoundResult | { error: string } {
  const cmp = compareProductOptions(optionA, optionB);
  if ('error' in cmp) return cmp;
  return {
    optionA,
    optionB,
    cheaperOption: cmp.cheaperOption,
    savingsPerRound: cmp.savingsPerRound,
    savingsPercentage: cmp.savingsPercentage,
    currency: cmp.currency,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function parseOptionFields(raw: ProductOptionFields): {
  rounds: number;
  cost: number;
  currency: SupportedCurrency;
} | null {
  const rounds = Number(raw.rounds.trim().replace(/,/g, ''));
  const cost = Number(raw.cost.trim().replace(/,/g, ''));
  if (!Number.isFinite(rounds) || !Number.isFinite(cost)) return null;
  return { rounds, cost, currency: raw.currency };
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency
): string {
  return formatCurrencyValue(amount, currency);
}

export function formatResultSummary(
  result: PricePerRoundResult,
  pageUrl: string
): string {
  const money = (v: number) => formatMoney(v, result.currency);
  const fmtOpt = (label: string, o: ProductOptionResult) =>
    [
      `${label}: ${o.rounds} rounds, ${money(o.cost)}`,
      `  → ${money(o.pricePerRound)} /round`,
    ].join('\n');

  const pct =
    result.savingsPercentage == null
      ? 'n/a'
      : `${roundN(result.savingsPercentage, 2)}%`;

  const cheaperLine =
    result.cheaperOption === 'equal'
      ? 'Both options have the same price per round.'
      : `Option ${result.cheaperOption} is cheaper. You save ${money(result.savingsPerRound)} /round (${pct}).`;

  return [
    'Price per Round Calculator — Omega Calculators',
    '',
    fmtOpt('Option A', result.optionA),
    fmtOpt('Option B', result.optionB),
    '',
    cheaperLine,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
