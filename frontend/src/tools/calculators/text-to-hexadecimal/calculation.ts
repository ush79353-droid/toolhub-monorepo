/**
 * Text → hex bytes. Pure engine (no React / HTTP / Mongo).
 * No BOM for UTF-16 family. Windows-1252 via explicit map (inverse of hex-to-text).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type SeparatorPreset,
  type TextEncoding,
  type TextToHexResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

/**
 * Windows-1252 Unicode code points for bytes 0x80–0x9F
 * (same table as hex-to-text for round-trip consistency).
 */
const WINDOWS_1252_80_9F: readonly (number | null)[] = [
  0x20ac, 0x81, 0x201a, 0x0192, 0x201e, 0x2026, 0x2020, 0x2021, // 80–87
  0x02c6, 0x2030, 0x0160, 0x2039, 0x0152, 0x8d, 0x017d, 0x8f, // 88–8F
  0x90, 0x2018, 0x2019, 0x201c, 0x201d, 0x2022, 0x2013, 0x2014, // 90–97
  0x02dc, 0x2122, 0x0161, 0x203a, 0x0153, 0x9d, 0x017e, 0x0178, // 98–9F
];

const WIN1252_CP_TO_BYTE = (() => {
  const map = new Map<number, number>();
  for (let b = 0; b < 256; b += 1) {
    if (b >= 0x80 && b <= 0x9f) {
      const cp = WINDOWS_1252_80_9F[b - 0x80];
      if (cp != null) map.set(cp, b);
    } else {
      map.set(b, b);
    }
  }
  return map;
})();

/** Grapheme count when Segmenter exists; else Unicode code-point count. */
export function countUnicodeCharacters(text: string): number {
  if (
    typeof Intl !== 'undefined' &&
    'Segmenter' in Intl &&
    typeof Intl.Segmenter === 'function'
  ) {
    const seg = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
    let n = 0;
    for (const _ of seg.segment(text)) n += 1;
    return n;
  }
  return [...text].length;
}

export function countCodePoints(text: string): number {
  return [...text].length;
}

export function encodeUtf8(text: string): Uint8Array {
  return new TextEncoder().encode(text);
}

/** UTF-16 code units as little-endian bytes. No BOM. */
export function encodeUtf16LE(text: string): Uint8Array {
  const units: number[] = [];
  for (const ch of text) {
    const cp = ch.codePointAt(0)!;
    if (cp <= 0xffff) {
      units.push(cp);
    } else {
      const adj = cp - 0x10000;
      units.push(0xd800 + (adj >> 10), 0xdc00 + (adj & 0x3ff));
    }
  }
  const out = new Uint8Array(units.length * 2);
  for (let i = 0; i < units.length; i += 1) {
    const u = units[i]!;
    out[i * 2] = u & 0xff;
    out[i * 2 + 1] = (u >> 8) & 0xff;
  }
  return out;
}

/** UTF-16 code units as big-endian bytes. No BOM. */
export function encodeUtf16BE(text: string): Uint8Array {
  const le = encodeUtf16LE(text);
  const out = new Uint8Array(le.length);
  for (let i = 0; i < le.length; i += 2) {
    out[i] = le[i + 1]!;
    out[i + 1] = le[i]!;
  }
  return out;
}

/**
 * UTF-16 in this tool = UTF-16LE without BOM (explicit, platform-independent).
 */
export function encodeUtf16(text: string): Uint8Array {
  return encodeUtf16LE(text);
}

export function encodeWindows1252(
  text: string,
): { ok: true; bytes: Uint8Array } | { ok: false; error: string } {
  const bytes: number[] = [];
  for (const ch of text) {
    const cp = ch.codePointAt(0)!;
    const b = WIN1252_CP_TO_BYTE.get(cp);
    if (b == null) {
      const label =
        cp > 0xffff
          ? `U+${cp.toString(16).toUpperCase()}`
          : `U+${cp.toString(16).toUpperCase().padStart(4, '0')}`;
      return {
        ok: false,
        error: `Character ${label} (“${ch}”) cannot be encoded in Windows-1252.`,
      };
    }
    bytes.push(b);
  }
  return { ok: true, bytes: Uint8Array.from(bytes) };
}

export function encodeTextToBytes(
  text: string,
  encoding: TextEncoding,
): { ok: true; bytes: Uint8Array } | { ok: false; error: string } {
  switch (encoding) {
    case 'utf-8':
      return { ok: true, bytes: encodeUtf8(text) };
    case 'utf-16':
      return { ok: true, bytes: encodeUtf16(text) };
    case 'utf-16le':
      return { ok: true, bytes: encodeUtf16LE(text) };
    case 'utf-16be':
      return { ok: true, bytes: encodeUtf16BE(text) };
    case 'windows-1252':
      return encodeWindows1252(text);
    default:
      return { ok: false, error: 'Unsupported character encoding.' };
  }
}

export function convertBytesToHex(bytes: Uint8Array): string[] {
  const pairs: string[] = [];
  for (let i = 0; i < bytes.length; i += 1) {
    pairs.push(bytes[i]!.toString(16).toUpperCase().padStart(2, '0'));
  }
  return pairs;
}

export function resolveSeparator(
  preset: SeparatorPreset,
  custom: string,
): string {
  switch (preset) {
    case 'space':
      return ' ';
    case 'none':
      return '';
    case 'comma':
      return ',';
    case 'hyphen':
      return '-';
    case 'colon':
      return ':';
    case 'custom':
      return custom;
    default:
      return ' ';
  }
}

export function formatHexOutput(
  pairs: readonly string[],
  separator: string,
): string {
  return pairs.join(separator);
}

export function convertTextToHex(
  text: string,
  encoding: TextEncoding,
  separatorPreset: SeparatorPreset,
  customSeparator: string,
):
  | { ok: true; result: TextToHexResult }
  | { ok: false; error: string } {
  const encoded = encodeTextToBytes(text, encoding);
  if (!encoded.ok) return encoded;

  const pairs = convertBytesToHex(encoded.bytes);
  const sep = resolveSeparator(separatorPreset, customSeparator);
  const hex = formatHexOutput(pairs, sep);
  const empty = text.length === 0;

  return {
    ok: true,
    result: {
      hex: empty ? '' : hex,
      bytes: Array.from(encoded.bytes),
      byteCount: encoded.bytes.length,
      characterCount: countUnicodeCharacters(text),
      codePointCount: countCodePoints(text),
      encoding,
      separatorLabel:
        separatorPreset === 'custom'
          ? `custom “${customSeparator}”`
          : separatorPreset,
      empty,
      summaryText: empty
        ? 'Empty input'
        : `${encoding.toUpperCase()} · ${encoded.bytes.length} bytes · ${hex.length > 120 ? `${hex.slice(0, 117)}…` : hex}`,
    },
  };
}

export function formatResultSummary(
  text: string,
  result: TextToHexResult,
  pageUrl: string,
): string {
  const preview =
    text.length > 80 ? `${JSON.stringify(text.slice(0, 77))}…` : JSON.stringify(text);
  return [
    `Text: ${preview}`,
    `Encoding: ${result.encoding} (no BOM)`,
    `Separator: ${result.separatorLabel}`,
    `Hex: ${result.hex}`,
    pageUrl,
  ].join('\n');
}
