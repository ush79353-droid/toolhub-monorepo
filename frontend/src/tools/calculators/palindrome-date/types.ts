/**
 * Palindrome Date Finder — format-dependent digit palindromes on real calendar dates.
 */

export type DateFormat = 'DD-MM-YYYY' | 'MM-DD-YYYY' | 'YYYY-MM-DD';
export type YearFormat = 'FOUR_DIGIT' | 'TWO_DIGIT';

export const DATE_FORMAT_OPTIONS: readonly {
  value: DateFormat;
  label: string;
  example: string;
}[] = [
  {
    value: 'DD-MM-YYYY',
    label: 'Day-Month-Year (DD-MM-YYYY)',
    example: '02-12-2021 → 02122021',
  },
  {
    value: 'MM-DD-YYYY',
    label: 'Month-Day-Year (MM-DD-YYYY)',
    example: '12-02-2021 → 12022021',
  },
  {
    value: 'YYYY-MM-DD',
    label: 'Year-Month-Day (YYYY-MM-DD)',
    example: '2021-12-02 → 20211202',
  },
];

export const YEAR_FORMAT_OPTIONS: readonly {
  value: YearFormat;
  label: string;
  hint: string;
}[] = [
  {
    value: 'FOUR_DIGIT',
    label: '4-digit year',
    hint: 'Uses the full calendar year (e.g. 2021).',
  },
  {
    value: 'TWO_DIGIT',
    label: '2-digit year',
    hint: 'Uses year % 100 only (e.g. 2021 → 21). Century comes from the real calendar date.',
  },
];

export const MODEL_NOTE =
  'A date is a palindrome only in the selected written form: separators are stripped, then digits must equal their reverse. The same calendar day can match in one format and miss in another. Two-digit year mode uses the last two digits of the actual year (year % 100); it does not invent a century. Only real Gregorian calendar dates are kept.';

export const DISCLAIMER =
  'Educational calendar novelty tool—not a cultural calendar authority or event planner.';

export const FUN_FACTS: readonly string[] = [
  'Palindrome dates are format-dependent: 12-02-2021 works in DD-MM-YYYY and MM-DD-YYYY digit strings, while 2021-12-02 is the YYYY-MM-DD form of a different day.',
  'With four-digit years, DD-MM-YYYY palindromes force the year to be the reverse of the day-month digits—so candidates are sparse.',
  'Two-digit year mode shortens the digit string (6 digits), which changes which months/days can ever match.',
  'Mathematical palindromes (like 12321) are not the same as date palindromes unless that digit string is also a valid formatted date.',
];

/** Soft cap for on-screen table rows; full count and navigation still use every match. */
export const RESULT_LIST_LIMIT = 50;

export interface PalindromeDateInput {
  startDate: string;
  endDate: string;
  dateFormat: DateFormat;
  yearFormat: YearFormat;
  showDigitString: boolean;
  preferencesOpen: boolean;
  funFactOpen: boolean;
}

export interface PalindromeMatch {
  iso: string;
  label: string;
  formattedDate: string;
  palindromeString: string;
}

export interface PalindromeDateResult {
  matches: PalindromeMatch[];
  totalCount: number;
  startDate: string;
  endDate: string;
  startLabel: string;
  endLabel: string;
  dateFormat: DateFormat;
  yearFormat: YearFormat;
  primaryLabel: string;
  secondaryLines: string[];
  modelNote: string;
  disclaimer: string;
  digitPatternHint: string;
}

export type PalindromeDateFieldErrors = {
  form?: string;
  startDate?: string;
  endDate?: string;
};

export function localTodayIso(): string {
  const n = new Date();
  const y = n.getFullYear();
  const m = String(n.getMonth() + 1).padStart(2, '0');
  const d = String(n.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(
  today: string = localTodayIso()
): PalindromeDateInput {
  const y = today.slice(0, 4);
  return {
    startDate: `${y}-01-01`,
    endDate: `${y}-12-31`,
    dateFormat: 'DD-MM-YYYY',
    yearFormat: 'FOUR_DIGIT',
    showDigitString: true,
    preferencesOpen: true,
    funFactOpen: true,
  };
}

export function createBlankInput(): PalindromeDateInput {
  return {
    startDate: '',
    endDate: '',
    dateFormat: 'DD-MM-YYYY',
    yearFormat: 'FOUR_DIGIT',
    showDigitString: true,
    preferencesOpen: true,
    funFactOpen: true,
  };
}
