/**
 * Reverse Text Generator — client-side string transforms (privacy: no text API).
 */

export type ReverseMode =
  | 'entire'
  | 'wordOrder'
  | 'lettersInWords'
  | 'lineOrder'
  | 'eachLine'
  | 'sentenceOrder'
  | 'digits'
  | 'mirror';

export const MODE_LABELS: Record<ReverseMode, string> = {
  entire: 'Reverse entire text',
  wordOrder: 'Reverse word order',
  lettersInWords: 'Reverse letters in each word',
  lineOrder: 'Reverse line order',
  eachLine: 'Reverse each line',
  sentenceOrder: 'Reverse sentence order',
  digits: 'Reverse digits',
  mirror: 'Mirror-style text (limited)',
};

export interface ReverseTextInput {
  text: string;
  mode: ReverseMode;
  showPalindrome: boolean;
  ignoreCase: boolean;
  ignoreSpaces: boolean;
  ignorePunctuation: boolean;
  normalizeUnicode: boolean;
}

export interface TextStats {
  codeUnits: number;
  codePoints: number;
  graphemes: number;
  words: number;
  lines: number;
  sentences: number;
  nonWhitespace: number;
}

export type PalindromeVerdict =
  | 'empty'
  | 'palindrome'
  | 'not_palindrome';

export interface ReverseTextResult {
  mode: ReverseMode;
  output: string;
  stats: TextStats;
  palindrome: PalindromeVerdict | null;
  palindromeNormalized: string | null;
  mirrorUnsupported: string[];
}

export type ReverseTextFieldErrors = Partial<
  Record<string, string> & { form?: string }
>;

export function createEmptyInput(): ReverseTextInput {
  return {
    text: '',
    mode: 'entire',
    showPalindrome: true,
    ignoreCase: true,
    ignoreSpaces: true,
    ignorePunctuation: true,
    normalizeUnicode: true,
  };
}

export function createBlankInput(): ReverseTextInput {
  return createEmptyInput();
}

export const EXAMPLE_PRESETS = [
  {
    id: 'ex1',
    label: 'Calculator',
    text: 'Calculator',
    mode: 'entire' as const,
  },
  {
    id: 'ex2',
    label: 'I love Omega…',
    text: 'I love Omega Calculators',
    mode: 'entire' as const,
  },
  {
    id: 'ex3',
    label: 'Word order',
    text: 'Learn something new today',
    mode: 'wordOrder' as const,
  },
  {
    id: 'ex4',
    label: 'Each word',
    text: 'Hello World',
    mode: 'lettersInWords' as const,
  },
  {
    id: 'ex5',
    label: 'Palindrome',
    text: 'Never odd or even',
    mode: 'entire' as const,
  },
  {
    id: 'ex6',
    label: 'Digits',
    text: '123456789',
    mode: 'digits' as const,
  },
] as const;
