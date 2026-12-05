/**
 * ASCII Converter — pure engine (no React / HTTP / Mongo).
 * Standard ASCII: 0–127. Extended (ISO-8859-1 style): 0–255 via charCodeAt.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type AsciiBase,
  type AsciiCharRow,
  type AsciiMode,
  type AsciiResult,
  type AsciiSeparator,
  type CharsetMode,
  type HexCase,
} from './types';

/** Standard ASCII control names (0–31) + DEL (127). */
export const ASCII_CONTROL_NAMES: Readonly<Record<number, string>> = {
  0: 'NUL',
  1: 'SOH',
  2: 'STX',
  3: 'ETX',
  4: 'EOT',
  5: 'ENQ',
  6: 'ACK',
  7: 'BEL',
  8: 'BS',
  9: 'TAB',
  10: 'LF',
  11: 'VT',
  12: 'FF',
  13: 'CR',
  14: 'SO',
  15: 'SI',
  16: 'DLE',
  17: 'DC1',
  18: 'DC2',
  19: 'DC3',
  20: 'DC4',
  21: 'NAK',
  22: 'SYN',
  23: 'ETB',
  24: 'CAN',
  25: 'EM',
  26: 'SUB',
  27: 'ESC',
  28: 'FS',
  29: 'GS',
  30: 'RS',
  31: 'US',
  127: 'DEL',
};

export function maxCode(charset: CharsetMode): number {
  return charset === 'extended' ? 255 : 127;
}

export function toBinary8(n: number): string {
  return n.toString(2).padStart(8, '0');
}

export function toOctal(n: number): string {
  return n.toString(8);
}

export function toHex(n: number, hexCase: HexCase, prefix: boolean): string {
  let h = n.toString(16);
  h = hexCase === 'upper' ? h.toUpperCase() : h.toLowerCase();
  // pad to 2 digits for byte values
  if (h.length < 2) h = `0${h}`;
  return prefix ? `0x${h}` : h;
}

export function displayChar(code: number, char: string): string {
  if (code === 32) return 'SPACE';
  if (code === 9) return 'TAB';
  if (code === 10) return 'NEWLINE';
  if (code === 13) return 'CR';
  if (ASCII_CONTROL_NAMES[code]) return ASCII_CONTROL_NAMES[code]!;
  if (code === 127) return 'DEL';
  return char;
}

export function convertCharacterToAscii(
  char: string,
  charset: CharsetMode
): { code: number } | { error: string } {
  if (char.length === 0) {
    return { error: 'Empty character.' };
  }
  // Use code unit; reject surrogate / multi-code-unit Unicode in ASCII mode
  const code = char.charCodeAt(0);
  if (char.length > 1 || (code >= 0xd800 && code <= 0xdfff)) {
    return {
      error: `Unsupported character “${char}” — use ASCII (0–127) or enable Extended (0–255).`,
    };
  }
  const max = maxCode(charset);
  if (code > max) {
    return {
      error:
        charset === 'ascii'
          ? `Character “${char}” (U+${code.toString(16).toUpperCase()}) is outside standard ASCII (0–127).`
          : `Character “${char}” exceeds extended byte range (0–255).`,
    };
  }
  return { code };
}

export function convertAsciiToCharacter(
  code: number,
  charset: CharsetMode
): { char: string } | { error: string } {
  const max = maxCode(charset);
  if (!Number.isInteger(code) || code < 0 || code > max) {
    return {
      error:
        charset === 'ascii'
          ? 'ASCII values must be integers from 0 to 127.'
          : 'Extended values must be integers from 0 to 255.',
    };
  }
  return { char: String.fromCharCode(code) };
}

export function formatValue(
  code: number,
  base: AsciiBase,
  hexCase: HexCase,
  hexPrefix: boolean
): string {
  switch (base) {
    case 'decimal':
      return String(code);
    case 'binary':
      return toBinary8(code);
    case 'octal':
      return toOctal(code);
    case 'hex':
      return toHex(code, hexCase, hexPrefix);
  }
}

export function joinWithSeparator(
  parts: string[],
  separator: AsciiSeparator
): string {
  switch (separator) {
    case 'space':
      return parts.join(' ');
    case 'comma':
      return parts.join(', ');
    case 'newline':
      return parts.join('\n');
    case 'none':
      return parts.join('');
  }
}

export function buildCharRow(
  char: string,
  code: number,
  hexCase: HexCase,
  hexPrefix: boolean
): AsciiCharRow {
  return {
    char,
    display: displayChar(code, char),
    decimal: code,
    binary: toBinary8(code),
    octal: toOctal(code),
    hex: toHex(code, hexCase, hexPrefix),
  };
}

export function encodeTextToAscii(opts: {
  text: string;
  base: AsciiBase;
  separator: AsciiSeparator;
  hexCase: HexCase;
  hexPrefix: boolean;
  charset: CharsetMode;
}):
  | { output: string; rows: AsciiCharRow[] }
  | { error: string } {
  const { text, base, separator, hexCase, hexPrefix, charset } = opts;
  if (text === '') {
    return { error: 'Enter text to encode.' };
  }
  const rows: AsciiCharRow[] = [];
  const parts: string[] = [];
  for (const char of text) {
    const converted = convertCharacterToAscii(char, charset);
    if ('error' in converted) return { error: converted.error };
    const row = buildCharRow(char, converted.code, hexCase, hexPrefix);
    rows.push(row);
    parts.push(formatValue(converted.code, base, hexCase, hexPrefix));
  }
  // "none" separator is ambiguous for multi-digit bases — allow only for hex with fixed width
  if (separator === 'none' && (base === 'decimal' || base === 'octal')) {
    return {
      error:
        'No separator is ambiguous for decimal/octal. Use space, comma, or newline.',
    };
  }
  return { output: joinWithSeparator(parts, separator), rows };
}

