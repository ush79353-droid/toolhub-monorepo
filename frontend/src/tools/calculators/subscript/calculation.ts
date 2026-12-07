/**
 * Subscript Generator — pure Unicode engine (no React / HTTP / Mongo).
 */

import {
  SUBSCRIPT_ALREADY,
  SUBSCRIPT_MAP,
  SUPERSCRIPT_ALREADY,
  SUPERSCRIPT_MAP,
} from './mappings';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type SubscriptGeneratorResult,
} from './types';

function mapWith(
  text: string,
  lookup: (char: string) => string
): string {
  if (text === '') return '';
  return Array.from(text).map(lookup).join('');
}

/** Exact-key subscript; already-subscripted chars left alone; no uppercase fold. */
export function convertToSubscript(text: string): string {
  return mapWith(text, (char) => {
    if (SUBSCRIPT_ALREADY.has(char)) return char;
    return SUBSCRIPT_MAP[char] ?? char;
  });
}

export function convertToSuperscript(text: string): string {
  return mapWith(text, (char) => {
    if (SUPERSCRIPT_ALREADY.has(char)) return char;
    return SUPERSCRIPT_MAP[char] ?? char;
  });
}

export function generateSubscriptResult(
  subscriptText: string,
  superscriptText: string
): SubscriptGeneratorResult {
  const subscript = convertToSubscript(subscriptText);
  const superscript = convertToSuperscript(superscriptText);
  return {
    subscript,
    superscript,
    summaryText: [
      'Subscript Generator',
      '',
      `Subscript: ${subscript}`,
      `Superscript: ${superscript}`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: SubscriptGeneratorResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
