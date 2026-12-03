/**
 * Pure Pig Latin translation engine (client-side only).
 *
 * Default convention:
 * - Leading consonant cluster moves to the end + "ay"
 * - Initial "y" counts as a consonant; later "y" counts as a vowel boundary
 * - Vowel-starting words append vowelSuffix (way | yay | ay)
 * - URLs, emails, and digit-only tokens are left unchanged
 */

import {
  MAX_INPUT_CHARS,
  MODEL_NOTE,
  type PigLatinResult,
  type TextStatistics,
  type VowelSuffix,
} from './types';

const VOWELS_AEIOU = new Set(['a', 'e', 'i', 'o', 'u']);

export function isVowelChar(ch: string, indexInWord: number): boolean {
  const c = ch.toLowerCase();
  if (VOWELS_AEIOU.has(c)) return true;
  // Initial y → consonant; non-initial y → vowel-like boundary
  if (c === 'y' && indexInWord > 0) return true;
  return false;
}

/** Length of leading consonant cluster (0 if word starts with a vowel). */
export function findConsonantCluster(word: string): number {
  if (word.length === 0) return 0;
  let i = 0;
  while (i < word.length) {
    const ch = word[i]!;
    if (!/[A-Za-z]/.test(ch)) break;
    if (isVowelChar(ch, i)) break;
    i += 1;
  }
  return i;
}

/**
 * Apply casing of `original` onto `translated` (same letter length assumed
 * after Latin-letter transforms; suffix may add letters).
 */
export function restoreCapitalization(
  originalCore: string,
  translatedLower: string,
  preserve: boolean
): string {
  if (!preserve) return translatedLower.toLowerCase();
  if (originalCore.length === 0) return translatedLower;

  const letters = originalCore.replace(/[^A-Za-z]/g, '');
  if (letters.length === 0) return translatedLower;

  const allUpper = letters === letters.toUpperCase();
  const allLower = letters === letters.toLowerCase();
  if (allUpper) return translatedLower.toUpperCase();
  if (allLower) return translatedLower.toLowerCase();

  // Title-ish: first letter of original was upper
  if (/^[A-Z]/.test(originalCore) && letters.slice(1) === letters.slice(1).toLowerCase()) {
    return (
      translatedLower.charAt(0).toUpperCase() +
      translatedLower.slice(1).toLowerCase()
    );
  }

  // Mixed: capitalize first of result, rest lower (deterministic fallback)
  return (
    translatedLower.charAt(0).toUpperCase() +
    translatedLower.slice(1).toLowerCase()
  );
}

export function isProtectedToken(token: string): boolean {
  if (/^https?:\/\//i.test(token)) return true;
  if (/^www\./i.test(token)) return true;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(token)) return true;
  // digit / symbol-heavy tokens without letters
  if (!/[A-Za-z]/.test(token)) return true;
  return false;
}

/**
 * Translate a single alphabetic core (no surrounding punctuation).
 */
export function translateWordToPigLatin(
  word: string,
  vowelSuffix: VowelSuffix,
  preserveCapitalization: boolean
): string {
  if (word.length === 0) return word;
  if (!/[A-Za-z]/.test(word)) return word;

  const lower = word.toLowerCase();
  const clusterLen = findConsonantCluster(lower);

  let translatedLower: string;
  if (clusterLen === 0) {
    // Starts with vowel
    translatedLower = lower + vowelSuffix;
  } else if (clusterLen >= lower.length) {
    // No vowel boundary found (e.g. "rhythm" handled via y; pure consonant runs)
    // Fallback: move first letter + ay (predictable, no infinite loop)
    translatedLower = lower.slice(1) + lower[0]! + 'ay';
  } else {
    const cluster = lower.slice(0, clusterLen);
    const rest = lower.slice(clusterLen);
    translatedLower = rest + cluster + 'ay';
  }

  return restoreCapitalization(word, translatedLower, preserveCapitalization);
}

function stripEdgePunctuation(token: string): {
  lead: string;
  core: string;
  trail: string;
} {
  const leadMatch = token.match(/^[^A-Za-z0-9]+/);
  const trailMatch = token.match(/[^A-Za-z0-9]+$/);
  const lead = leadMatch?.[0] ?? '';
  const trail = trailMatch?.[0] ?? '';
  const core = token.slice(lead.length, token.length - trail.length);
  if (core === '' && lead.length + trail.length === token.length) {
    return { lead: token, core: '', trail: '' };
  }
  return { lead, core, trail };
}

