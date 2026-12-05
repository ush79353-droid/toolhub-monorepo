import {
  DEFAULT_COUNTRY_ID,
  getCountryPayGapData,
} from '../gender-pay-gap/country-data';

export type PayFrequency = 'hourly' | 'weekly' | 'monthly' | 'annually';

export const PAY_FREQUENCY_OPTIONS: readonly {
  id: PayFrequency;
  label: string;
}[] = [
  { id: 'hourly', label: 'Hourly' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
  { id: 'annually', label: 'Annually' },
];

export const MODEL_NOTE =
  'Unadjusted gender pay gap GPG = (M − W) / M × 100 using the earnings you enter for the same pay period. Aggregate gaps are not proof of unequal pay for identical jobs. Country OECD figures are a separate reference series.';

export const DISCLAIMER =
  'Educational comparison only—not legal advice, equal-pay analysis, or a prediction of individual compensation.';

export const GUIDANCE_NOTE =
  'Choose a country (currency label + OECD reference), set the pay frequency, and enter average earnings for men and women in that same period. The calculator reports the unadjusted gap % and absolute difference.';

export interface PayGapInput {
  countryId: string;
  frequency: PayFrequency;
  menEarnings: string;
  womenEarnings: string;
}

export interface PayGapResult {
  countryId: string;
  countryName: string;
  currency: string;
  frequency: PayFrequency;
  frequencyLabel: string;
  menEarnings: number;
  womenEarnings: number;
  payGapPercent: number;
  absoluteDifference: number;
  interpretation: string;
  countryReferenceGap: number | null;
  countryReferenceYear: number | null;
  countryReferenceSource: string;
  modelNote: string;
  disclaimer: string;
}

export type PayGapFieldErrors = {
  form?: string;
  countryId?: string;
  frequency?: string;
  menEarnings?: string;
  womenEarnings?: string;
};

export function frequencyLabel(f: PayFrequency): string {
  return PAY_FREQUENCY_OPTIONS.find((o) => o.id === f)?.label ?? f;
}

export function createEmptyInput(): PayGapInput {
  return {
    countryId: DEFAULT_COUNTRY_ID,
    frequency: 'annually',
    menEarnings: '60000',
    womenEarnings: '51000',
  };
}

export function createBlankInput(): PayGapInput {
  return {
    countryId: DEFAULT_COUNTRY_ID,
    frequency: 'annually',
    menEarnings: '',
    womenEarnings: '',
  };
}

export function countryCurrency(countryId: string): string {
  return getCountryPayGapData(countryId)?.currency ?? 'USD';
}
