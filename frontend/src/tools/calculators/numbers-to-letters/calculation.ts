/**
 * Numbers → letters — pure conversion engine (no React / HTTP / Mongo).
 */

import { ELEMENT_BY_Z, MAX_ATOMIC_NUMBER } from './periodic-elements';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type LetterCase,
  type NtlEncodingMethod,
  type NumbersToLettersResult,
  type OutputSeparator,
} from './types';

export const T9_REVERSE: Readonly<Record<string, string>> = {
  '2': 'ABC',
  '3': 'DEF',
  '4': 'GHI',
  '5': 'JKL',
  '6': 'MNO',
  '7': 'PQRS',
  '8': 'TUV',
  '9': 'WXYZ',
};

const T9_COMBO_CAP = 64;

export function separatorToken(sep: OutputSeparator): string {
  switch (sep) {
    case 'none':
      return '';
    case 'space':
      return ' ';
    case 'hyphen':
      return '-';
    case 'comma':
      return ', ';
  }
}

export function applyLetterCase(text: string, letterCase: LetterCase): string {
  if (letterCase === 'upper') return text.toUpperCase();
  if (letterCase === 'lower') return text.toLowerCase();
  return text;
}

export function formatLetters(
  letters: string[],
  sep: OutputSeparator,
  letterCase: LetterCase
): string {
  const joined = letters
    .map((l) => applyLetterCase(l, letterCase))
    .join(separatorToken(sep));
  return joined;
}

type Tok =
  | { type: 'num'; value: number; raw: string }
  | { type: 'space'; value: string }
  | { type: 'punct'; value: string };

/** Parse space/comma/newline/hyphen-separated decimal integers. */
export function parseNumberInput(
  raw: string
): { tokens: Tok[] } | { error: string } {
  const tokens: Tok[] = [];
  const re = /(\d+)|(\s+)|([^\d\s]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(raw)) !== null) {
    if (m[1] != null) {
      tokens.push({ type: 'num', value: Number(m[1]), raw: m[1] });
    } else if (m[2] != null) {
      tokens.push({
        type: 'space',
        value: m[2].includes('\n') ? '\n' : ' ',
      });
    } else if (m[3] != null) {
      if (/^[-–,;]+$/.test(m[3])) continue;
      tokens.push({ type: 'punct', value: m[3] });
    }
  }
  return { tokens };
}

/**
 * Spaces/commas/hyphens separate numbers only (not output gaps).
 * Newlines flush a letter group so multiline input can break rows.
 */
function mapNumberTokens(
  tokens: Tok[],
  mapNum: (n: number, raw: string) => string | { error: string },
  sep: OutputSeparator,
  letterCase: LetterCase
): { text: string } | { error: string } {
  const letters: string[] = [];
  const chunks: string[] = [];
  const flush = () => {
    if (letters.length) {
      chunks.push(formatLetters(letters, sep, letterCase));
      letters.length = 0;
    }
  };
  for (const t of tokens) {
    if (t.type === 'space') {
      if (t.value === '\n') {
        flush();
        chunks.push('\n');
      }
      continue;
    }
    if (t.type === 'punct') {
      continue;
    }
    const mapped = mapNum(t.value, t.raw);
    if (typeof mapped === 'object') return mapped;
    letters.push(mapped);
  }
  flush();
  return { text: chunks.join('') };
}

export function convertA1Z26(
  raw: string,
  sep: OutputSeparator,
  letterCase: LetterCase
): { text: string } | { error: string } {
  const parsed = parseNumberInput(raw);
  if ('error' in parsed) return parsed;
  return mapNumberTokens(
    parsed.tokens,
    (n) => {
      if (n < 1 || n > 26) {
        return { error: `A1Z26 expects integers 1–26 (got ${n}).` };
      }
      return String.fromCharCode(64 + n);
    },
    sep,
    letterCase
  );
}

export function convertA0Z25(
  raw: string,
  sep: OutputSeparator,
  letterCase: LetterCase
): { text: string } | { error: string } {
  const parsed = parseNumberInput(raw);
  if ('error' in parsed) return parsed;
  return mapNumberTokens(
    parsed.tokens,
    (n) => {
      if (n < 0 || n > 25) {
        return { error: `A0Z25 expects integers 0–25 (got ${n}).` };
      }
      return String.fromCharCode(65 + n);
    },
    sep,
    letterCase
  );
}

