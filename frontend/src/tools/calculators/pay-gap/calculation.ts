import { getCountryPayGapData } from '../gender-pay-gap/country-data';
import {
  DISCLAIMER,
  MODEL_NOTE,
  frequencyLabel,
  type PayFrequency,
  type PayGapResult,
} from './types';

/**
 * Unadjusted gender pay gap (% of men’s earnings):
 * GPG = (M − W) / M × 100
 */
export function calculateGenderPayGapPercent(
  menEarnings: number,
  womenEarnings: number
): number {
  if (!(menEarnings > 0)) throw new Error('Men’s earnings must be positive');
  if (!(womenEarnings >= 0) || !Number.isFinite(womenEarnings)) {
    throw new Error('Invalid women’s earnings');
  }
  return ((menEarnings - womenEarnings) / menEarnings) * 100;
}

export function calculateSalaryDifference(
  menEarnings: number,
  womenEarnings: number
): number {
  return menEarnings - womenEarnings;
}

export function formatMoney(amount: number, currency: string): string {
  if (!Number.isFinite(amount)) return '—';
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
      minimumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${Math.round(amount * 100) / 100} ${currency}`;
  }
}

export function interpretPayGap(gapPercent: number): string {
  if (gapPercent === 0) {
    return 'Average earnings are equal for the amounts entered.';
  }
  if (gapPercent > 0) {
    return `Women’s average earnings are ${gapPercent.toFixed(2)}% lower than men’s for the amounts entered.`;
  }
  return `Women’s average earnings are ${Math.abs(gapPercent).toFixed(2)}% higher than men’s for the amounts entered.`;
}

export function generatePayGapResult(params: {
  countryId: string;
  frequency: PayFrequency;
  menEarnings: number;
  womenEarnings: number;
}): PayGapResult {
  const country = getCountryPayGapData(params.countryId);
  if (!country) throw new Error('Unknown country');

  const payGapPercent = calculateGenderPayGapPercent(
    params.menEarnings,
    params.womenEarnings
  );
  if (!Number.isFinite(payGapPercent)) {
    throw new Error('Invalid pay gap');
  }

  const absoluteDifference = calculateSalaryDifference(
    params.menEarnings,
    params.womenEarnings
  );
  const freq = frequencyLabel(params.frequency);

  return {
    countryId: country.id,
    countryName: country.name,
    currency: country.currency,
    frequency: params.frequency,
    frequencyLabel: freq,
    menEarnings: params.menEarnings,
    womenEarnings: params.womenEarnings,
    payGapPercent,
    absoluteDifference,
    interpretation: interpretPayGap(payGapPercent),
    countryReferenceGap: country.gapPercent,
    countryReferenceYear: country.year,
    countryReferenceSource: country.source,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: PayGapResult,
  pageUrl: string
): string {
  const ref =
    result.countryReferenceGap != null
      ? `OECD reference gap: ${result.countryReferenceGap}% (${result.countryReferenceYear ?? 'n/a'})`
      : 'OECD reference gap: unavailable';
  return [
    'Pay Gap Calculator',
    `Country: ${result.countryName}`,
    `Frequency: ${result.frequencyLabel}`,
    `Men’s average: ${formatMoney(result.menEarnings, result.currency)}`,
    `Women’s average: ${formatMoney(result.womenEarnings, result.currency)}`,
    `Gender pay gap: ${result.payGapPercent.toFixed(2)}%`,
    `Difference (M − W): ${formatMoney(result.absoluteDifference, result.currency)}`,
    result.interpretation,
    ref,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
