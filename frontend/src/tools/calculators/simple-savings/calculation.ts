/**
 * Reuses the verified Savings Calculator compound-interest engine
 * (`../savings/calculation`) so Simple Savings stays in formula lockstep.
 */
export {
  apyToNominal,
  calculateSavings as calculateSimpleSavings,
  compoundPeriodsPerYear,
  depositPeriodsPerYear,
  nominalToApy,
  simulateSavings,
} from '../savings/calculation';

import { formatCurrencyValue, type SupportedCurrency } from '@/tools/shared/currency';
import {
  COMPOUNDING_OPTIONS,
  DEPOSIT_FREQUENCY_OPTIONS,
  type SavingsDraft,
  type SavingsResult,
} from './types';

function compoundingLabel(value: SavingsDraft['compounding']): string {
  return COMPOUNDING_OPTIONS.find((o) => o.value === value)?.label ?? value;
}

function depositFrequencyLabel(value: SavingsDraft['depositFrequency']): string {
  return DEPOSIT_FREQUENCY_OPTIONS.find((o) => o.value === value)?.label ?? value;
}

function knownRateLabel(kind: SavingsDraft['knownRate']): string {
  return kind === 'apy' ? 'APY' : 'Interest rate';
}

function formatPct(value: number): string {
  if (!Number.isFinite(value)) return '—';
  return `${value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  })}%`;
}

function formatMoneyLine(raw: string, currency: SupportedCurrency): string {
  const cleaned = raw.trim().replace(/,/g, '');
  const num = Number(cleaned);
  if (Number.isFinite(num)) return formatCurrencyValue(num, currency);
  const trimmed = raw.trim();
  return trimmed ? `${trimmed} ${currency}` : currency;
}

function formatTermLine(draft: SavingsDraft, yearsFraction: number): string {
  const years = Number.parseInt(draft.termYears.trim(), 10);
  const months = Number.parseInt(draft.termMonths.trim(), 10);
  const parts: string[] = [];
  if (Number.isFinite(years) && years > 0) {
    parts.push(`${years} yr${years === 1 ? '' : 's'}`);
  }
  if (Number.isFinite(months) && months > 0) {
    parts.push(`${months} mo${months === 1 ? '' : 's'}`);
  }
  if (parts.length > 0) return parts.join(', ');
  return `${yearsFraction} years`;
}

/** Multi-line copy/share text for CalculatorActionsBar. */
export function formatResultSummary(
  toolTitle: string,
  draft: SavingsDraft,
  result: SavingsResult,
  pageUrl: string,
): string {
  const currency = result.resultCurrency;
  const lines = [
    `${toolTitle} | Omega Calculators`,
    `Initial savings: ${formatMoneyLine(draft.initialSavings, draft.initialCurrency)}`,
    `${knownRateLabel(draft.knownRate)}: ${draft.ratePercent.trim()}%`,
    `Term: ${formatTermLine(draft, result.years)}`,
    `Compounding: ${compoundingLabel(draft.compounding)}`,
    `Additional deposits: ${formatMoneyLine(draft.depositAmount, draft.depositCurrency)} ${depositFrequencyLabel(draft.depositFrequency).toLowerCase()} (${draft.depositTiming === 'beginning' ? 'beginning' : 'end'} of period)`,
    `APY: ${formatPct(result.apyPercent)}`,
    `Final balance: ${formatCurrencyValue(result.finalBalance, currency)}`,
    `Total additional deposits: ${formatCurrencyValue(result.totalAdditionalDeposits, currency)}`,
    `Total principal: ${formatCurrencyValue(result.totalPrincipal, currency)}`,
    `Total interest: ${formatCurrencyValue(result.totalInterest, currency)}`,
  ];

  if (result.realFinalBalance != null && result.inflationPercent != null) {
    lines.push(
      `Inflation: ${formatPct(result.inflationPercent)} annual`,
      `Purchasing power (inflation-adjusted): ${formatCurrencyValue(result.realFinalBalance, currency)}`,
    );
  }

  const url = pageUrl.trim();
  if (url) lines.push(url);

  return lines.join('\n');
}