/**
 * Dollars in Words Converter — amount → English words (denomination labels only; No FX).
 */

export type CurrencyCode =
  | 'USD'
  | 'EUR'
  | 'GBP'
  | 'CAD'
  | 'AUD'
  | 'PKR'
  | 'INR'
  | 'AED'
  | 'SAR'
  | 'JPY'
  | 'CNY';

export type LetterCase = 'lowercase' | 'uppercase';
export type OutputFormat = 'standard' | 'check' | 'fractional';
export type NumberingSystem = 'international' | 'southAsian';

export interface CurrencyMeta {
  code: CurrencyCode;
  name: string;
  /** Minor-unit decimal places (0 for JPY). */
  decimals: number;
  majorSingular: string;
  majorPlural: string;
  minorSingular: string;
  minorPlural: string;
  /** Show South Asian numbering option */
  supportsSouthAsian: boolean;
  /** Fractional cents /100 style is meaningful */
  supportsFractional: boolean;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyMeta> = {
  USD: {
    code: 'USD',
    name: 'US Dollar',
    decimals: 2,
    majorSingular: 'dollar',
    majorPlural: 'dollars',
    minorSingular: 'cent',
    minorPlural: 'cents',
    supportsSouthAsian: false,
    supportsFractional: true,
  },
  EUR: {
    code: 'EUR',
    name: 'Euro',
    decimals: 2,
    majorSingular: 'euro',
    majorPlural: 'euros',
    minorSingular: 'cent',
    minorPlural: 'cents',
    supportsSouthAsian: false,
    supportsFractional: true,
  },
  GBP: {
    code: 'GBP',
    name: 'British Pound',
    decimals: 2,
    majorSingular: 'pound',
    majorPlural: 'pounds',
    minorSingular: 'penny',
    minorPlural: 'pence',
    supportsSouthAsian: false,
    supportsFractional: true,
  },
  CAD: {
    code: 'CAD',
    name: 'Canadian Dollar',
    decimals: 2,
    majorSingular: 'dollar',
    majorPlural: 'dollars',
    minorSingular: 'cent',
    minorPlural: 'cents',
    supportsSouthAsian: false,
    supportsFractional: true,
  },
  AUD: {
    code: 'AUD',
    name: 'Australian Dollar',
    decimals: 2,
    majorSingular: 'dollar',
    majorPlural: 'dollars',
    minorSingular: 'cent',
    minorPlural: 'cents',
    supportsSouthAsian: false,
    supportsFractional: true,
  },
  PKR: {
    code: 'PKR',
    name: 'Pakistani Rupee',
    decimals: 2,
    majorSingular: 'rupee',
    majorPlural: 'rupees',
    minorSingular: 'paisa',
    minorPlural: 'paisas',
    supportsSouthAsian: true,
    supportsFractional: true,
  },
  INR: {
    code: 'INR',
    name: 'Indian Rupee',
    decimals: 2,
    majorSingular: 'rupee',
    majorPlural: 'rupees',
    minorSingular: 'paisa',
    minorPlural: 'paise',
    supportsSouthAsian: true,
    supportsFractional: true,
  },
  AED: {
    code: 'AED',
    name: 'UAE Dirham',
    decimals: 2,
    majorSingular: 'dirham',
    majorPlural: 'dirhams',
    minorSingular: 'fils',
    minorPlural: 'fils',
    supportsSouthAsian: false,
    supportsFractional: true,
  },
  SAR: {
    code: 'SAR',
    name: 'Saudi Riyal',
    decimals: 2,
    majorSingular: 'riyal',
    majorPlural: 'riyals',
    minorSingular: 'halala',
    minorPlural: 'halalas',
    supportsSouthAsian: false,
    supportsFractional: true,
  },
  JPY: {
    code: 'JPY',
    name: 'Japanese Yen',
    decimals: 0,
    majorSingular: 'yen',
    majorPlural: 'yen',
    minorSingular: '',
    minorPlural: '',
    supportsSouthAsian: false,
    supportsFractional: false,
  },
  CNY: {
    code: 'CNY',
    name: 'Chinese Yuan',
    decimals: 2,
    majorSingular: 'yuan',
    majorPlural: 'yuan',
    minorSingular: 'fen',
    minorPlural: 'fen',
    supportsSouthAsian: false,
    supportsFractional: true,
  },
};

export const CURRENCY_CODES = Object.keys(CURRENCIES) as CurrencyCode[];

export const LETTER_CASE_LABELS: Record<LetterCase, string> = {
  lowercase: 'lowercase',
  uppercase: 'UPPERCASE',
};

export const OUTPUT_FORMAT_LABELS: Record<OutputFormat, string> = {
  standard: 'Standard words',
  check: 'Check-writing format',
  fractional: 'Fractional cents format',
};

export const NUMBERING_LABELS: Record<NumberingSystem, string> = {
  international: 'International',
  southAsian: 'South Asian',
};

export interface DollarsInWordsInput {
  amount: string;
  currency: CurrencyCode;
  letterCase: LetterCase;
  format: OutputFormat;
  numbering: NumberingSystem;
  /** When true and excess decimals present, round half-up instead of rejecting */
  allowRound: boolean;
}

export interface ParsedAmount {
  negative: boolean;
  major: bigint;
  minor: number;
  decimals: number;
  display: string;
}

export interface DollarsInWordsResult {
  currency: CurrencyCode;
  currencyName: string;
  formattedAmount: string;
  words: string;
  wordsRawLower: string;
  format: OutputFormat;
  letterCase: LetterCase;
  numbering: NumberingSystem;
  major: string;
  minor: string;
  explanation: string;
  warnings: string[];
}

export type DollarsInWordsFieldErrors = {
  form?: string;
  amount?: string;
  currency?: string;
  format?: string;
};

export function createEmptyInput(): DollarsInWordsInput {
  return {
    amount: '',
    currency: 'USD',
    letterCase: 'lowercase',
    format: 'standard',
    numbering: 'international',
    allowRound: false,
  };
}

export function createBlankInput(): DollarsInWordsInput {
  return createEmptyInput();
}
