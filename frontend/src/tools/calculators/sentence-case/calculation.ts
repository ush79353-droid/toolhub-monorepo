/**
 * Sentence Case Converter — pure engine (no React / HTTP / Mongo).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  modeLabel,
  type SentenceCaseResult,
} from './types';

/** Common English abbreviations that should not end a sentence. */
const TITLE_ABBREVIATIONS = new Set([
  'mr',
  'mrs',
  'ms',
  'dr',
  'prof',
  'sr',
  'jr',
  'st',
  'mt',
  'ft',
  'gen',
  'col',
  'lt',
  'sgt',
  'capt',
  'cmdr',
  'rev',
  'hon',
]);

const LATIN_ABBREVIATIONS = new Set([
  'eg',
  'ie',
  'etc',
  'vs',
  'viz',
  'cf',
  'al',
  'approx',
]);

function isLetter(char: string): boolean {
  return /\p{L}/u.test(char);
}

function isClosingWrapper(char: string): boolean {
  return /["'”’)\]\}»]/u.test(char);
}

/** Word letters immediately before `index` (exclusive), lowercased. */
function precedingWord(chars: string[], index: number): string {
  let end = index - 1;
  while (end >= 0 && isClosingWrapper(chars[end]!)) end -= 1;
  let start = end;
  while (start >= 0 && isLetter(chars[start]!)) start -= 1;
  return chars
    .slice(start + 1, end + 1)
    .join('')
    .toLowerCase();
}

/**
 * True when the `.` at `index` looks like an abbreviation terminator
 * (Mr., Dr., e.g., U.S., single initials).
 */
export function isAbbreviationPeriod(
  chars: string[],
  index: number
): boolean {
  if (chars[index] !== '.') return false;

  const word = precedingWord(chars, index);
  if (!word) return false;

  if (TITLE_ABBREVIATIONS.has(word) || LATIN_ABBREVIATIONS.has(word)) {
    return true;
  }

  // Single-letter initials: "U." in "U.S." or "A. B. Smith"
  if (word.length === 1) return true;

  // "e.g" / "i.e" style: previous char before word may be another letter+dot
  // Already covered when word is "g" after "e." — single letter returns true.
  return false;
}

/** Capitalize only the first alphabetical character; lowercase the rest. */
export function capitalizeFirstLetterOnly(input: string): string {
  const chars = Array.from(input);
  let done = false;
  let out = '';
  for (const char of chars) {
    if (!done && isLetter(char)) {
      out += char.toUpperCase();
      done = true;
    } else if (isLetter(char)) {
      out += char.toLowerCase();
    } else {
      out += char;
    }
  }
  return out;
}

/**
 * Capitalize the first letter of every sentence after . ! ? (and new paragraphs).
 * Skips common abbreviations and single-letter initials ending in `.`.
 */
export function capitalizeEverySentence(input: string): string {
  const chars = Array.from(input);
  let capitalizeNext = true;
  let out = '';

  for (let i = 0; i < chars.length; i += 1) {
    const char = chars[i]!;

    if (capitalizeNext && isLetter(char)) {
      out += char.toUpperCase();
      capitalizeNext = false;
      continue;
    }

    if (isLetter(char)) {
      out += char.toLowerCase();
    } else {
      out += char;
    }

    if (char === '.' || char === '!' || char === '?') {
      if (char === '.' && isAbbreviationPeriod(chars, i)) {
        continue;
      }
      // Allow closing quotes/parens before the next sentence starts.
      let j = i + 1;
      while (j < chars.length && isClosingWrapper(chars[j]!)) j += 1;
      capitalizeNext = true;
      continue;
    }

    // New paragraph / line break starts a sentence when enabled.
    if (char === '\n' || char === '\r') {
      capitalizeNext = true;
    }
  }

  return out;
}

export function convertToSentenceCase(
  text: string,
  capitalizeEverySentenceMode: boolean
): string {
  if (text === '') return '';
  return capitalizeEverySentenceMode
    ? capitalizeEverySentence(text)
    : capitalizeFirstLetterOnly(text);
}

export function generateSentenceCaseResult(
  text: string,
  capitalizeEverySentenceMode: boolean
): SentenceCaseResult {
  const output = convertToSentenceCase(text, capitalizeEverySentenceMode);
  const label = modeLabel(capitalizeEverySentenceMode);
  return {
    output,
    modeLabel: label,
    summaryText: [
      'Sentence Case Converter',
      `Mode: ${label}`,
      '',
      output,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: SentenceCaseResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
