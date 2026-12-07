/**
 * T9 ↔ text conversion engine (pure — no React / HTTP / Mongo).
 */

import { lookupT9Sequence, wordToT9Sequence } from './dictionary';
import { LETTER_TO_DIGIT, multiTapLetter } from './mappings';
import {
  DISCLAIMER,
  MODEL_NOTE,
  modeLabel,
  type ConversionMode,
  type T9ToTextResult,
  type T9TokenResult,
} from './types';

/** Preferred display order for well-known textonyms. */
const PREFERRED_ORDER: readonly string[] = [
  'GOOD',
  'HOME',
  'GONE',
  'HOOD',
  'HELLO',
  'WORLD',
  'THE',
  'MORNING',
];

export function rankSuggestions(words: readonly string[]): string[] {
  return [...words].sort((a, b) => {
    const ia = PREFERRED_ORDER.indexOf(a);
    const ib = PREFERRED_ORDER.indexOf(b);
    if (ia >= 0 || ib >= 0) {
      if (ia < 0) return 1;
      if (ib < 0) return -1;
      return ia - ib;
    }
    return a.localeCompare(b);
  });
}

/**
 * Text → T9 digits. Letters → 2–9; spaces / newlines preserved as separators;
 * other characters kept as-is so nothing is silently dropped.
 */
export function textToT9(text: string): string {
  let out = '';
  for (const ch of text) {
    if (/\s/.test(ch)) {
      out += ch === '\n' || ch === '\r' || ch === '\t' ? ch : ' ';
      continue;
    }
    const digit = LETTER_TO_DIGIT[ch];
    if (digit) {
      out += digit;
      continue;
    }
    out += ch;
  }
  return out;
}

/** Decode one multi-tap group such as "222" → "C", "7777" → "S". */
export function decodeMultiTapGroup(group: string): string | null {
  const trimmed = group.trim();
  if (!trimmed) return null;
  if (!/^[2-9]+$/.test(trimmed)) return null;
  const digit = trimmed[0]!;
  if (![...trimmed].every((c) => c === digit)) return null;
  return multiTapLetter(digit, trimmed.length);
}

/**
 * Multi-tap sequence with commas: "44,33,555,555,666" → "HELLO".
 * Also accepts unspaced runs of same-digit groups only when commas are present.
 */
export function decodeMultiTapSequence(raw: string): string | null {
  const parts = raw.split(',').map((p) => p.trim()).filter(Boolean);
  if (parts.length === 0) return null;
  let out = '';
  for (const part of parts) {
    const letter = decodeMultiTapGroup(part);
    if (!letter) return null;
    out += letter;
  }
  return out;
}

function isPureDigitSequence(raw: string): boolean {
  return /^[0-9]+$/.test(raw);
}

/**
 * Convert one whitespace-delimited T9 token.
 * Commas → multi-tap; otherwise predictive dictionary (0 = space pad).
 */
export function convertT9Token(
  raw: string,
  selected?: string
): T9TokenResult {
  if (!raw) {
    return {
      raw,
      kind: 'empty',
      value: '',
      alternatives: [],
      unmatched: false,
    };
  }

  if (raw.includes(',')) {
    const decoded = decodeMultiTapSequence(raw);
    if (decoded) {
      return {
        raw,
        kind: 'multitap',
        value: decoded,
        alternatives: [],
        unmatched: false,
      };
    }
    return {
      raw,
      kind: 'unknown',
      value: raw,
      alternatives: [],
      unmatched: true,
    };
  }

  // Strip digit 0 used as old-phone space inside a run
  if (raw.includes('0') && isPureDigitSequence(raw)) {
    const pieces = raw.split('0');
    const values: string[] = [];
    let unmatched = false;
    const alts: string[] = [];
    for (const piece of pieces) {
      if (!piece) {
        values.push('');
        continue;
      }
      const hits = rankSuggestions(lookupT9Sequence(piece));
      if (hits.length === 0) {
        values.push(piece);
        unmatched = true;
      } else {
        values.push(hits[0]!);
        if (hits.length > 1) alts.push(...hits);
      }
    }
    return {
      raw,
      kind: unmatched ? 'unknown' : 'predictive',
      value: values.join(' '),
      alternatives: rankSuggestions([...new Set(alts)]),
      unmatched,
    };
  }

  if (!isPureDigitSequence(raw) || /[01]/.test(raw)) {
    // Allow 0-only as space
    if (raw === '0') {
      return {
        raw,
        kind: 'space',
        value: ' ',
        alternatives: [],
        unmatched: false,
      };
    }
    return {
      raw,
      kind: 'unknown',
      value: raw,
      alternatives: [],
      unmatched: true,
    };
  }

  const hits = rankSuggestions(lookupT9Sequence(raw));
  if (hits.length === 0) {
    return {
      raw,
      kind: 'unknown',
      value: raw,
      alternatives: [],
      unmatched: true,
    };
  }

  const chosen =
    selected && hits.includes(selected.toUpperCase())
      ? selected.toUpperCase()
      : hits[0]!;

  return {
    raw,
    kind: 'predictive',
    value: chosen,
    alternatives: hits,
    unmatched: false,
  };
}

/** Split T9 input on whitespace while preserving empty-skip. */
export function tokenizeT9Input(input: string): string[] {
  if (!input.trim()) return [];
  return input.trim().split(/\s+/);
}

export function convertT9ToText(
  input: string,
  selectedAlternatives: Readonly<Record<string, string>> = {}
): { output: string; tokens: T9TokenResult[] } {
  if (!input.trim()) {
    return { output: '', tokens: [] };
  }

  const rawTokens = tokenizeT9Input(input);
  const tokens: T9TokenResult[] = rawTokens.map((raw, index) =>
    convertT9Token(raw, selectedAlternatives[String(index)])
  );
  const output = tokens.map((t) => t.value).join(' ');
  return { output, tokens };
}

export function generateT9Result(
  mode: ConversionMode,
  t9Input: string,
  textInput: string,
  selectedAlternatives: Readonly<Record<string, string>>
): T9ToTextResult {
  if (mode === 'text-to-t9') {
    const output = textToT9(textInput);
    return {
      output,
      modeLabel: modeLabel(mode),
      tokens: [],
      hasAmbiguity: false,
      unmatchedCount: 0,
      summaryText: output
        ? `Text → T9: ${output}`
        : 'Text → T9 (empty)',
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  const { output, tokens } = convertT9ToText(t9Input, selectedAlternatives);
  const hasAmbiguity = tokens.some((t) => t.alternatives.length > 1);
  const unmatchedCount = tokens.filter((t) => t.unmatched).length;

  return {
    output,
    modeLabel: modeLabel(mode),
    tokens,
    hasAmbiguity,
    unmatchedCount,
    summaryText: output
      ? `T9 → text: ${output}`
      : 'T9 → text (empty)',
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: T9ToTextResult,
  pageUrl: string
): string {
  if (!result.output) return `T9 to Text Converter\n${pageUrl}`;
  return `${result.summaryText}\n${pageUrl}`;
}

/** Re-export for tests / article examples. */
export { wordToT9Sequence, lookupT9Sequence };
