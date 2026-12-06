export const BIMS_FIELDS = [
  'wordsRepeated',
  'yearOrientation',
  'monthOrientation',
  'dayOfWeekOrientation',
  'recallSock',
  'recallBlue',
  'recallBed',
] as const;

export type BimsField = (typeof BIMS_FIELDS)[number];

export type WordsRepeatedScore = 0 | 1 | 2 | 3;
export type YearOrientationScore = 0 | 1 | 2 | 3;
export type MonthOrientationScore = 0 | 1 | 2;
export type DayOfWeekScore = 0 | 1;
export type RecallScore = 0 | 1 | 2;

export interface BimsInput {
  wordsRepeated: WordsRepeatedScore | null;
  yearOrientation: YearOrientationScore | null;
  monthOrientation: MonthOrientationScore | null;
  dayOfWeekOrientation: DayOfWeekScore | null;
  recallSock: RecallScore | null;
  recallBlue: RecallScore | null;
  recallBed: RecallScore | null;
}

export type BimsBand = 'severe' | 'moderate' | 'intact';

export interface BimsResult {
  total: number;
  totalDisplay: string;
  band: BimsBand;
  bandLabel: string;
  interpretationSentence: string;
  disclaimer: string;
}

export type BimsFieldErrors = {
  form?: string;
};

export function createDefaultInput(): BimsInput {
  return {
    wordsRepeated: null,
    yearOrientation: null,
    monthOrientation: null,
    dayOfWeekOrientation: null,
    recallSock: null,
    recallBlue: null,
    recallBed: null,
  };
}

export function createEmptyInput(): BimsInput {
  return createDefaultInput();
}

export function inputsEqual(a: BimsInput, b: BimsInput): boolean {
  return BIMS_FIELDS.every((key) => a[key] === b[key]);
}