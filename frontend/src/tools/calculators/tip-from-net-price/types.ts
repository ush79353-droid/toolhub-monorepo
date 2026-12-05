import type { SupportedCurrency } from '@/tools/shared/currency';

export type PriceSource = 'net' | 'gross';

export const MODEL_NOTE =
  'Tip = net price × tip%. Gross = net × (1 + tax/100). Total = gross + tip. Tax is never included in the tip base.';

export const DISCLAIMER =
  'Planning aid for tipping conventions. Local customs vary; this is not legal or tax advice.';

export const GUIDANCE_NOTE =
  'Enter net or gross price plus tax and tip %. Editing net recalculates gross (and vice versa). Tip always uses net price.';

export const DEFAULT_CURRENCY: SupportedCurrency = 'USD';

export interface TipFromNetInput {
  netPrice: string;
  grossPrice: string;
  taxPercent: string;
  tipPercent: string;
  currency: SupportedCurrency;
  /** Last price field the user edited — drives tax-change recalculation. */
  priceSource: PriceSource;
}

export interface TipFromNetResult {
  netPrice: number;
  grossPrice: number;
  taxPercent: number;
  tipPercent: number;
  tipAmount: number;
  total: number;
  currency: SupportedCurrency;
  netFormatted: string;
  grossFormatted: string;
  tipFormatted: string;
  totalFormatted: string;
  modelNote: string;
  disclaimer: string;
}

export type TipFromNetFieldErrors = {
  form?: string;
  netPrice?: string;
  grossPrice?: string;
  taxPercent?: string;
  tipPercent?: string;
};

export function createEmptyInput(): TipFromNetInput {
  return {
    netPrice: '50',
    grossPrice: '60',
    taxPercent: '20',
    tipPercent: '15',
    currency: DEFAULT_CURRENCY,
    priceSource: 'net',
  };
}

export function createBlankInput(): TipFromNetInput {
  return {
    netPrice: '',
    grossPrice: '',
    taxPercent: '',
    tipPercent: '',
    currency: DEFAULT_CURRENCY,
    priceSource: 'net',
  };
}
