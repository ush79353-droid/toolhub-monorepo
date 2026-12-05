/**
 * Binary → text — pure engine (no React / HTTP / Mongo).
 * Normalize 8-bit bytes, decode UTF-8 / ASCII / ISO-8859-1 / Windows-1252.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type BinaryEncoding,
  type BinaryToTextResult,
} from './types';

/**
 * Windows-1252 code points for bytes 0x80–0x9F (undefined slots use the
 * same code point as Latin-1 / control for that byte — rare in practice).
 */
const WINDOWS_1252_80_9F: readonly (number | null)[] = [
  0x20ac, 0x81, 0x201a, 0x0192, 0x201e, 0x2026, 0x2020, 0x2021, // 80–87
  0x02c6, 0x2030, 0x0160, 0x2039, 0x0152, 0x8d, 0x017d, 0x8f, // 88–8F
  0x90, 0x2018, 0x2019, 0x201c, 0x201d, 0x2022, 0x2013, 0x2014, // 90–97
  0x02dc, 0x2122, 0x0161, 0x203a, 0x0153, 0x9d, 0x017e, 0x0178, // 98–9F
];

export function binaryToDecimal(byteBits: string): number {
  if (!/^[01]{8}$/.test(byteBits)) return NaN;
  let n = 0;
  for (let i = 0; i < 8; i++) {
    const bit = byteBits[i] === '1' ? 1 : 0;
    n += bit * 2 ** (7 - i);
  }
  return n;
}

export function validateBinaryInput(raw: string): {
  ok: boolean;
  message?: string;
} {
  const trimmed = raw.trim();
  if (trimmed === '') {
    return { ok: false, message: 'Enter binary code to convert.' };
  }
  // Allow only 0, 1, and whitespace separators
  if (/[^01\s]/.test(trimmed)) {
    return {
      ok: false,
      message:
        'Invalid character in binary input. Use only 0, 1, spaces, or line breaks.',
    };
  }
  return { ok: true };
}

/**
 * Normalize to an array of 8-bit byte strings.
 * Supports space/newline-separated bytes or continuous bit strings.
 */
export function normalizeBinaryInput(raw: string): {
  bytes: string[];
} | { error: string } {
  const check = validateBinaryInput(raw);
  if (!check.ok) {
    return { error: check.message ?? 'Invalid binary input.' };
  }

  const trimmed = raw.trim();
  // If whitespace present, treat tokens as byte groups
  if (/\s/.test(trimmed)) {
    const tokens = trimmed.split(/\s+/).filter((t) => t.length > 0);
    const bytes: string[] = [];
    for (const token of tokens) {
      if (!/^[01]+$/.test(token)) {
        return {
          error:
            'Invalid character in binary input. Use only 0, 1, spaces, or line breaks.',
        };
      }
      if (token.length !== 8) {
        return {
          error: `Incomplete or invalid byte “${token}” — each group must be exactly 8 bits.`,
        };
      }
      bytes.push(token);
    }
    if (bytes.length === 0) {
      return { error: 'Enter binary code to convert.' };
    }
    return { bytes };
  }

  // Continuous string
  if (!/^[01]+$/.test(trimmed)) {
    return {
      error:
        'Invalid character in binary input. Use only 0, 1, spaces, or line breaks.',
    };
  }
  if (trimmed.length % 8 !== 0) {
    return {
      error: `Incomplete byte — bit length ${trimmed.length} is not divisible by 8.`,
    };
  }
  if (trimmed.length < 8) {
    return {
      error: 'Incomplete byte — need at least 8 bits.',
    };
  }
  const bytes: string[] = [];
  for (let i = 0; i < trimmed.length; i += 8) {
    bytes.push(trimmed.slice(i, i + 8));
  }
  return { bytes };
}

export function splitBinaryIntoBytes(raw: string): string[] | null {
  const n = normalizeBinaryInput(raw);
  if ('error' in n) return null;
  return n.bytes;
}

export function bytesToUint8Array(bytes: string[]): Uint8Array {
  const arr = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i++) {
    arr[i] = binaryToDecimal(bytes[i]!);
  }
  return arr;
}

export function decodeUtf8Bytes(data: Uint8Array): string {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(data);
  } catch {
    throw new Error(
      'Malformed UTF-8 sequence. Check multi-byte character bytes.'
    );
  }
}

export function decodeAsciiBytes(data: Uint8Array): string {
  for (let i = 0; i < data.length; i++) {
    const b = data[i]!;
    if (b > 127) {
      throw new Error(
        `Byte ${b} (0x${b.toString(16).toUpperCase()}) is outside ASCII (0–127).`
      );
    }
  }
  return new TextDecoder('utf-8', { fatal: true }).decode(data);
}

/** ISO-8859-1: each byte maps to Unicode U+00xx. */
export function decodeLatin1Bytes(data: Uint8Array): string {
  let out = '';
  for (let i = 0; i < data.length; i++) {
    out += String.fromCharCode(data[i]!);
  }
  return out;
}

export function decodeWindows1252Bytes(data: Uint8Array): string {
  let out = '';
  for (let i = 0; i < data.length; i++) {
    const b = data[i]!;
    if (b >= 0x80 && b <= 0x9f) {
      const cp = WINDOWS_1252_80_9F[b - 0x80];
      out += String.fromCharCode(cp ?? b);
    } else {
      out += String.fromCharCode(b);
    }
  }
  return out;
}

export function convertBinaryToText(
  raw: string,
  encoding: BinaryEncoding
): { text: string; bytes: string[]; decimals: number[] } | { error: string } {
  const normalized = normalizeBinaryInput(raw);
  if ('error' in normalized) {
    return { error: normalized.error };
  }
  const { bytes } = normalized;
  const decimals = bytes.map((b) => binaryToDecimal(b));
  if (decimals.some((d) => !Number.isFinite(d))) {
    return { error: 'Unable to parse binary bytes.' };
  }
  const data = bytesToUint8Array(bytes);

  try {
    let text: string;
    switch (encoding) {
      case 'utf-8':
        text = decodeUtf8Bytes(data);
        break;
      case 'ascii':
        text = decodeAsciiBytes(data);
        break;
      case 'iso-8859-1':
        text = decodeLatin1Bytes(data);
        break;
      case 'windows-1252':
        text = decodeWindows1252Bytes(data);
        break;
      default:
        return { error: 'Unsupported character encoding.' };
    }
    return { text, bytes, decimals };
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : 'Unable to decode binary.',
    };
  }
}

export function generateBinaryToTextResult(
  encoding: BinaryEncoding,
  text: string,
  bytes: string[],
  decimals: number[]
): BinaryToTextResult {
  return {
    encoding,
    bytes,
    decimals,
    text,
    summaryText: [
      `Binary → Text`,
      `Encoding: ${encoding}`,
      `Bytes: ${bytes.join(' ')}`,
      `Decimal: ${decimals.join(' ')}`,
      `Text: ${text}`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  inputBinary: string,
  result: BinaryToTextResult,
  pageUrl: string
): string {
  const preview =
    inputBinary.length > 200
      ? `${inputBinary.slice(0, 200)}…`
      : inputBinary;
  return [
    `Encoding: ${result.encoding}`,
    `Binary: ${preview}`,
    `Text: ${result.text}`,
    pageUrl,
  ].join('\n');
}

/** FAQ / guide helper: 01010101… → verify characters. */
export function decodeBinaryExample(binary: string): string {
  const r = convertBinaryToText(binary, 'utf-8');
  if ('error' in r) return '';
  return r.text;
}
