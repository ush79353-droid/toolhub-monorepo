import type { SupportedCurrency } from '@/tools/shared/currency';

export const TIP_PRESETS = [5, 10, 12, 15, 18, 20, 25, 30] as const;

export const TIP_CURRENCY_CODES = [
  'USD',
  'PKR',
  'EUR',
  'GBP',
  'INR',
  'AED',
  'SAR',
  'CAD',
  'AUD',
  'JPY',
] as const satisfies readonly SupportedCurrency[];

export interface StandardTipInput {
  price: string;
  tipPercent: string;
  currency: SupportedCurrency;
}

export interface SharedTipInput {
  price: string;
  tipPercent: string;
  people: string;
  currency: SupportedCurrency;
}

export interface StandardTipResult {
  currency: SupportedCurrency;
  price: number;
  tipPercent: number;
  tipAmount: number;
  total: number;
  priceFormatted: string;
  tipFormatted: string;
  totalFormatted: string;
  formulaBreakdown: string;
  summaryText: string;
}

export interface SharedTipResult {
  currency: SupportedCurrency;
  price: number;
  tipPercent: number;
  people: number;
  totalTip: number;
  totalBill: number;
  billPerPerson: number;
  tipPerPerson: number;
  totalPerPerson: number;
  /** Last person’s total after rounding adjustment (may differ by 1 minor unit). */
  lastPersonTotal: number;
  sharesSum: number;
  priceFormatted: string;
  totalTipFormatted: string;
  totalBillFormatted: string;
  billPerPersonFormatted: string;
  tipPerPersonFormatted: string;
  totalPerPersonFormatted: string;
  lastPersonTotalFormatted: string;
  formulaBreakdown: string;
  summaryText: string;
}

export type TipFieldErrors = {
  form?: string;
  price?: string;
  tipPercent?: string;
  people?: string;
};

export const MODEL_NOTE =
  'Tip = price × (tip% / 100). Total = price + tip. Shared: divide tip and bill by people; money rounds to the currency’s fraction digits, with a last-person adjustment so shares sum to the rounded total bill.';

export const DISCLAIMER =
  'Educational tipping guide—local customs vary by country, city, and establishment. Not financial or tax advice.';

export const GUIDANCE_NOTE =
  'The Tip Calculator calculates tip amounts for various percentages of the cost of the service, and also provides a total amount that includes the tip. In the U.S., a tip of 15% of the before-tax meal price is typically expected.';

export const SHARED_GUIDANCE =
  'The Shared Bill Tip Calculator considers the cost of the service, number of people, and chosen tip percentage to calculate the tip per person, as well as the total cost per person.';

export function createDefaultStandard(): StandardTipInput {
  return { price: '55', tipPercent: '15', currency: 'USD' };
}

export function createBlankStandard(): StandardTipInput {
  return { price: '', tipPercent: '15', currency: 'USD' };
}

export function createDefaultShared(): SharedTipInput {
  return { price: '55', tipPercent: '15', people: '1', currency: 'USD' };
}

export function createBlankShared(): SharedTipInput {
  return { price: '', tipPercent: '15', people: '', currency: 'USD' };
}
