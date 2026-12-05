/**
 * Letters ↔ numbers — pure conversion engine (no React / HTTP / Mongo).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type ConvertDirection,
  type EncodingMethod,
  type LettersToNumbersResult,
  type OutputSeparator,
} from './types';

export const T9_MAP: Readonly<Record<string, string>> = {
  A: '2',
  B: '2',
  C: '2',
  D: '3',
  E: '3',
  F: '3',
  G: '4',
  H: '4',
  I: '4',
  J: '5',
  K: '5',
  L: '5',
  M: '6',
  N: '6',
  O: '6',
  P: '7',
  Q: '7',
  R: '7',
  S: '7',
  T: '8',
  U: '8',
  V: '8',
  W: '9',
  X: '9',
  Y: '9',
  Z: '9',
};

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

export function separatorToken(sep: OutputSeparator): string {
  switch (sep) {
    case 'hyphen':
      return '-';
    case 'space':
      return ' ';
    case 'comma':
      return ', ';
  }
}

function isLetter(ch: string): boolean {
  return /^[A-Za-z]$/.test(ch);
}

function letterIndex0(ch: string): number {
  return ch.toUpperCase().charCodeAt(0) - 65;
}

/** A1Z26: A=1…Z=26 */
export function convertA1Z26(
  text: string,
  preserveSpaces: boolean,
  sep: OutputSeparator
): string {
  const join = separatorToken(sep);
  const parts: string[] = [];
  let buf: string[] = [];
  const flush = () => {
    if (buf.length) {
      parts.push(buf.join(join));
      buf = [];
    }
  };
  for (const ch of text) {
    if (isLetter(ch)) {
      buf.push(String(letterIndex0(ch) + 1));
    } else if (ch === ' ' || ch === '\n' || ch === '\t') {
      flush();
      if (preserveSpaces) parts.push(ch === '\n' ? '\n' : ' ');
    } else {
      flush();
      parts.push(ch);
    }
  }
  flush();
  return parts.join('').replace(/ +/g, (m) => (preserveSpaces ? m : ''));
}

export function reverseA1Z26(raw: string): { text: string } | { error: string } {
  const tokens = tokenizeNumbers(raw);
  if ('error' in tokens) return tokens;
  let out = '';
  for (const t of tokens.tokens) {
    if (t.type === 'space') {
      out += t.value;
      continue;
    }
    if (t.type === 'punct') {
      out += t.value;
      continue;
    }
    const n = t.value;
    if (n < 1 || n > 26) {
      return { error: `A1Z26 expects numbers 1–26 (got ${n}).` };
    }
    out += String.fromCharCode(64 + n);
  }
  return { text: out };
}

/** A0Z25: A=0…Z=25 */
export function convertZeroBased(
  text: string,
  preserveSpaces: boolean,
  sep: OutputSeparator
): string {
  const join = separatorToken(sep);
  const parts: string[] = [];
  let buf: string[] = [];
  const flush = () => {
    if (buf.length) {
      parts.push(buf.join(join));
      buf = [];
    }
  };
  for (const ch of text) {
    if (isLetter(ch)) {
      buf.push(String(letterIndex0(ch)));
    } else if (ch === ' ' || ch === '\n' || ch === '\t') {
      flush();
      if (preserveSpaces) parts.push(ch === '\n' ? '\n' : ' ');
    } else {
      flush();
      parts.push(ch);
    }
  }
  flush();
  return parts.join('');
}

export function reverseZeroBased(
  raw: string
): { text: string } | { error: string } {
  const tokens = tokenizeNumbers(raw);
  if ('error' in tokens) return tokens;
  let out = '';
  for (const t of tokens.tokens) {
    if (t.type === 'space') {
      out += t.value;
      continue;
    }
    if (t.type === 'punct') {
      out += t.value;
      continue;
    }
    const n = t.value;
    if (n < 0 || n > 25) {
      return { error: `Zero-based expects numbers 0–25 (got ${n}).` };
    }
    out += String.fromCharCode(65 + n);
  }
  return { text: out };
}

/** Reversed: A=26…Z=1 */
export function convertReversedAlphabet(
  text: string,
  preserveSpaces: boolean,
  sep: OutputSeparator
): string {
  const join = separatorToken(sep);
  const parts: string[] = [];
  let buf: string[] = [];
  const flush = () => {
    if (buf.length) {
      parts.push(buf.join(join));
      buf = [];
    }
  };
  for (const ch of text) {
    if (isLetter(ch)) {
      buf.push(String(26 - letterIndex0(ch)));
    } else if (ch === ' ' || ch === '\n' || ch === '\t') {
      flush();
      if (preserveSpaces) parts.push(ch === '\n' ? '\n' : ' ');
    } else {
      flush();
      parts.push(ch);
    }
  }
  flush();
  return parts.join('');
}

