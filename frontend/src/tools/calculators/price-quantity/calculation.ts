import { formatCurrencyValue } from '@/tools/shared/currency';
import type { PriceQuantityInput, PriceQuantityResult } from './types';

export function roundMoney(value: number): number {
  if (!Number.isFinite(value)) return Number.NaN;
  return Math.round(value * 100) / 100;
}

/** Extra precision for unit prices so small per-unit values stay accurate. */
export function roundUnitPrice(value: number): number {
  if (!Number.isFinite(value)) return Number.NaN;
  return Math.round(value * 1_000_000) / 1_000_000;
}

/**
 * Smaller PPU = Smaller Price / Smaller Quantity
 * Larger PPU = Larger Price / Larger Quantity
 * Would Have Cost = Larger Quantity × Smaller PPU
 * You Save = Would Have Cost − Larger Price
 */
export function calculatePriceQuantity(
  input: PriceQuantityInput,
): PriceQuantityResult | null {
  const {
    smallerQuantity: sq,
    smallerPrice: sp,
    largerQuantity: lq,
    largerPrice: lp,
  } = input;

  if (sq === null || sp === null || lq === null || lp === null) return null;
  if (
    !Number.isFinite(sq) ||
    !Number.isFinite(sp) ||
    !Number.isFinite(lq) ||
    !Number.isFinite(lp)
  ) {
    return null;
  }
  if (sq <= 0 || lq <= 0) return null;

  const smallerPricePerUnit = roundUnitPrice(sp / sq);
  const largerPricePerUnit = roundUnitPrice(lp / lq);
  if (!Number.isFinite(smallerPricePerUnit) || !Number.isFinite(largerPricePerUnit)) {
    return null;
  }

  const wouldHaveCost = roundMoney(lq * smallerPricePerUnit);
  if (!Number.isFinite(wouldHaveCost)) return null;

  const youSave = roundMoney(wouldHaveCost - lp);
  if (!Number.isFinite(youSave)) return null;

  return {
    smallerQuantity: sq,
    smallerPrice: sp,
    largerQuantity: lq,
    largerPrice: lp,
    smallerPricePerUnit,
    largerPricePerUnit,
    wouldHaveCost,
    youSave,
    currency: input.currency,
  };
}

/** Multi-line copy/share text matching form labels and computed outputs. */
export function formatResultSummary(
  toolTitle: string,
  result: PriceQuantityResult | null,
  pageUrl?: string,
): string {
  if (!result) return '';

  const money = (value: number) => formatCurrencyValue(value, result.currency);
  const ppu = (value: number) => {
    const digits = Math.max(
      new Intl.NumberFormat('en-US', { style: 'currency', currency: result.currency })
        .resolvedOptions().maximumFractionDigits ?? 2,
      6,
    );
    return `${new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: result.currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: digits,
    }).format(value)} / unit`;
  };

  const lines = [
    `${toolTitle} | Omega Calculators`,
    `Currency: ${result.currency}`,
    `Smaller quantity: ${result.smallerQuantity}`,
    `Smaller price: ${money(result.smallerPrice)}`,
    `Smaller price / unit: ${ppu(result.smallerPricePerUnit)}`,
    `Larger quantity: ${result.largerQuantity}`,
    `Larger price: ${money(result.largerPrice)}`,
    `Larger price / unit: ${ppu(result.largerPricePerUnit)}`,
    `Would have cost: ${money(result.wouldHaveCost)}`,
    `You save: ${money(result.youSave)}`,
  ];

  const url = pageUrl?.trim();
  if (url) lines.push(url);

  return lines.join('\n');
}
