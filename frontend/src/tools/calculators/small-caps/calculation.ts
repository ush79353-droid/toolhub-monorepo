/**
 * Small Caps Generator — pure Unicode mapping engine (no React / HTTP / Mongo).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  SMALL_CAPS_ALPHABET,
  type SmallCapsResult,
} from './types';

const SMALL_CAPS_MAP: Readonly<Record<string, string>> = Object.fromEntries(
  SMALL_CAPS_ALPHABET.map((row) => [row.regular, row.smallCaps])
);

/** Basic Latin A–Z / a–z only — never blanket-lowercase other scripts. */
const BASIC_LATIN_LETTER = /^[A-Za-z]$/;

export function getSmallCapsCharacter(char: string): string {
  if (!BASIC_LATIN_LETTER.test(char)) return char;
  const key = char.toLowerCase();
  return SMALL_CAPS_MAP[key] ?? char;
}

/**
 * Convert basic Latin letters to Unicode small capitals.
 * Preserves whitespace, digits, punctuation, emoji, and unsupported scripts.
 * Iterates with Array.from for Unicode code points / surrogate pairs.
 */
export function convertToSmallCaps(text: string): string {
  if (text === '') return '';
  return Array.from(text).map(getSmallCapsCharacter).join('');
}

export function generateSmallCapsResult(text: string): SmallCapsResult {
  const output = convertToSmallCaps(text);
  return {
    output,
    summaryText: ['Small Caps Generator', '', output].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: SmallCapsResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