export function convertReverseAlphabet(
  raw: string,
  sep: OutputSeparator,
  letterCase: LetterCase
): { text: string } | { error: string } {
  const parsed = parseNumberInput(raw);
  if ('error' in parsed) return parsed;
  return mapNumberTokens(
    parsed.tokens,
    (n) => {
      if (n < 1 || n > 26) {
        return { error: `Reverse alphabet expects integers 1–26 (got ${n}).` };
      }
      return String.fromCharCode(64 + (27 - n));
    },
    sep,
    letterCase
  );
}

export function convertASCII(
  raw: string,
  letterCase: LetterCase
): { text: string } | { error: string } {
  const parts = raw.trim().split(/[\s,;-]+/).filter(Boolean);
  if (parts.length === 0) return { text: '' };
  const bytes: number[] = [];
  for (const p of parts) {
    if (!/^\d+$/.test(p)) {
      return { error: `Invalid ASCII code “${p}”.` };
    }
    const n = Number(p);
    if (n < 0 || n > 255) {
      return { error: `ASCII byte ${n} out of range 0–255.` };
    }
    bytes.push(n);
  }
  try {
    const decoded = new TextDecoder('utf-8', { fatal: true }).decode(
      Uint8Array.from(bytes)
    );
    return { text: applyLetterCase(decoded, letterCase) };
  } catch {
    // Fall back to Latin-1 code units when not valid UTF-8
    const text = String.fromCharCode(...bytes);
    return { text: applyLetterCase(text, letterCase) };
  }
}

function parseHexBytes(raw: string): { bytes: number[] } | { error: string } {
  const s = raw.trim().replace(/0x/gi, '');
  const parts = s.split(/[\s,;-]+/).filter(Boolean);
  if (parts.length === 0) return { bytes: [] };
  const bytes: number[] = [];
  for (const p of parts) {
    if (!/^[0-9a-fA-F]{1,2}$/.test(p)) {
      return { error: `Invalid hex byte “${p}”.` };
    }
    bytes.push(parseInt(p, 16));
  }
  return { bytes };
}

export function convertHexASCII(
  raw: string,
  letterCase: LetterCase
): { text: string } | { error: string } {
  const parsed = parseHexBytes(raw);
  if ('error' in parsed) return parsed;
  if (parsed.bytes.length === 0) return { text: '' };
  try {
    const decoded = new TextDecoder('utf-8', { fatal: true }).decode(
      Uint8Array.from(parsed.bytes)
    );
    return { text: applyLetterCase(decoded, letterCase) };
  } catch {
    return {
      error:
        'Hex sequence is not valid UTF-8. Check byte grouping (e.g. 48 65 6C 6C 6F).',
    };
  }
}

function parseBinaryBytes(
  raw: string
): { bytes: number[] } | { error: string } {
  const parts = raw.trim().split(/[\s,;-]+/).filter(Boolean);
  if (parts.length === 0) return { bytes: [] };
  const bytes: number[] = [];
  for (const p of parts) {
    if (!/^[01]+$/.test(p)) {
      return { error: `Invalid binary byte “${p}”.` };
    }
    if (p.length !== 8) {
      return {
        error: `Binary byte “${p}” must be exactly 8 bits (pad with leading zeros).`,
      };
    }
    bytes.push(parseInt(p, 2));
  }
  return { bytes };
}

export function convertBinaryASCII(
  raw: string,
  letterCase: LetterCase
): { text: string } | { error: string } {
  const parsed = parseBinaryBytes(raw);
  if ('error' in parsed) return parsed;
  if (parsed.bytes.length === 0) return { text: '' };
  try {
    const decoded = new TextDecoder('utf-8', { fatal: true }).decode(
      Uint8Array.from(parsed.bytes)
    );
    return { text: applyLetterCase(decoded, letterCase) };
  } catch {
    return {
      error:
        'Binary sequence is not valid UTF-8. Use 8-bit bytes separated by spaces.',
    };
  }
}

function cartesianProduct(sets: string[][]): string[] {
  if (sets.length === 0) return [];
  return sets.reduce<string[]>(
    (acc, set) => {
      if (acc.length === 0) return [...set];
      const next: string[] = [];
      for (const prefix of acc) {
        for (const ch of set) next.push(prefix + ch);
      }
      return next;
    },
    []
  );
}

/**
 * T9: expand digits to letter sets; list combinations when few enough.
 * Never picks a single arbitrary letter.
 */