function translateHyphenated(
  core: string,
  vowelSuffix: VowelSuffix,
  preserveCapitalization: boolean,
  splitHyphens: boolean
): string {
  if (!splitHyphens || !core.includes('-')) {
    return translateWordToPigLatin(core, vowelSuffix, preserveCapitalization);
  }
  return core
    .split('-')
    .map((part) =>
      /[A-Za-z]/.test(part)
        ? translateWordToPigLatin(part, vowelSuffix, preserveCapitalization)
        : part
    )
    .join('-');
}

/**
 * Translate one whitespace-delimited token, preserving edge punctuation when asked.
 */
export function translateToken(
  token: string,
  opts: {
    vowelSuffix: VowelSuffix;
    preserveCapitalization: boolean;
    preservePunctuation: boolean;
    splitHyphens: boolean;
  }
): string {
  if (token === '') return token;
  if (isProtectedToken(token)) return token;

  if (!opts.preservePunctuation) {
    // Keep letters/digits/apostrophe/hyphen only inside token
    const cleaned = token.replace(/[^A-Za-z0-9'-]/g, '');
    if (cleaned === '' || isProtectedToken(cleaned)) return cleaned;
    if (!/[A-Za-z]/.test(cleaned)) return cleaned;
    return translateHyphenated(
      cleaned,
      opts.vowelSuffix,
      opts.preserveCapitalization,
      opts.splitHyphens
    );
  }

  const { lead, core, trail } = stripEdgePunctuation(token);
  if (core === '') return token;
  if (isProtectedToken(core)) return token;

  // Apostrophes inside: treat as part of word letters for cluster scan
  // e.g. don't → on'tday (d cluster) — simple letter-only cluster on A-Za-z
  const translated = translateHyphenated(
    core,
    opts.vowelSuffix,
    opts.preserveCapitalization,
    opts.splitHyphens
  );
  return lead + translated + trail;
}

/**
 * Tokenize preserving all whitespace runs (spaces, tabs, newlines).
 */
export function tokenizeText(text: string): string[] {
  if (text === '') return [];
  return text.split(/(\s+)/);
}

export function translateTextToPigLatin(
  text: string,
  opts: {
    vowelSuffix: VowelSuffix;
    preserveCapitalization: boolean;
    preservePunctuation: boolean;
    splitHyphens: boolean;
  }
): string {
  if (text === '') return '';
  return tokenizeText(text)
    .map((part) => {
      if (/^\s+$/.test(part)) return part;
      return translateToken(part, opts);
    })
    .join('');
}

export function calculateTextStatistics(
  original: string,
  translated: string
): TextStatistics {
  const wordCount = (original.match(/[A-Za-z]+(?:['-][A-Za-z]+)*/g) || [])
    .length;
  const translatedWordCount = (
    translated.match(/[A-Za-z]+(?:['-][A-Za-z]+)*/g) || []
  ).length;
  return {
    wordCount,
    characterCount: original.length,
    characterCountNoSpaces: (original.match(/\S/g) || []).length,
    translatedWordCount,
    translatedCharacterCount: translated.length,
  };
}

export function calculatePigLatin(args: {
  text: string;
  vowelSuffix: VowelSuffix;
  preserveCapitalization: boolean;
  preservePunctuation: boolean;
  splitHyphens: boolean;
}): PigLatinResult {
  const truncatedRejected = args.text.length > MAX_INPUT_CHARS;
  if (truncatedRejected) {
    return {
      originalText: args.text,
      translatedText: '',
      stats: calculateTextStatistics('', ''),
      truncatedRejected: true,
      modelNote: MODEL_NOTE,
    };
  }

  const translatedText = translateTextToPigLatin(args.text, {
    vowelSuffix: args.vowelSuffix,
    preserveCapitalization: args.preserveCapitalization,
    preservePunctuation: args.preservePunctuation,
    splitHyphens: args.splitHyphens,
  });

  return {
    originalText: args.text,
    translatedText,
    stats: calculateTextStatistics(args.text, translatedText),
    truncatedRejected: false,
    modelNote: MODEL_NOTE,
  };
}

export function formatResultSummary(
  result: PigLatinResult,
  pageUrl: string
): string {
  return [
    'Pig Latin Translator',
    'Omega Calculators',
    '',
    'Original:',
    result.originalText,
    '',
    'Pig Latin:',
    result.translatedText,
    '',
    result.modelNote,
    '',
    pageUrl,
  ].join('\n');
}
