import { formatCurrencyValue } from '@/tools/shared/currency';
import { PERIOD_LABELS, type AdjustmentLine, type AffoInput, type AffoResult } from './types';

function signedEffect(amount: number, treatment: 'add' | 'subtract'): number {
  return treatment === 'add' ? amount : -amount;
}

function buckets(amount: number, treatment: 'add' | 'subtract'): { additions: number; deductions: number } {
  const signed = signedEffect(amount, treatment);
  if (signed > 0) return { additions: signed, deductions: 0 };
  if (signed < 0) return { additions: 0, deductions: -signed };
  return { additions: 0, deductions: 0 };
}

function finiteOrNull(value: number | null): number | null {
  return value !== null && Number.isFinite(value) ? value : null;
}

/**
 * Simplified REIT bridge.
 * FFO = net income + eligible real-estate D&A + eligible property-sale losses − eligible property-sale gains.
 * Interest income is not applied, because a normal net-income figure already includes it.
 * AFFO = FFO − straight-line rent − recurring maintenance capex − incremental maintenance
 *        + noncash compensation + debt-issuance amortization + signed lease amortization.
 * This is not a full Nareit FFO reconciliation.
 */
export function calculateAffo(input: AffoInput): AffoResult {
  const ffoParts = [
    buckets(input.realEstateDepreciation, 'add'),
    buckets(input.propertySaleLosses, 'add'),
    buckets(input.propertySaleGains, 'subtract'),
  ];
  const affoParts = [
    buckets(input.straightLineRentAdjustment, 'subtract'),
    buckets(input.recurringMaintenanceCapex, 'subtract'),
    buckets(input.maintenanceAdjustment, 'subtract'),
    buckets(input.noncashCompensation, 'add'),
    buckets(input.debtIssuanceAmortization, 'add'),
    buckets(input.leaseAmortizationAdjustment, 'add'),
  ];

  const ffo =
    input.netIncome + input.realEstateDepreciation + input.propertySaleLosses - input.propertySaleGains;
  const affo =
    ffo -
    input.straightLineRentAdjustment -
    input.recurringMaintenanceCapex -
    input.maintenanceAdjustment +
    input.noncashCompensation +
    input.debtIssuanceAmortization +
    input.leaseAmortizationAdjustment;

  const shares = input.dilutedShares !== null && input.dilutedShares > 0 ? input.dilutedShares : null;
  const ffoPerShare = shares === null ? null : ffo / shares;
  const affoPerShare = shares === null ? null : affo / shares;
  const payoutRatio = input.dividends !== null && affo !== 0 ? input.dividends / affo : null;

  const lines: AdjustmentLine[] = [
    { id: 'net-income', label: 'Net income', amount: input.netIncome, treatment: 'base' },
    {
      id: 'depreciation',
      label: 'Eligible real-estate depreciation and amortization',
      amount: input.realEstateDepreciation,
      treatment: 'add',
    },
    {
      id: 'losses',
      label: 'Eligible losses on property sales',
      amount: input.propertySaleLosses,
      treatment: 'add',
    },
    {
      id: 'gains',
      label: 'Eligible gains on property sales',
      amount: input.propertySaleGains,
      treatment: 'subtract',
    },
    {
      id: 'interest',
      label: 'Interest income (already in net income, not adjusted again)',
      amount: input.interestIncome,
      treatment: 'note',
    },
    { id: 'ffo', label: 'Simplified FFO', amount: ffo, treatment: 'base' },
    {
      id: 'straight-line',
      label: 'Straight-line rent adjustment (noncash income in FFO)',
      amount: input.straightLineRentAdjustment,
      treatment: 'subtract',
    },
    {
      id: 'capex',
      label: 'Recurring maintenance capital expenditures',
      amount: input.recurringMaintenanceCapex,
      treatment: 'subtract',
    },
    {
      id: 'maintenance',
      label: 'Incremental maintenance adjustment not already in FFO',
      amount: input.maintenanceAdjustment,
      treatment: 'subtract',
    },
    {
      id: 'compensation',
      label: 'Noncash compensation add-back',
      amount: input.noncashCompensation,
      treatment: 'add',
    },
    {
      id: 'debt-costs',
      label: 'Debt issuance cost amortization add-back',
      amount: input.debtIssuanceAmortization,
      treatment: 'add',
    },
    {
      id: 'leases',
      label: 'Above/below-market lease amortization (signed)',
      amount: input.leaseAmortizationAdjustment,
      treatment: 'add',
    },
  ];

  return {
    currency: input.currency,
    period: input.period,
    periodLabel: PERIOD_LABELS[input.period],
    netIncome: input.netIncome,
    interestIncome: input.interestIncome,
    ffo,
    affo,
    affoAdjustment: affo - ffo,
    ffoAdditions: ffoParts.reduce((sum, part) => sum + part.additions, 0),
    ffoDeductions: ffoParts.reduce((sum, part) => sum + part.deductions, 0),
    affoAdditions: affoParts.reduce((sum, part) => sum + part.additions, 0),
    affoDeductions: affoParts.reduce((sum, part) => sum + part.deductions, 0),
    ffoPerShare: finiteOrNull(ffoPerShare),
    affoPerShare: finiteOrNull(affoPerShare),
    payoutRatio: finiteOrNull(payoutRatio),
    lines,
    simplified: true,
  };
}

