/**
 * Text → binary. Reuses encodeTextToBytes from text-to-hexadecimal.
 */

import {
  countCodePoints,
  countUnicodeCharacters,
  encodeTextToBytes,
} from '@/tools/calculators/text-to-hexadecimal/calculation';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type SeparatorPreset,
  type TextEncoding,
  type TextToBinaryResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export function convertByteToBinary(byte: number): string {
  return (byte & 0xff).toString(2).padStart(8, '0');
}

export function convertBytesToBinary(bytes: Uint8Array): string[] {
  const groups: string[] = [];
  for (let i = 0; i < bytes.length; i += 1) {
    groups.push(convertByteToBinary(bytes[i]!));
  }
  return groups;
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
    case 'custom':
      return custom;
    default:
      return ' ';
  }
}

export function formatBinaryOutput(
  groups: readonly string[],
  separator: string,
): string {
  return groups.join(separator);
}

export function convertTextToBinary(
  text: string,
  encoding: TextEncoding,
  separatorPreset: SeparatorPreset,
  customSeparator: string,
):
  | { ok: true; result: TextToBinaryResult }
  | { ok: false; error: string } {
  const encoded = encodeTextToBytes(text, encoding);
  if (!encoded.ok) return encoded;

  const groups = convertBytesToBinary(encoded.bytes);
  const sep = resolveSeparator(separatorPreset, customSeparator);
  const binary = formatBinaryOutput(groups, sep);
  const empty = text.length === 0;
  const bitCount = encoded.bytes.length * 8;

  return {
    ok: true,
    result: {
      binary: empty ? '' : binary,
      bytes: Array.from(encoded.bytes),
      byteCount: encoded.bytes.length,
      bitCount,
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
        : `${encoding.toUpperCase()} · ${encoded.bytes.length} bytes · ${bitCount} bits · ${binary.length > 120 ? `${binary.slice(0, 117)}…` : binary}`,
    },
  };
}

export function formatResultSummary(
  text: string,
  result: TextToBinaryResult,
  pageUrl: string,
): string {
  const preview =
    text.length > 80
      ? `${JSON.stringify(text.slice(0, 77))}…`
      : JSON.stringify(text);
  return [
    `Text: ${preview}`,
    `Encoding: ${result.encoding} (no BOM)`,
    `Separator: ${result.separatorLabel}`,
    `Binary: ${result.binary}`,
    pageUrl,
  ].join('\n');
}
