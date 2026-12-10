import { formatCurrencyValue } from '@/tools/shared/currency';
import type { SupportedCurrency } from '@/tools/shared/currency';
import type { CustomerAcquisitionCostResult } from './types';

/**
 * CAC = (Cost of Marketing + Cost of Sales) / Number of New Customers
 */
export function calculateCustomerAcquisitionCost(
  costOfMarketing: number,
  costOfSales: number,
  newCustomers: number,
  currency: SupportedCurrency
): CustomerAcquisitionCostResult | null {
  if (![costOfMarketing, costOfSales, newCustomers].every(Number.isFinite)) return null;
  if (costOfMarketing < 0 || costOfSales < 0 || newCustomers <= 0) return null;

  const cac = (costOfMarketing + costOfSales) / newCustomers;
  if (!Number.isFinite(cac)) return null;

  const formattedCac = Number(cac.toFixed(2)).toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

  return {
    costOfMarketing,
    costOfSales,
    newCustomers,
    cac,
    currency,
    formattedCac,
    shareCac: formatCurrencyValue(cac, currency),
  };
}

/** Multi-line copy/share summary for CalculatorActionsBar. */
export function formatResultSummary(
  toolTitle: string,
  result: CustomerAcquisitionCostResult | null,
  pageUrl?: string,
): string {
  if (!result) return '';

  const lines = [
    `${toolTitle} | Omega Calculators`,
    `Cost of marketing: ${formatCurrencyValue(result.costOfMarketing, result.currency)}`,
    `Cost of sales: ${formatCurrencyValue(result.costOfSales, result.currency)}`,
    `Number of new customers: ${result.newCustomers.toLocaleString('en-US')}`,
    `Customer acquisition cost (CAC): ${result.shareCac} per customer`,
  ];

  const url = pageUrl?.trim();
  if (url) lines.push(url);

  return lines.join('\n');
}