/** Multi-line copy/share text for CalculatorActionsBar. */
export function formatResultSummary(
  toolTitle: string,
  input: AffoInput,
  result: AffoResult,
  pageUrl: string,
): string {
  const money = (value: number) => formatCurrencyValue(value, result.currency);

  const lines = [
    `${toolTitle} | Omega Calculators`,
    `Reporting period: ${result.periodLabel}`,
    `Currency: ${result.currency}`,
    `Net income: ${money(input.netIncome)}`,
    `Eligible real-estate D&A: ${money(input.realEstateDepreciation)}`,
    `Property sale losses: ${money(input.propertySaleLosses)}`,
    `Property sale gains: ${money(input.propertySaleGains)}`,
    `Interest income (not adjusted): ${money(input.interestIncome)}`,
    `Straight-line rent adjustment: ${money(input.straightLineRentAdjustment)}`,
    `Recurring maintenance capex: ${money(input.recurringMaintenanceCapex)}`,
    `Maintenance adjustment: ${money(input.maintenanceAdjustment)}`,
    `Noncash compensation: ${money(input.noncashCompensation)}`,
    `Debt issuance amortization: ${money(input.debtIssuanceAmortization)}`,
    `Lease amortization adjustment: ${money(input.leaseAmortizationAdjustment)}`,
    `Simplified FFO: ${money(result.ffo)}`,
    `Simplified AFFO: ${money(result.affo)}`,
    `AFFO − FFO: ${money(result.affoAdjustment)}`,
    `FFO additions: ${money(result.ffoAdditions)}`,
    `FFO deductions: ${money(result.ffoDeductions)}`,
    `AFFO additions: ${money(result.affoAdditions)}`,
    `AFFO deductions: ${money(result.affoDeductions)}`,
  ];

  if (input.dilutedShares !== null && input.dilutedShares > 0) {
    lines.push(`Diluted shares: ${new Intl.NumberFormat('en-US', { maximumFractionDigits: 4 }).format(input.dilutedShares)}`);
  }
  if (input.dividends !== null) {
    lines.push(`Dividends: ${money(input.dividends)}`);
  }
  if (result.ffoPerShare !== null) lines.push(`FFO per share: ${money(result.ffoPerShare)}`);
  if (result.affoPerShare !== null) lines.push(`AFFO per share: ${money(result.affoPerShare)}`);
  if (result.payoutRatio !== null) {
    lines.push(`AFFO payout ratio: ${(result.payoutRatio * 100).toFixed(2)}%`);
  }

  lines.push('Simplified estimate. Not Nareit FFO or audited AFFO.');

  const url = pageUrl.trim();
  if (url) lines.push(url);

  return lines.join('\n');
}
