import type { SupportedCurrency } from '@/tools/shared/currency';

export type BetType = 'qualifying' | 'snr' | 'sr';

export const BET_TYPE_OPTIONS: readonly {
  value: BetType;
  label: string;
  description: string;
}[] = [
  {
    value: 'qualifying',
    label: 'Qualifying bet',
    description:
      'Expected loss when matching a cash back bet with an exchange lay bet.',
  },
  {
    value: 'snr',
    label: 'Free bet (SNR)',
    description:
      'Free bet conversion where the original stake is not returned with winnings.',
  },
  {
    value: 'sr',
    label: 'Free bet (SR)',
    description:
      'Free bet conversion where the stake is returned with winnings.',
  },
];

export const MODEL_NOTE =
  'Educational matched-betting arithmetic: balances bookmaker back and exchange lay outcomes for the entered odds, stake, and commission. Not a betting platform and not a guarantee of profit.';

export const DISCLAIMER =
  'For learning and planning only. Odds, liquidity, settlement, and account rules can change—matched betting is not risk-free.';

export const GUIDANCE_NOTE =
  'Pick a mode, enter back stake (or free-bet face value), bookmaker odds, exchange lay odds, and commission. Results show optimal lay stake, liability, and matched loss or conversion.';

export interface MatchedBettingInput {
  typeOpen: boolean;
  bookmakerOpen: boolean;
  exchangeOpen: boolean;
  resultsOpen: boolean;
  betType: BetType;
  currency: SupportedCurrency;
  backStake: string;
  backOdds: string;
  layOdds: string;
  /** Exchange commission percent, e.g. "2". */
  commissionPercent: string;
}

export interface MatchedBettingResult {
  betType: BetType;
  currency: SupportedCurrency;
  backStake: number;
  backOdds: number;
  layOdds: number;
  commissionRate: number;
  layStake: number;
  layLiability: number;
  /** Qualifying: expected matched loss (positive number means loss). Free bets: conversion profit. */
  matchedValue: number;
  /** For free bets: conversion % of face stake. Null for qualifying. */
  conversionPercent: number | null;
  outcomeBackWins: number;
  outcomeBackLoses: number;
  outcomesBalanced: boolean;
  primaryLabel: string;
  valueLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type MatchedBettingFieldErrors = {
  form?: string;
  backStake?: string;
  backOdds?: string;
  layOdds?: string;
  commissionPercent?: string;
};

export function createEmptyInput(): MatchedBettingInput {
  return {
    typeOpen: true,
    bookmakerOpen: true,
    exchangeOpen: true,
    resultsOpen: true,
    betType: 'qualifying',
    currency: 'GBP',
    backStake: '10',
    backOdds: '2.00',
    layOdds: '2.10',
    commissionPercent: '2',
  };
}

export function createBlankInput(): MatchedBettingInput {
  return {
    ...createEmptyInput(),
    backStake: '',
    backOdds: '',
    layOdds: '',
    commissionPercent: '2',
    betType: 'qualifying',
  };
}
