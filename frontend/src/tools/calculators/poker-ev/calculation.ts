import { formatCurrencyValue } from '@/tools/shared/currency';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { roundMoneyAmount } from '@/tools/shared/convert-currency';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type EvStatus,
  type PokerEvResult,
} from './types';

/** Convert percent (0–100) to probability decimal. */
export function normalizeProbability(percent: number): number {
  return percent / 100;
}

export function calculateExpectedWinningValue(
  winChancePercent: number,
  winProfit: number
): number {
  return normalizeProbability(winChancePercent) * winProfit;
}

export function calculateExpectedLosingValue(
  loseChancePercent: number,
  loseAmount: number
): number {
  return normalizeProbability(loseChancePercent) * loseAmount;
}

/** EV = (Pw × Vw) − (Pl × Vl) with P as percentages. */
export function calculatePokerEV(
  winChancePercent: number,
  winProfit: number,
  loseChancePercent: number,
  loseAmount: number
): number {
  return (
    calculateExpectedWinningValue(winChancePercent, winProfit) -
    calculateExpectedLosingValue(loseChancePercent, loseAmount)
  );
}

export function getEVStatus(ev: number): EvStatus {
  if (ev > 0) return 'positive';
  if (ev < 0) return 'negative';
  return 'breakeven';
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency
): string {
  const rounded = roundMoneyAmount(amount, currency);
  return formatCurrencyValue(rounded ?? amount, currency);
}

export function formatSignedMoney(
  amount: number,
  currency: SupportedCurrency
): string {
  const rounded = roundMoneyAmount(amount, currency) ?? amount;
  const abs = formatCurrencyValue(Math.abs(rounded), currency);
  if (rounded > 0) return `+${abs}`;
  if (rounded < 0) return `−${abs}`;
  return formatCurrencyValue(0, currency);
}

export function generatePokerEvResult(params: {
  winChancePercent: number;
  winProfit: number;
  loseChancePercent: number;
  loseAmount: number;
  currency: SupportedCurrency;
}): PokerEvResult {
  const {
    winChancePercent,
    winProfit,
    loseChancePercent,
    loseAmount,
    currency,
  } = params;

  const winContributionRaw = calculateExpectedWinningValue(
    winChancePercent,
    winProfit
  );
  const loseContributionRaw = calculateExpectedLosingValue(
    loseChancePercent,
    loseAmount
  );
  const evRaw = winContributionRaw - loseContributionRaw;

  const winContribution =
    roundMoneyAmount(winContributionRaw, currency) ?? winContributionRaw;
  const loseContribution =
    roundMoneyAmount(loseContributionRaw, currency) ?? loseContributionRaw;
  const expectedValue = roundMoneyAmount(evRaw, currency) ?? evRaw;
  const status = getEVStatus(expectedValue);

  let statusLabel: string;
  let interpretation: string;
  switch (status) {
    case 'positive':
      statusLabel = 'Positive Expected Value';
      interpretation =
        'Under these assumptions, the decision has a positive mathematical expected return over many repeated trials. A single outcome can still lose.';
      break;
    case 'negative':
      statusLabel = 'Negative Expected Value';
      interpretation =
        'Under these assumptions, the expected financial return is negative—probability-weighted losses exceed gains.';
      break;
    default:
      statusLabel = 'Break-even Expected Value';
      interpretation =
        'Under these assumptions, expected gains equal expected losses (EV = 0).';
  }

  return {
    winChancePercent,
    loseChancePercent,
    winProfit,
    loseAmount,
    currency,
    winContribution,
    loseContribution,
    expectedValue,
    status,
    statusLabel,
    interpretation,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: PokerEvResult,
  pageUrl: string
): string {
  return [
    'Poker EV Calculator',
    `Pw: ${result.winChancePercent}% · Vw: ${formatMoney(result.winProfit, result.currency)}`,
    `Pl: ${result.loseChancePercent}% · Vl: ${formatMoney(result.loseAmount, result.currency)}`,
    `Win contribution: ${formatMoney(result.winContribution, result.currency)}`,
    `Lose contribution: ${formatMoney(result.loseContribution, result.currency)}`,
    `EV: ${formatSignedMoney(result.expectedValue, result.currency)} (${result.statusLabel})`,
    result.interpretation,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
