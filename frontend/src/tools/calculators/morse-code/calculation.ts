/**
 * Morse Code Translator — pure translation engine.
 */

import {
  MORSE_CHAR_MAP,
  MORSE_REVERSE_MAP,
  WORD_SEPARATOR,
} from './mappings';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type MorseCodeResult,
  type TranslationMode,
} from './types';

export { DISCLAIMER, MODEL_NOTE, WORD_SEPARATOR };

export function normalizeEnglishText(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ');
}

export function normalizeMorseInput(raw: string): string {
  return raw
    .trim()
    .replace(/[·•]/g, '.')
    .replace(/[—–_]/g, '-')
    .replace(/\s*\/\s*/g, ' / ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function validateEnglishInput(raw: string): {
  ok: boolean;
  error?: string;
  unsupported?: string;
} {
  const t = normalizeEnglishText(raw);
  if (!t) return { ok: false };
  for (const ch of t) {
    if (ch === ' ') continue;
    const upper = ch.toUpperCase();
    if (!(upper in MORSE_CHAR_MAP) && !(ch in MORSE_CHAR_MAP)) {
      return {
        ok: false,
        error: `Unsupported character: “${ch}”.`,
        unsupported: ch,
      };
    }
  }
  return { ok: true };
}

export function validateMorseInput(raw: string): {
  ok: boolean;
  error?: string;
  invalidToken?: string;
} {
  const t = normalizeMorseInput(raw);
  if (!t) return { ok: false };
  const words = t.split(/\s*\/\s*/);
  for (const word of words) {
    const trimmed = word.trim();
    if (!trimmed) continue;
    const tokens = trimmed.split(' ').filter(Boolean);
    for (const token of tokens) {
      if (!/^[.-]+$/.test(token)) {
        return {
          ok: false,
          error: `Invalid Morse token “${token}” (use only . and -).`,
          invalidToken: token,
        };
      }
      if (!(token in MORSE_REVERSE_MAP)) {
        return {
          ok: false,
          error: `Unknown Morse sequence: “${token}”.`,
          invalidToken: token,
        };
      }
    }
  }
  return { ok: true };
}

export function translateTextToMorse(text: string): string | null {
  const check = validateEnglishInput(text);
  if (!check.ok) return null;
  const normalized = normalizeEnglishText(text);
  if (!normalized) return null;

  const words = normalized.split(' ');
  const morseWords = words.map((word) => {
    const codes: string[] = [];
    for (const ch of word) {
      const upper = ch.toUpperCase();
      const code = MORSE_CHAR_MAP[upper] ?? MORSE_CHAR_MAP[ch];
      if (!code) return null;
      codes.push(code);
    }
    return codes.join(' ');
  });

  if (morseWords.some((w) => w == null)) return null;
  return morseWords.join(` ${WORD_SEPARATOR} `);
}

export function translateMorseToText(morse: string): string | null {
  const check = validateMorseInput(morse);
  if (!check.ok) return null;
  const normalized = normalizeMorseInput(morse);
  if (!normalized) return null;

  const words = normalized.split(/\s*\/\s*/);
  const decodedWords: string[] = [];
  for (const word of words) {
    const trimmed = word.trim();
    if (!trimmed) {
      // consecutive separators → skip empty
      continue;
    }
    const tokens = trimmed.split(' ').filter(Boolean);
    let letters = '';
    for (const token of tokens) {
      const ch = MORSE_REVERSE_MAP[token];
      if (!ch) return null;
      letters += ch;
    }
    decodedWords.push(letters);
  }
  return decodedWords.join(' ');
}

export function getMorseCharacterCount(morse: string): number {
  const normalized = normalizeMorseInput(morse);
  if (!normalized) return 0;
  return normalized
    .split(/\s*\/\s*/)
    .flatMap((w) => w.trim().split(' ').filter(Boolean)).length;
}

export function getMorseWordCount(morse: string): number {
  const normalized = normalizeMorseInput(morse);
  if (!normalized) return 0;
  return normalized.split(/\s*\/\s*/).filter((w) => w.trim()).length;
}

export function buildMorseResult(args: {
  mode: TranslationMode;
  text: string;
}): MorseCodeResult | null {
  if (args.mode === 'english-to-morse') {
    const check = validateEnglishInput(args.text);
    if (!check.ok) return null;
    const output = translateTextToMorse(args.text);
    if (output == null) return null;
    const input = normalizeEnglishText(args.text);
    return {
      mode: args.mode,
      input,
      output,
      morseForAudio: output,
      characterCount: getMorseCharacterCount(output),
      wordCount: getMorseWordCount(output),
      summaryText: `Morse: ${output}`,
      explanation: `Translated ${input.length} character(s) into Morse (${getMorseWordCount(output)} word(s)).`,
    };
  }

  const check = validateMorseInput(args.text);
  if (!check.ok) return null;
  const output = translateMorseToText(args.text);
  if (output == null) return null;
  const input = normalizeMorseInput(args.text);
  return {
    mode: args.mode,
    input,
    output,
    morseForAudio: input,
    characterCount: getMorseCharacterCount(input),
    wordCount: getMorseWordCount(input),
    summaryText: `Text: ${output}`,
    explanation: `Decoded Morse into “${output}”.`,
  };
}

export function formatResultSummary(
  result: MorseCodeResult,
  pageUrl: string,
): string {
  return [
    result.summaryText,
    `Mode: ${result.mode}`,
    `Input: ${result.input}`,
    `Output: ${result.output}`,
    pageUrl,
  ].join('\n');
}

/** Timing units for audio scheduling (dot=1, dash=3, …). */
export type MorseToneEvent =
  | { kind: 'tone'; units: number }
  | { kind: 'silence'; units: number };

export function expandMorseToToneEvents(morse: string): MorseToneEvent[] {
  const normalized = normalizeMorseInput(morse);
  if (!normalized) return [];
  const events: MorseToneEvent[] = [];
  const words = normalized.split(/\s*\/\s*/).filter((w) => w.trim());

  words.forEach((word, wi) => {
    const letters = word.trim().split(' ').filter(Boolean);
    letters.forEach((letter, li) => {
      const elements = letter.split('');
      elements.forEach((el, ei) => {
        if (el === '.') events.push({ kind: 'tone', units: 1 });
        else if (el === '-') events.push({ kind: 'tone', units: 3 });
        if (ei < elements.length - 1) {
          events.push({ kind: 'silence', units: 1 });
        }
      });
      if (li < letters.length - 1) {
        events.push({ kind: 'silence', units: 3 });
      }
    });
    if (wi < words.length - 1) {
      events.push({ kind: 'silence', units: 7 });
    }
  });
  return events;
}

export function calculateMorseTiming(
  morse: string,
  unitMs: number,
): number {
  const events = expandMorseToToneEvents(morse);
  const units = events.reduce((s, e) => s + e.units, 0);
  return units * unitMs;
}
