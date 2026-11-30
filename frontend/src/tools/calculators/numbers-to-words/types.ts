/**
 * Numbers to Words Converter — linguistic conversion (not FX).
 */

export type ConversionMode = 'words' | 'check';
export type LetterCase =
  | 'lowercase'
  | 'uppercase'
  | 'sentence'
  | 'title';
export type EnglishVariant = 'american' | 'british';
export type NumberingSystem = 'international' | 'indian';
export type DecimalMode = 'digit' | 'fractional';
export type CheckMinorStyle = 'fraction' | 'words';

export type CurrencyCode =
  | 'USD'
  | 'GBP'
  | 'EUR'
  | 'PKR'
  | 'INR'
  | 'CAD'
  | 'AUD';

export interface CurrencyMeta {
  code: CurrencyCode;
  label: string;
  decimals: number;
  majorSingular: string;
  majorPlural: string;
  minorSingular: string;
  minorPlural: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyMeta> = {
  USD: {
    code: 'USD',
    label: 'USD — United States Dollar',
    decimals: 2,
    majorSingular: 'dollar',
    majorPlural: 'dollars',
    minorSingular: 'cent',
    minorPlural: 'cents',
  },
  GBP: {
    code: 'GBP',
    label: 'GBP — Pound Sterling',
    decimals: 2,
    majorSingular: 'pound',
    majorPlural: 'pounds',
    minorSingular: 'penny',
    minorPlural: 'pence',
  },
  EUR: {
    code: 'EUR',
    label: 'EUR — Euro',
    decimals: 2,
    majorSingular: 'euro',
    majorPlural: 'euros',
    minorSingular: 'cent',
    minorPlural: 'cents',
  },
  PKR: {
    code: 'PKR',
    label: 'PKR — Pakistani Rupee',
    decimals: 2,
    majorSingular: 'rupee',
    majorPlural: 'rupees',
    minorSingular: 'paisa',
    minorPlural: 'paisas',
  },
  INR: {
    code: 'INR',
    label: 'INR — Indian Rupee',
    decimals: 2,
    majorSingular: 'rupee',
    majorPlural: 'rupees',
    minorSingular: 'paisa',
    minorPlural: 'paise',
  },
  CAD: {
    code: 'CAD',
    label: 'CAD — Canadian Dollar',
    decimals: 2,
    majorSingular: 'dollar',
    majorPlural: 'dollars',
    minorSingular: 'cent',
    minorPlural: 'cents',
  },
  AUD: {
    code: 'AUD',
    label: 'AUD — Australian Dollar',
    decimals: 2,
    majorSingular: 'dollar',
    majorPlural: 'dollars',
    minorSingular: 'cent',
    minorPlural: 'cents',
  },
};

export const MODE_LABELS: Record<ConversionMode, string> = {
  words: 'Words',
  check: 'Check writing',
};

export const CASE_LABELS: Record<LetterCase, string> = {
  lowercase: 'lowercase',
  uppercase: 'UPPERCASE',
  sentence: 'Sentence case',
  title: 'Title Case',
};

export const ENGLISH_LABELS: Record<EnglishVariant, string> = {
  american: 'American English',
  british: 'British English',
};

export const NUMBERING_LABELS: Record<NumberingSystem, string> = {
  international: 'International',
  indian: 'Indian',
};

export const DECIMAL_MODE_LABELS: Record<DecimalMode, string> = {
  digit: 'Digit by digit',
  fractional: 'Fractional place value',
};

export interface NumbersToWordsInput {
  raw: string;
  mode: ConversionMode;
  letterCase: LetterCase;
  english: EnglishVariant;
  numbering: NumberingSystem;
  decimalMode: DecimalMode;
  hyphenate: boolean;
  currency: CurrencyCode;
  checkMinorStyle: CheckMinorStyle;
  showAdvanced: boolean;
}

export interface NumbersToWordsResult {
  words: string;
  groupedDisplay: string;
  mode: ConversionMode;
  numbering: NumberingSystem;
  english: EnglishVariant;
  letterCase: LetterCase;
  negative: boolean;
  integerPart: string;
  decimalPart: string | null;
  checkPreview: string | null;
}

export type NumbersToWordsFieldErrors = Partial<
  Record<string, string> & { form?: string }
>;

export function createEmptyInput(): NumbersToWordsInput {
  return {
    raw: '1234567.89',
    mode: 'words',
    letterCase: 'lowercase',
    english: 'american',
    numbering: 'international',
    decimalMode: 'digit',
    hyphenate: true,
    currency: 'USD',
    checkMinorStyle: 'fraction',
    showAdvanced: false,
  };
}

export function createBlankInput(): NumbersToWordsInput {
  return { ...createEmptyInput(), raw: '' };
}

export const EXAMPLE_INPUTS = [
  '123',
  '1000',
  '12345',
  '1000000',
  '123.45',
  '1234567.89',
  '-125',
  '1000000000',
] as const;
