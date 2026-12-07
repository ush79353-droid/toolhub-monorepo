/**
 * Strikethrough Text Generator — pure Unicode engine (no React / HTTP / Mongo).
 */

import {
  DISCLAIMER,
  LONG_SOLIDUS,
  LONG_STROKE,
  MODEL_NOTE,
  SHORT_STROKE,
  type StrikethroughResult,
} from './types';

/** Grapheme clusters when Intl.Segmenter exists; else code points. */
export function segmentGraphemes(text: string): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter(undefined, {
      granularity: 'grapheme',
    });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

function isWhitespaceGrapheme(g: string): boolean {
  return /^\s+$/u.test(g);
}

/**
 * Apply a combining overlay after each non-whitespace grapheme.
 * Skips graphemes that already contain the same overlay (no duplicates).
 */
export function applyCombiningOverlay(
  text: string,
  overlay: string
): string {
  if (text === '') return '';
  return segmentGraphemes(text)
    .map((g) => {
      if (isWhitespaceGrapheme(g)) return g;
      if (g.includes(overlay)) return g;
      return g + overlay;
    })
    .join('');
}

export function convertToStrikethrough(text: string): string {
  return applyCombiningOverlay(text, LONG_STROKE);
}

export function convertToShortStroke(text: string): string {
  return applyCombiningOverlay(text, SHORT_STROKE);
}

export function convertToSolidusOverlay(text: string): string {
  return applyCombiningOverlay(text, LONG_SOLIDUS);
}

/**
 * Visual censor: keep the first letter/number of each word; mask the rest
 * of alphanumeric graphemes with █. Spaces and punctuation are preserved.
 * Not secure redaction.
 */
export function convertToCensoredText(text: string): string {
  if (text === '') return '';
  const graphemes = segmentGraphemes(text);
  let out = '';
  let keepNextLetter = true;

  for (const g of graphemes) {
    if (isWhitespaceGrapheme(g)) {
      out += g;
      keepNextLetter = true;
      continue;
    }

    const isAlnum = /[\p{L}\p{N}]/u.test(g);
    if (!isAlnum) {
      out += g;
      continue;
    }

    if (keepNextLetter) {
      out += g;
      keepNextLetter = false;
    } else {
      out += '█';
    }
  }

  return out;
}

export function generateStrikethroughResult(
  text: string
): StrikethroughResult {
  const strikethrough = convertToStrikethrough(text);
  const shortStroke = convertToShortStroke(text);
  const solidus = convertToSolidusOverlay(text);
  const censored = convertToCensoredText(text);
  return {
    strikethrough,
    shortStroke,
    solidus,
    censored,
    summaryText: [
      'Strikethrough Text Generator',
      '',
      `Strikethrough: ${strikethrough}`,
      `Censored: ${censored}`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: StrikethroughResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