export function reverseReversedAlphabet(
  raw: string
): { text: string } | { error: string } {
  const tokens = tokenizeNumbers(raw);
  if ('error' in tokens) return tokens;
  let out = '';
  for (const t of tokens.tokens) {
    if (t.type === 'space') {
      out += t.value;
      continue;
    }
    if (t.type === 'punct') {
      out += t.value;
      continue;
    }
    const n = t.value;
    if (n < 1 || n > 26) {
      return { error: `Reversed alphabet expects 1–26 (got ${n}).` };
    }
    out += String.fromCharCode(64 + (27 - n));
  }
  return { text: out };
}

type Tok =
  | { type: 'num'; value: number }
  | { type: 'space'; value: string }
  | { type: 'punct'; value: string };

function tokenizeNumbers(
  raw: string
): { tokens: Tok[] } | { error: string } {
  const trimmed = raw.trim();
  if (trimmed === '') return { tokens: [] };
  const tokens: Tok[] = [];
  const re = /(\d+)|(\s+)|([^\d\s]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(raw)) !== null) {
    if (m[1] != null) {
      tokens.push({ type: 'num', value: Number(m[1]) });
    } else if (m[2] != null) {
      tokens.push({ type: 'space', value: m[2].includes('\n') ? '\n' : ' ' });
    } else if (m[3] != null) {
      // treat hyphen/comma separators as skip between numbers; keep other punct
      if (/^[-–,]+$/.test(m[3])) continue;
      tokens.push({ type: 'punct', value: m[3] });
    }
  }
  return { tokens };
}

export function convertASCII(
  text: string,
  sep: OutputSeparator
): { output: string } | { error: string } {
  const join = separatorToken(sep === 'hyphen' ? 'space' : sep);
  // ASCII mode: prefer spaces between codes
  const j = sep === 'hyphen' ? ' ' : separatorToken(sep);
  const codes: string[] = [];
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (code > 255) {
      return {
        error: `Character “${ch}” is outside 0–255 code units. Use a Unicode-aware tool for full UTF-8.`,
      };
    }
    codes.push(String(code));
  }
  return { output: codes.join(j || join) };
}

export function reverseASCII(
  raw: string
): { text: string } | { error: string } {
  const parts = raw.trim().split(/[\s,;-]+/).filter(Boolean);
  if (parts.length === 0) return { text: '' };
  let out = '';
  for (const p of parts) {
    if (!/^\d+$/.test(p)) {
      return { error: `Invalid ASCII code “${p}”.` };
    }
    const n = Number(p);
    if (n < 0 || n > 255) {
      return { error: `ASCII code ${n} out of range 0–255.` };
    }
    out += String.fromCharCode(n);
  }
  return { text: out };
}

export function convertHexASCII(
  text: string,
  sep: OutputSeparator
): { output: string } | { error: string } {
  const j = sep === 'hyphen' ? ' ' : separatorToken(sep);
  const codes: string[] = [];
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (code > 255) {
      return {
        error: `Character “${ch}” is outside 0–255. Hex ASCII mode uses single-byte code units.`,
      };
    }
    codes.push(code.toString(16).toUpperCase().padStart(2, '0'));
  }
  return { output: codes.join(j === ', ' && sep === 'comma' ? ', ' : j) };
}

export function reverseHexASCII(
  raw: string
): { text: string } | { error: string } {
  const s = raw.trim().replace(/0x/gi, '');
  const parts = s.split(/[\s,;-]+/).filter(Boolean);
  if (parts.length === 0) return { text: '' };
  let out = '';
  for (const p of parts) {
    if (!/^[0-9a-fA-F]{1,2}$/.test(p)) {
      return { error: `Invalid hex byte “${p}”.` };
    }
    const n = parseInt(p, 16);
    out += String.fromCharCode(n);
  }
  return { text: out };
}

export function convertBinaryASCII(
  text: string,
  sep: OutputSeparator
): { output: string } | { error: string } {
  const j = sep === 'hyphen' ? ' ' : separatorToken(sep);
  const codes: string[] = [];
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (code > 255) {
      return {
        error: `Character “${ch}” is outside 0–255. Binary ASCII uses 8-bit code units.`,
      };
    }
    codes.push(code.toString(2).padStart(8, '0'));
  }
  return { output: codes.join(j === ', ' ? ' ' : j.trim() === ',' ? ' ' : j) };
}

export function reverseBinaryASCII(
  raw: string
): { text: string } | { error: string } {
  const parts = raw.trim().split(/[\s,;-]+/).filter(Boolean);
  if (parts.length === 0) return { text: '' };
  let out = '';
  for (const p of parts) {
    if (!/^[01]{1,8}$/.test(p)) {
      return { error: `Invalid binary byte “${p}” (need up to 8 bits).` };
    }
    if (p.length !== 8) {
      return {
        error: `Binary byte “${p}” must be exactly 8 bits (pad with leading zeros).`,
      };
    }
    out += String.fromCharCode(parseInt(p, 2));
  }
  return { text: out };
}