/** Split ASCII token stream on spaces, commas, or newlines. */
export function parseAsciiValues(raw: string): string[] {
  return raw
    .trim()
    .split(/[\s,]+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 0);
}

export function parseTokenToCode(
  token: string,
  base: AsciiBase
): { code: number } | { error: string } {
  let t = token.trim();
  if (t === '') return { error: 'Empty ASCII value.' };

  if (base === 'hex') {
    if (/^0x/i.test(t)) t = t.slice(2);
    if (!/^[0-9a-fA-F]+$/.test(t)) {
      return { error: `Invalid hexadecimal value “${token}”.` };
    }
    const code = Number.parseInt(t, 16);
    if (!Number.isFinite(code)) {
      return { error: `Invalid hexadecimal value “${token}”.` };
    }
    return { code };
  }

  if (base === 'binary') {
    if (!/^[01]+$/.test(t)) {
      return { error: `Invalid binary value “${token}”.` };
    }
    const code = Number.parseInt(t, 2);
    return { code };
  }

  if (base === 'octal') {
    if (!/^[0-7]+$/.test(t)) {
      return { error: `Invalid octal value “${token}”.` };
    }
    const code = Number.parseInt(t, 8);
    return { code };
  }

  // decimal
  if (!/^-?\d+$/.test(t)) {
    return { error: `Invalid decimal value “${token}”.` };
  }
  const code = Number.parseInt(t, 10);
  if (code < 0) {
    return { error: 'ASCII values cannot be negative.' };
  }
  return { code };
}

export function decodeAsciiToText(opts: {
  raw: string;
  base: AsciiBase;
  charset: CharsetMode;
}):
  | { text: string; codes: number[]; rows: AsciiCharRow[] }
  | { error: string } {
  const { raw, base, charset } = opts;
  if (raw.trim() === '') {
    return { error: 'Enter ASCII values to decode.' };
  }
  const tokens = parseAsciiValues(raw);
  if (tokens.length === 0) {
    return { error: 'Enter ASCII values to decode.' };
  }
  const codes: number[] = [];
  const chars: string[] = [];
  const rows: AsciiCharRow[] = [];
  for (const token of tokens) {
    const parsed = parseTokenToCode(token, base);
    if ('error' in parsed) return { error: parsed.error };
    const ch = convertAsciiToCharacter(parsed.code, charset);
    if ('error' in ch) return { error: ch.error };
    codes.push(parsed.code);
    chars.push(ch.char);
    rows.push(buildCharRow(ch.char, parsed.code, 'upper', false));
  }
  return { text: chars.join(''), codes, rows };
}

export function buildAsciiReferenceTable(): readonly {
  decimal: number;
  binary: string;
  octal: string;
  hex: string;
  character: string;
}[] {
  const rows = [];
  for (let i = 0; i <= 127; i++) {
    const ch = String.fromCharCode(i);
    rows.push({
      decimal: i,
      binary: toBinary8(i),
      octal: toOctal(i),
      hex: toHex(i, 'upper', false),
      character: displayChar(i, ch),
    });
  }
  return rows;
}

export function rowsToTsv(rows: AsciiCharRow[]): string {
  const header = 'Character\tDecimal\tBinary\tOctal\tHexadecimal';
  const body = rows
    .map(
      (r) =>
        `${r.display}\t${r.decimal}\t${r.binary}\t${r.octal}\t${r.hex}`
    )
    .join('\n');
  return `${header}\n${body}`;
}

export function generateAsciiResult(opts: {
  mode: AsciiMode;
  base: AsciiBase;
  output: string;
  decodedText: string | null;
  rows: AsciiCharRow[];
}): AsciiResult {
  const { mode, base, output, decodedText, rows } = opts;
  const tableTsv = rowsToTsv(rows);
  const summaryText =
    mode === 'encode'
      ? `Encoded (${base}):\n${output}`
      : `Decoded text:\n${decodedText ?? ''}`;
  return {
    mode,
    base,
    output,
    decodedText,
    rows,
    tableTsv,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  mode: AsciiMode,
  input: string,
  result: AsciiResult,
  pageUrl: string
): string {
  const preview =
    input.length > 200 ? `${input.slice(0, 200)}…` : input;
  return [
    `Mode: ${mode}`,
    `Base: ${result.base}`,
    `Input: ${preview}`,
    result.summaryText.length > 800
      ? `${result.summaryText.slice(0, 800)}…`
      : result.summaryText,
    pageUrl,
  ].join('\n');
}

/** Convenience aliases used by tests / guide. */
export function convertTextToBinary(text: string): string {
  const r = encodeTextToAscii({
    text,
    base: 'binary',
    separator: 'space',
    hexCase: 'upper',
    hexPrefix: false,
    charset: 'ascii',
  });
  if ('error' in r) throw new Error(r.error);
  return r.output;
}

export function convertTextToOctal(text: string): string {
  const r = encodeTextToAscii({
    text,
    base: 'octal',
    separator: 'space',
    hexCase: 'upper',
    hexPrefix: false,
    charset: 'ascii',
  });
  if ('error' in r) throw new Error(r.error);
  return r.output;
}

export function convertTextToHex(text: string): string {
  const r = encodeTextToAscii({
    text,
    base: 'hex',
    separator: 'space',
    hexCase: 'upper',
    hexPrefix: false,
    charset: 'ascii',
  });
  if ('error' in r) throw new Error(r.error);
  return r.output;
}
