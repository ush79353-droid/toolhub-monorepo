/**
 * Price per Round Calculator — dual options compared by $/round.
 * Currency is denomination-only (no FX). Same currency required to compare.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export const DEFAULT_OPTION_CURRENCY: SupportedCurrency = 'USD';

export const MODEL_NOTE =
  'Price per round = total cost ÷ number of rounds. Compare unit prices, not package totals. Currency is denomination-only — both options must use the same currency to compare.';

export const DISCLAIMER =
  'Educational unit-price helper only. Does not assess quality, brand, or usage beyond the numbers you enter.';

export interface ProductOptionFields {
  rounds: string;
  cost: string;
  currency: SupportedCurrency;
}

export interface PricePerRoundInput {
  optionA: ProductOptionFields;
  optionB: ProductOptionFields;
}

export interface ProductOptionResult {
  rounds: number;
  cost: number;
  currency: SupportedCurrency;
  pricePerRound: number;
}

export interface PricePerRoundResult {
  optionA: ProductOptionResult;
  optionB: ProductOptionResult;
  cheaperOption: 'A' | 'B' | 'equal';
  savingsPerRound: number;
  /** Percentage relative to cheaper PPR; null when cheaper is 0. */
  savingsPercentage: number | null;
  currency: SupportedCurrency;
  modelNote: string;
  disclaimer: string;
}

export type PricePerRoundFieldErrors = {
  form?: string;
  'optionA.rounds'?: string;
  'optionA.cost'?: string;
  'optionB.rounds'?: string;
  'optionB.cost'?: string;
};

function defaultOption(
  rounds: string,
  cost: string
): ProductOptionFields {
  return {
    rounds,
    cost,
    currency: DEFAULT_OPTION_CURRENCY,
  };
}

/** Worked example: A = $100 / 50 rounds; B = $150 / 100 rounds. */
export function createEmptyInput(): PricePerRoundInput {
  return {
    optionA: defaultOption('50', '100'),
    optionB: defaultOption('100', '150'),
  };
}

export function createBlankInput(): PricePerRoundInput {
  return {
    optionA: defaultOption('', ''),
    optionB: defaultOption('', ''),
  };
}
