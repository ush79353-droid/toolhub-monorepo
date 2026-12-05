import {
  DEFAULT_COUNTRY_ID,
  getCountryPayGapData,
} from './country-data';

export type GenderSelection = 'women' | 'men';

export const MODEL_NOTE =
  'Illustrative comparison using an unadjusted OECD-style gender wage gap (share of men’s median earnings). Population statistics are not proof that two individuals in the same job are paid differently.';

export const DISCLAIMER =
  'Educational tool only—not legal advice, equal-pay analysis, or a prediction of your personal compensation.';

export const GUIDANCE_NOTE =
  'Pick a country to load its latest OECD gap %, enter your salary, and choose whether that salary is yours as a woman or a man. Editing the % marks it as a manual override. Country changes the currency label only—no automatic FX conversion.';

export interface GenderPayGapInput {
  countryId: string;
  payGap: string;
  /** True when the user edited the % away from the country default. */
  payGapManual: boolean;
  gender: GenderSelection;
  salary: string;
}

export interface GenderPayGapResult {
  countryId: string;
  countryName: string;
  currency: string;
  reportingYear: number | null;
  sourceName: string;
  sourceUrl: string;
  payGapPercent: number;
  payGapManual: boolean;
  gender: GenderSelection;
  enteredSalary: number;
  equivalentSalary: number;
  absoluteDifference: number;
  /** Direction label for the equivalent salary. */
  equivalentLabel: string;
  interpretation: string;
  modelNote: string;
  disclaimer: string;
}

export type GenderPayGapFieldErrors = {
  form?: string;
  countryId?: string;
  payGap?: string;
  salary?: string;
};

export function countryDefaultPayGap(countryId: string): string {
  const row = getCountryPayGapData(countryId);
  if (row?.gapPercent == null) return '';
  return String(row.gapPercent);
}

export function createEmptyInput(): GenderPayGapInput {
  return {
    countryId: DEFAULT_COUNTRY_ID,
    payGap: countryDefaultPayGap(DEFAULT_COUNTRY_ID),
    payGapManual: false,
    gender: 'women',
    salary: '60000',
  };
}

export function createBlankInput(): GenderPayGapInput {
  return {
    countryId: DEFAULT_COUNTRY_ID,
    payGap: countryDefaultPayGap(DEFAULT_COUNTRY_ID),
    payGapManual: false,
    gender: 'women',
    salary: '',
  };
}
