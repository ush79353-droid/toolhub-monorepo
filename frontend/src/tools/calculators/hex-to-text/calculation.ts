/**
 * Hex → text — pure engine (no React / HTTP / Mongo).
 * Normalize hex pairs, decode UTF-8 / ASCII / ISO-8859-1 / UTF-16LE/BE / Windows-1252.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type HexEncoding,
  type HexToTextResult,
} from './types';

/**
 * Windows-1252 code points for bytes 0x80–0x9F (undefined slots keep the
 * Latin-1 / control code point for that byte — rare in practice).
 */
const WINDOWS_1252_80_9F: readonly (number | null)[] = [
  0x20ac, 0x81, 0x201a, 0x0192, 0x201e, 0x2026, 0x2020, 0x2021, // 80–87
  0x02c6, 0x2030, 0x0160, 0x2039, 0x0152, 0x8d, 0x017d, 0x8f, // 88–8F
  0x90, 0x2018, 0x2019, 0x201c, 0x201d, 0x2022, 0x2013, 0x2014, // 90–97
  0x02dc, 0x2122, 0x0161, 0x203a, 0x0153, 0x9d, 0x017e, 0x0178, // 98–9F
];

export function hexPairToDecimal(pair: string): number {
  if (!/^[0-9a-fA-F]{2}$/.test(pair)) return NaN;
  return parseInt(pair, 16);
}

export function validateHexCharacters(raw: string): {
  ok: boolean;
  message?: string;
} {
  const trimmed = raw.trim();
  if (trimmed === '') {
    return { ok: false, message: 'Enter hexadecimal code to convert.' };
  }
  // Strip optional 0x prefixes before character checks
  const withoutPrefix = trimmed.replace(/0x/gi, '');
  if (/[^0-9a-fA-F\s:,.\-]/.test(withoutPrefix)) {
    return {
      ok: false,
      message:
        'Invalid hexadecimal input: use only 0–9, A–F, spaces, newlines, or common separators (:, -, ,, .). Optional 0x prefixes are allowed.',
    };
  }
  return { ok: true };
}

/**
 * Normalize to an array of two-character hex pairs (uppercase).
 * Supports spaced pairs, continuous hex, and common separators / 0x prefixes.
 */
export function normalizeHexInput(raw: string):
  | { pairs: string[] }
  | { error: string } {
  const check = validateHexCharacters(raw);
  if (!check.ok) {
    return { error: check.message ?? 'Invalid hexadecimal input.' };
  }

  const withoutPrefix = raw.trim().replace(/0x/gi, '');
  const hex = withoutPrefix.replace(/[\s:,.\-]/g, '');
  if (hex === '') {
    return { error: 'Enter hexadecimal code to convert.' };
  }
  if (!/^[0-9a-fA-F]+$/.test(hex)) {
    return {
      error:
        'Invalid hexadecimal input: use only 0–9 and A–F after removing separators.',
    };
  }
  if (hex.length % 2 !== 0) {
    return {
      error:
        'Invalid hexadecimal input: each byte must contain exactly two hexadecimal characters.',
    };
  }

  const pairs: string[] = [];
  for (let i = 0; i < hex.length; i += 2) {
    pairs.push(hex.slice(i, i + 2).toUpperCase());
  }
  return { pairs };
}

export function hexToBytes(pairs: string[]): Uint8Array {
  const arr = new Uint8Array(pairs.length);
  for (let i = 0; i < pairs.length; i++) {
    arr[i] = hexPairToDecimal(pairs[i]!);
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

export function decodeUtf16Bytes(
  data: Uint8Array,
  endian: 'le' | 'be'
): string {
  if (data.length % 2 !== 0) {
    throw new Error(
      `UTF-16 requires an even number of bytes (got ${data.length}).`
    );
  }
  const label = endian === 'le' ? 'utf-16le' : 'utf-16be';
  try {
    return new TextDecoder(label, { fatal: true }).decode(data);
  } catch {
    throw new Error(
      `Malformed ${label.toUpperCase()} sequence. Check code-unit bytes.`
    );
  }
}

export function convertHexToText(
  raw: string,
  encoding: HexEncoding
): { text: string; pairs: string[]; decimals: number[] } | { error: string } {
  const normalized = normalizeHexInput(raw);
  if ('error' in normalized) {
    return { error: normalized.error };
  }
  const { pairs } = normalized;
  const decimals = pairs.map((p) => hexPairToDecimal(p));
  if (decimals.some((d) => !Number.isFinite(d))) {
    return { error: 'Unable to parse hexadecimal bytes.' };
  }
  const data = hexToBytes(pairs);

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
      case 'utf-16le':
        text = decodeUtf16Bytes(data, 'le');
        break;
      case 'utf-16be':
        text = decodeUtf16Bytes(data, 'be');
        break;
      case 'windows-1252':
        text = decodeWindows1252Bytes(data);
        break;
      default:
        return { error: 'Unsupported character encoding.' };
    }
    return { text, pairs, decimals };
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : 'Unable to decode hexadecimal.',
    };
  }
}

export function generateHexToTextResult(
  encoding: HexEncoding,
  text: string,
  pairs: string[],
  decimals: number[]
): HexToTextResult {
  return {
    encoding,
    pairs,
    decimals,
    text,
    summaryText: [
      'Hex → Text',
      `Encoding: ${encoding}`,
      `Bytes: ${pairs.join(' ')}`,
      `Decimal: ${decimals.join(' ')}`,
      `Text: ${text}`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  inputHex: string,
  result: HexToTextResult,
  pageUrl: string
): string {
  const preview =
    inputHex.length > 200 ? `${inputHex.slice(0, 200)}…` : inputHex;
  return [
    `Encoding: ${result.encoding}`,
    `Hex: ${preview}`,
    `Text: ${result.text}`,
    pageUrl,
  ].join('\n');
}

/** FAQ / guide helper. */
export function decodeHexExample(
  hex: string,
  encoding: HexEncoding = 'utf-8'
): string {
  const r = convertHexToText(hex, encoding);
  if ('error' in r) return '';
  return r.text;
}