export function convertTelephoneLetters(
  text: string,
  preserveSpaces: boolean,
  sep: OutputSeparator
): { output: string } | { error: string } {
  const join = separatorToken(sep);
  const parts: string[] = [];
  let buf: string[] = [];
  const flush = () => {
    if (buf.length) {
      parts.push(buf.join(join));
      buf = [];
    }
  };
  for (const ch of text) {
    if (isLetter(ch)) {
      buf.push(T9_MAP[ch.toUpperCase()]!);
    } else if (ch === ' ' || ch === '\n' || ch === '\t') {
      flush();
      if (preserveSpaces) parts.push(ch === '\n' ? '\n' : ' ');
    } else if (/[01]/.test(ch)) {
      return {
        error: `Digit “${ch}” is not a letter key on the classic T9 pad (2–9).`,
      };
    } else {
      flush();
      parts.push(ch);
    }
  }
  flush();
  return { output: parts.join('') };
}

/**
 * Reverse T9: map each digit 2–9 to a letter-set placeholder like [ABC].
 * Does not claim a unique word.
 */
export function reverseTelephoneNumbers(
  raw: string
): { text: string; note: string } | { error: string } {
  const trimmed = raw.trim();
  if (trimmed === '') return { text: '', note: '' };
  let out = '';
  for (const ch of raw) {
    if (ch === ' ' || ch === '\n' || ch === '\t' || ch === '-' || ch === ',') {
      if (ch === '-' || ch === ',') continue;
      out += ch === '\n' ? '\n' : ' ';
      continue;
    }
    if (/[2-9]/.test(ch)) {
      out += `[${T9_REVERSE[ch]}]`;
      continue;
    }
    if (/[01]/.test(ch)) {
      return {
        error: `Digit “${ch}” has no letter group on the classic T9 keypad.`,
      };
    }
    if (/[A-Za-z]/.test(ch)) {
      return {
        error:
          'Numbers→letters T9 mode expects keypad digits (2–9), not letters.',
      };
    }
    out += ch;
  }
  return {
    text: out,
    note: 'T9 reverse is ambiguous: each digit expands to its letter set (e.g. 2 → [ABC]), not a unique word.',
  };
}

export function convertLettersToNumbers(
  text: string,
  method: EncodingMethod,
  direction: ConvertDirection,
  separator: OutputSeparator,
  preserveSpaces: boolean
): LettersToNumbersResult | { error: string } {
  if (text.trim() === '' && text === '') {
    return {
      method,
      direction,
      output: '',
      note: '',
      summaryText: '',
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  let output = '';
  let note = '';

  if (direction === 'letters-to-numbers') {
    switch (method) {
      case 'a1z26':
        output = convertA1Z26(text, preserveSpaces, separator);
        break;
      case 'a0z25':
        output = convertZeroBased(text, preserveSpaces, separator);
        break;
      case 'reversed':
        output = convertReversedAlphabet(text, preserveSpaces, separator);
        break;
      case 'ascii': {
        const r = convertASCII(text, separator);
        if ('error' in r) return r;
        output = r.output;
        break;
      }
      case 'hex-ascii': {
        const r = convertHexASCII(text, separator);
        if ('error' in r) return r;
        output = r.output;
        break;
      }
      case 'binary-ascii': {
        const r = convertBinaryASCII(text, separator);
        if ('error' in r) return r;
        output = r.output;
        break;
      }
      case 'telephone': {
        const r = convertTelephoneLetters(text, preserveSpaces, separator);
        if ('error' in r) return r;
        output = r.output;
        break;
      }
    }
  } else {
    switch (method) {
      case 'a1z26': {
        const r = reverseA1Z26(text);
        if ('error' in r) return r;
        output = r.text;
        break;
      }
      case 'a0z25': {
        const r = reverseZeroBased(text);
        if ('error' in r) return r;
        output = r.text;
        break;
      }
      case 'reversed': {
        const r = reverseReversedAlphabet(text);
        if ('error' in r) return r;
        output = r.text;
        break;
      }
      case 'ascii': {
        const r = reverseASCII(text);
        if ('error' in r) return r;
        output = r.text;
        break;
      }
      case 'hex-ascii': {
        const r = reverseHexASCII(text);
        if ('error' in r) return r;
        output = r.text;
        break;
      }
      case 'binary-ascii': {
        const r = reverseBinaryASCII(text);
        if ('error' in r) return r;
        output = r.text;
        break;
      }
      case 'telephone': {
        const r = reverseTelephoneNumbers(text);
        if ('error' in r) return r;
        output = r.text;
        note = r.note;
        break;
      }
    }
  }

  return {
    method,
    direction,
    output,
    note,
    summaryText: [
      'Letters to Numbers',
      `Method: ${method}`,
      `Direction: ${direction}`,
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
  result: LettersToNumbersResult,
  pageUrl: string
): string {
  const preview =
    inputText.length > 160 ? `${inputText.slice(0, 160)}…` : inputText;
  return [
    `Method: ${result.method}`,
    `Direction: ${result.direction}`,
    `Input: ${preview}`,
    `Output: ${result.output}`,
    pageUrl,
  ].join('\n');
}
