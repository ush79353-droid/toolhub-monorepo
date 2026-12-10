import { formatCurrencyValue } from '@/tools/shared/currency';
import {
  SCALE_FACTOR,
  type BusinessValuationInput,
  type BusinessValuationResult,
  type CashFlowScale,
  type ValuationMethod,
} from './types';

const METHOD_LABEL: Record<ValuationMethod, string> = {
  dcf: 'Discounted Cash Flow (DCF)',
  'asset-based': 'Asset-based valuation',
  'market-cap': 'Market capitalization',
  multiples: 'Market-based valuation (multiples method)',
};

const SCALE_LABEL: Record<CashFlowScale, string> = {
  ones: 'ones',
  thousand: 'thousand',
  million: 'million',
};

function formatCount(value: number): string {
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 4 }).format(value);
}

function finite(value: number): boolean {
  return Number.isFinite(value);
}

/** Present value of a level annuity: CF × [1 − (1+r)^(-n)] / r; for r = 0 → CF × n. */
export function dcfAnnuityValue(
  cashFlow: number,
  years: number,
  discountRateDecimal: number
): number {
  if (!finite(cashFlow) || !finite(years) || !finite(discountRateDecimal)) return Number.NaN;
  if (years < 0) return Number.NaN;
  if (discountRateDecimal === 0) return cashFlow * years;
  if (discountRateDecimal <= -1) return Number.NaN;
  const factor = (1 - Math.pow(1 + discountRateDecimal, -years)) / discountRateDecimal;
  return cashFlow * factor;
}

export function calculateBusinessValuation(
  input: BusinessValuationInput
): BusinessValuationResult | null {
  let value = Number.NaN;

  switch (input.method) {
    case 'dcf': {
      const scaled = input.cashFlow * SCALE_FACTOR[input.cashFlowScale];
      const r = input.discountRatePercent / 100;
      value = dcfAnnuityValue(scaled, input.projectionYears, r);
      break;
    }
    case 'asset-based':
      value = input.totalAssets - input.totalLiabilities;
      break;
    case 'market-cap':
      value = input.sharePrice * input.sharesOutstanding;
      break;
    case 'multiples':
      value = input.financialMetric * input.valuationMultiple;
      break;
  }

  if (!finite(value)) return null;

  return {
    method: input.method,
    currency: input.currency,
    value,
    valueDisplay: formatCurrencyValue(value, input.currency),
  };
}

/** Multi-line copy/share text for CalculatorActionsBar. */
export function formatResultSummary(
  toolTitle: string,
  input: BusinessValuationInput,
  result: BusinessValuationResult | null,
  pageUrl: string,
): string {
  if (!result || !Number.isFinite(result.value)) return '';

  const money = (value: number) => formatCurrencyValue(value, input.currency);
  const lines = [
    `${toolTitle} | Omega Calculators`,
    `Method: ${METHOD_LABEL[result.method]}`,
  ];

  switch (input.method) {
    case 'dcf':
      lines.push(
        `Cash flow: ${money(input.cashFlow)} (${SCALE_LABEL[input.cashFlowScale]})`,
        `Projection period: ${formatCount(input.projectionYears)} years`,
        `Discount rate: ${formatCount(input.discountRatePercent)}%`,
      );
      break;
    case 'asset-based':
      lines.push(
        `Total assets: ${money(input.totalAssets)}`,
        `Total liabilities: ${money(input.totalLiabilities)}`,
      );
      break;
    case 'market-cap':
      lines.push(
        `Share price: ${money(input.sharePrice)}`,
        `Shares outstanding: ${formatCount(input.sharesOutstanding)}`,
      );
      break;
    case 'multiples':
      lines.push(
        `Financial metric: ${money(input.financialMetric)}`,
        `Valuation multiple: ${formatCount(input.valuationMultiple)}`,
      );
      break;
  }

  lines.push(`Estimated value: ${result.valueDisplay}`);
  if (pageUrl.trim()) lines.push(pageUrl.trim());
  return lines.join('\n');
}