export function convertTelephoneKeypad(
  raw: string,
  letterCase: LetterCase
): { text: string; note: string } | { error: string } {
  const digits: string[] = [];
  for (const ch of raw) {
    if (ch === ' ' || ch === '\n' || ch === '\t' || ch === '-' || ch === ',') {
      continue;
    }
    if (/[2-9]/.test(ch)) {
      digits.push(ch);
      continue;
    }
    if (/[01]/.test(ch)) {
      return {
        error: `Digit “${ch}” has no letter group on the classic T9 keypad (2–9).`,
      };
    }
    if (/\d/.test(ch)) {
      return { error: `Unexpected digit “${ch}” for T9.` };
    }
    return {
      error: `T9 expects keypad digits 2–9 (got “${ch}”).`,
    };
  }
  if (digits.length === 0) return { text: '', note: '' };

  const sets = digits.map((d) => T9_REVERSE[d]!.split(''));
  const setExpansion = digits
    .map((d) => `[${applyLetterCase(T9_REVERSE[d]!, letterCase)}]`)
    .join('');

  let comboCount = 1;
  for (const s of sets) comboCount *= s.length;

  const note =
    'T9 is ambiguous: each digit maps to a letter set. No unique word is chosen.';

  if (comboCount <= T9_COMBO_CAP) {
    const combos = cartesianProduct(sets).map((c) =>
      applyLetterCase(c, letterCase)
    );
    return {
      text: `${setExpansion}\nCombinations (${combos.length}): ${combos.join(', ')}`,
      note,
    };
  }

  return {
    text: `${setExpansion}\n(${comboCount} combinations — too many to list; use the letter sets above)`,
    note,
  };
}

export function convertPeriodicTable(
  raw: string,
  sep: OutputSeparator,
  letterCase: LetterCase
): { text: string; note: string } | { error: string } {
  const parsed = parseNumberInput(raw);
  if ('error' in parsed) return parsed;
  const mapped = mapNumberTokens(
    parsed.tokens,
    (n) => {
      if (!Number.isInteger(n) || n < 1 || n > MAX_ATOMIC_NUMBER) {
        return {
          error: `Atomic number must be an integer 1–${MAX_ATOMIC_NUMBER} (got ${n}).`,
        };
      }
      const sym = ELEMENT_BY_Z[n];
      if (!sym) {
        return { error: `No element symbol for atomic number ${n}.` };
      }
      return sym;
    },
    sep,
    letterCase === 'as-is' ? 'as-is' : letterCase
  );
  if ('error' in mapped) return mapped;
  return {
    text: mapped.text,
    note: 'Periodic mode returns chemical element symbols by atomic number—not an alphabet cipher.',
  };
}

export function convertNumbersToLetters(
  text: string,
  method: NtlEncodingMethod,
  letterCase: LetterCase,
  separator: OutputSeparator
): NumbersToLettersResult | { error: string } {
  let output = '';
  let note = '';

  switch (method) {
    case 'a1z26': {
      const r = convertA1Z26(text, separator, letterCase);
      if ('error' in r) return r;
      output = r.text;
      break;
    }
    case 'a0z25': {
      const r = convertA0Z25(text, separator, letterCase);
      if ('error' in r) return r;
      output = r.text;
      break;
    }
    case 'reversed': {
      const r = convertReverseAlphabet(text, separator, letterCase);
      if ('error' in r) return r;
      output = r.text;
      break;
    }
    case 'ascii': {
      const r = convertASCII(text, letterCase);
      if ('error' in r) return r;
      output = r.text;
      break;
    }
    case 'hex-ascii': {
      const r = convertHexASCII(text, letterCase);
      if ('error' in r) return r;
      output = r.text;
      break;
    }
    case 'binary-ascii': {
      const r = convertBinaryASCII(text, letterCase);
      if ('error' in r) return r;
      output = r.text;
      break;
    }
    case 'telephone': {
      const r = convertTelephoneKeypad(text, letterCase);
      if ('error' in r) return r;
      output = r.text;
      note = r.note;
      break;
    }
    case 'periodic': {
      const r = convertPeriodicTable(text, separator, letterCase);
      if ('error' in r) return r;
      output = r.text;
      note = r.note;
      break;
    }
  }

  return {
    method,
    output,
    note,
    summaryText: [
      'Numbers to Letters Converter',
      `Method: ${method}`,
      `Input: ${text}`,
      `Output: ${output}`,
      note ? `Note: ${note}` : '',
    ]
      .filter(Boolean)
      .join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  inputText: string,
  result: NumbersToLettersResult,
  pageUrl: string
): string {
  const clip = (s: string) => (s.length > 160 ? `${s.slice(0, 160)}…` : s);
  return [
    'Numbers to Letters Converter',
    `Method: ${result.method}`,
    `Input: ${clip(inputText)}`,
    `Output: ${clip(result.output)}`,
    pageUrl,
  ].join('\n');
}
