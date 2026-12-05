import { formatCurrencyValue } from '@/tools/shared/currency';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type BetType,
  type MatchedBettingResult,
} from './types';

const BALANCE_EPS = 0.02;

export function calculateLayLiability(
  layStake: number,
  layOdds: number
): number {
  return layStake * (layOdds - 1);
}

export function calculateQualifyingLayStake(
  stake: number,
  backOdds: number,
  layOdds: number,
  commission: number
): number {
  const denom = layOdds - commission;
  if (!(denom > 0)) throw new Error('Invalid lay odds / commission');
  return (stake * backOdds) / denom;
}

export function calculateFreeBetSNRLayStake(
  stake: number,
  backOdds: number,
  layOdds: number,
  commission: number
): number {
  const denom = layOdds - commission;
  if (!(denom > 0)) throw new Error('Invalid lay odds / commission');
  return (stake * (backOdds - 1)) / denom;
}

export function calculateFreeBetSRLayStake(
  stake: number,
  backOdds: number,
  layOdds: number,
  commission: number
): number {
  return calculateQualifyingLayStake(stake, backOdds, layOdds, commission);
}

export function calculateQualifyingLoss(
  stake: number,
  layStake: number,
  commission: number
): number {
  return stake - layStake * (1 - commission);
}

export function calculateFreeBetConversion(
  layStake: number,
  commission: number
): number {
  return layStake * (1 - commission);
}

/** Net P/L if backed selection wins (bookie wins, lay loses). */
export function outcomeIfBackWins(params: {
  betType: BetType;
  stake: number;
  backOdds: number;
  layStake: number;
  layOdds: number;
}): number {
  const { betType, stake, backOdds, layStake, layOdds } = params;
  const liability = calculateLayLiability(layStake, layOdds);
  if (betType === 'snr') {
    // Stake not returned — credit is winnings only
    return stake * (backOdds - 1) - liability;
  }
  if (betType === 'sr') {
    // Stake returned with winnings; free stake → credit S×B
    return stake * backOdds - liability;
  }
  // Qualifying cash: paid S, receive S×B → net S×(B−1) − liability
  return stake * (backOdds - 1) - liability;
}

/** Net P/L if backed selection loses (lay wins; commission on exchange net win). */
export function outcomeIfBackLoses(params: {
  betType: BetType;
  stake: number;
  layStake: number;
  commission: number;
}): number {
  const { betType, stake, layStake, commission } = params;
  const exchangeNet = layStake * (1 - commission);
  if (betType === 'qualifying') {
    return -stake + exchangeNet;
  }
  // Free bets (SNR/SR): no cash stake lost at the bookmaker
  return exchangeNet;
}

export function calculateMatchedBettingResults(params: {
  betType: BetType;
  currency: SupportedCurrency;
  stake: number;
  backOdds: number;
  layOdds: number;
  commission: number;
}): MatchedBettingResult {
  const { betType, currency, stake, backOdds, layOdds, commission } = params;

  let layStake: number;
  if (betType === 'qualifying') {
    layStake = calculateQualifyingLayStake(
      stake,
      backOdds,
      layOdds,
      commission
    );
  } else if (betType === 'snr') {
    layStake = calculateFreeBetSNRLayStake(
      stake,
      backOdds,
      layOdds,
      commission
    );
  } else {
    layStake = calculateFreeBetSRLayStake(
      stake,
      backOdds,
      layOdds,
      commission
    );
  }

  if (!(layStake > 0) || !Number.isFinite(layStake)) {
    throw new Error('Unable to calculate a positive lay stake');
  }

  const layLiability = calculateLayLiability(layStake, layOdds);
  const outcomeBackWins = outcomeIfBackWins({
    betType,
    stake,
    backOdds,
    layStake,
    layOdds,
  });
  const outcomeBackLoses = outcomeIfBackLoses({
    betType,
    stake,
    layStake,
    commission,
  });
  const outcomesBalanced =
    Math.abs(outcomeBackWins - outcomeBackLoses) <= BALANCE_EPS;

  let matchedValue: number;
  let conversionPercent: number | null;
  let primaryLabel: string;
  let valueLabel: string;

  if (betType === 'qualifying') {
    matchedValue = calculateQualifyingLoss(stake, layStake, commission);
    conversionPercent = null;
    primaryLabel = 'Optimal lay stake';
    valueLabel = 'Qualifying loss';
  } else {
    matchedValue = calculateFreeBetConversion(layStake, commission);
    conversionPercent = (matchedValue / stake) * 100;
    primaryLabel = 'Optimal lay stake';
    valueLabel =
      betType === 'snr'
        ? 'Free bet conversion (SNR)'
        : 'Free bet conversion (SR)';
  }

  return {
    betType,
    currency,
    backStake: stake,
    backOdds,
    layOdds,
    commissionRate: commission,
    layStake,
    layLiability,
    matchedValue,
    conversionPercent,
    outcomeBackWins,
    outcomeBackLoses,
    outcomesBalanced,
    primaryLabel,
    valueLabel,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency
): string {
  return formatCurrencyValue(amount, currency);
}

export function formatResultSummary(
  result: MatchedBettingResult,
  pageUrl: string
): string {
  const lines = [
    'Matched Betting Calculator',
    `Bet type: ${result.betType}`,
    `Back stake: ${formatMoney(result.backStake, result.currency)}`,
    `Back odds: ${result.backOdds}`,
    `Lay odds: ${result.layOdds}`,
    `Commission: ${(result.commissionRate * 100).toFixed(2)}%`,
    `Optimal lay stake: ${formatMoney(result.layStake, result.currency)}`,
    `Lay liability: ${formatMoney(result.layLiability, result.currency)}`,
    `${result.valueLabel}: ${formatMoney(result.matchedValue, result.currency)}`,
  ];
  if (result.conversionPercent != null) {
    lines.push(`Conversion: ${result.conversionPercent.toFixed(2)}%`);
  }
  lines.push(
    `Outcome if back wins: ${formatMoney(result.outcomeBackWins, result.currency)}`,
    `Outcome if back loses: ${formatMoney(result.outcomeBackLoses, result.currency)}`,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl
  );
  return lines.join('\n');
}
