import { formatCurrencyValue } from '@/tools/shared/currency';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { roundMoneyAmount } from '@/tools/shared/convert-currency';
import { DISCLAIMER, MODEL_NOTE, type TipFromNetResult } from './types';

export function calculateGrossPrice(net: number, taxPercent: number): number {
  if (!(net >= 0) || !(taxPercent >= 0) || !Number.isFinite(net + taxPercent)) {
    throw new Error('Invalid net/tax for gross price.');
  }
  return net * (1 + taxPercent / 100);
}

export function calculateNetPrice(gross: number, taxPercent: number): number {
  if (!(gross >= 0) || !(taxPercent >= 0) || !Number.isFinite(gross + taxPercent)) {
    throw new Error('Invalid gross/tax for net price.');
  }
  const divisor = 1 + taxPercent / 100;
  if (!(divisor > 0)) throw new Error('Invalid tax divisor.');
  return gross / divisor;
}

/** Tip is always on net (pre-tax). */
export function calculateTipAmount(net: number, tipPercent: number): number {
  if (!(net >= 0) || !(tipPercent >= 0) || !Number.isFinite(net + tipPercent)) {
    throw new Error('Invalid net/tip for tip amount.');
  }
  return net * (tipPercent / 100);
}

export function calculateFinalTotal(gross: number, tipAmount: number): number {
  if (!(gross >= 0) || !(tipAmount >= 0) || !Number.isFinite(gross + tipAmount)) {
    throw new Error('Invalid gross/tip for total.');
  }
  return gross + tipAmount;
}

function money(amount: number, currency: SupportedCurrency): number {
  return roundMoneyAmount(amount, currency) ?? amount;
}

export function generateTipFromNetResult(params: {
  netPrice: number;
  taxPercent: number;
  tipPercent: number;
  currency: SupportedCurrency;
}): TipFromNetResult {
  const { netPrice, taxPercent, tipPercent, currency } = params;
  const grossRaw = calculateGrossPrice(netPrice, taxPercent);
  const tipRaw = calculateTipAmount(netPrice, tipPercent);
  const totalRaw = calculateFinalTotal(grossRaw, tipRaw);

  const net = money(netPrice, currency);
  const gross = money(grossRaw, currency);
  const tipAmount = money(tipRaw, currency);
  const total = money(totalRaw, currency);

  return {
    netPrice: net,
    grossPrice: gross,
    taxPercent,
    tipPercent,
    tipAmount,
    total,
    currency,
    netFormatted: formatCurrencyValue(net, currency),
    grossFormatted: formatCurrencyValue(gross, currency),
    tipFormatted: formatCurrencyValue(tipAmount, currency),
    totalFormatted: formatCurrencyValue(total, currency),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: TipFromNetResult,
  pageUrl: string
): string {
  return [
    'Tip from Net Price Calculator',
    `Net: ${result.netFormatted}`,
    `Tax: ${result.taxPercent}%`,
    `Gross: ${result.grossFormatted}`,
    `Tip: ${result.tipPercent}% → ${result.tipFormatted}`,
    `Total: ${result.totalFormatted}`,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
