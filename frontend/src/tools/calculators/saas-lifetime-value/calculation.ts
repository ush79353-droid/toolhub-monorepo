import { formatCurrencyValue } from '@/tools/shared/currency';
import type { SaasLifetimeValueInput, SaasLifetimeValueResult } from './types';

export function roundMoney(value: number): number {
  if (!Number.isFinite(value)) return Number.NaN;
  return Math.round(value * 100) / 100;
}

export function resolveArpa(input: SaasLifetimeValueInput): number | null {
  if (input.dontKnowArpa) {
    const { recurringRevenue: revenue, numberOfAccounts: accounts } = input;
    if (revenue === null || accounts === null) return null;
    if (!Number.isFinite(revenue) || !Number.isFinite(accounts) || accounts <= 0) {
      return null;
    }
    const arpa = revenue / accounts;
    return Number.isFinite(arpa) ? arpa : null;
  }
  if (input.arpa === null || !Number.isFinite(input.arpa)) return null;
  return input.arpa;
}

/**
 * LTV = ((ARPA + Account Expansion) × Gross Margin Fraction) / Churn Fraction
 * When churn is 0, LTV is omitted (no finite estimate).
 */
export function calculateSaasLifetimeValue(
  input: SaasLifetimeValueInput,
): SaasLifetimeValueResult | null {
  const arpa = resolveArpa(input);
  const {
    grossMarginPercent: margin,
    churnPercent: churn,
    accountExpansion: expansion,
  } = input;

  if (arpa === null || margin === null || churn === null || expansion === null) {
    return null;
  }
  if (
    !Number.isFinite(arpa) ||
    !Number.isFinite(margin) ||
    !Number.isFinite(churn) ||
    !Number.isFinite(expansion)
  ) {
    return null;
  }

  let customerLifetimeValue: number | null = null;
  if (churn > 0) {
    const numerator = (arpa + expansion) * (margin / 100);
    const ltv = numerator / (churn / 100);
    if (Number.isFinite(ltv)) {
      customerLifetimeValue = roundMoney(ltv);
      if (!Number.isFinite(customerLifetimeValue)) customerLifetimeValue = null;
    }
  }

  return {
    arpa: roundMoney(arpa),
    grossMarginPercent: margin,
    churnPercent: churn,
    accountExpansion: expansion,
    customerLifetimeValue,
    currency: input.currency,
    derivedFromRevenue: input.dontKnowArpa,
  };
}

/** Multi-line copy/share text matching form labels and computed outputs. */
export function formatResultSummary(
  toolTitle: string,
  input: SaasLifetimeValueInput,
  result: SaasLifetimeValueResult | null,
  pageUrl?: string,
): string {
  if (!result) return '';

  const money = (value: number) => formatCurrencyValue(value, result.currency);
  const lines = [`${toolTitle} | Omega Calculators`, `Currency: ${result.currency}`];

  if (
    input.dontKnowArpa &&
    input.recurringRevenue != null &&
    input.numberOfAccounts != null &&
    Number.isFinite(input.recurringRevenue) &&
    Number.isFinite(input.numberOfAccounts)
  ) {
    lines.push(`Recurring revenue: ${money(input.recurringRevenue)}`);
    lines.push(`Number of accounts: ${input.numberOfAccounts}`);
    lines.push(`ARPA (derived): ${money(result.arpa)}`);
  } else {
    lines.push(`ARPA: ${money(result.arpa)}`);
  }

  lines.push(
    `Gross margin: ${result.grossMarginPercent}%`,
    `Churn: ${result.churnPercent}%`,
    `Account expansion: ${money(result.accountExpansion)}`,
    `Customer lifetime value (LTV): ${
      result.customerLifetimeValue === null ? 'No finite estimate' : money(result.customerLifetimeValue)
    }`,
  );

  const url = pageUrl?.trim();
  if (url) lines.push(url);

  return lines.join('\n');
}
