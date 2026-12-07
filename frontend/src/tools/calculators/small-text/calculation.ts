/**
 * Small Text Generator — pure Unicode engine (no React / HTTP / Mongo).
 */

import {
  SMALL_CAPS_MAP,
  SUBSCRIPT_MAP,
  SUPERSCRIPT_MAP,
} from './mappings';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type SmallTextResult,
} from './types';

const BASIC_LATIN_LETTER = /^[A-Za-z]$/;

function mapWith(
  text: string,
  lookup: (char: string) => string
): string {
  if (text === '') return '';
  return Array.from(text).map(lookup).join('');
}

export function convertToSmallCaps(text: string): string {
  return mapWith(text, (char) => {
    if (!BASIC_LATIN_LETTER.test(char)) return char;
    return SMALL_CAPS_MAP[char.toLowerCase()] ?? char;
  });
}

export function convertToSuperscript(text: string): string {
  return mapWith(text, (char) => SUPERSCRIPT_MAP[char] ?? char);
}

export function convertToSubscript(text: string): string {
  // Exact-key only: do not fold uppercase → lowercase (H2O must stay H₂O).
  return mapWith(text, (char) => SUBSCRIPT_MAP[char] ?? char);
}

export function convertAllStyles(text: string): {
  smallCaps: string;
  superscript: string;
  subscript: string;
} {
  return {
    smallCaps: convertToSmallCaps(text),
    superscript: convertToSuperscript(text),
    subscript: convertToSubscript(text),
  };
}

export function generateSmallTextResult(text: string): SmallTextResult {
  const styles = convertAllStyles(text);
  return {
    ...styles,
    summaryText: [
      'Small Text Generator',
      '',
      `Small capitals: ${styles.smallCaps}`,
      `Superscript: ${styles.superscript}`,
      `Subscript: ${styles.subscript}`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: SmallTextResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
