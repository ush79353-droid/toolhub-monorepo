/**
 * Wingdings Translator engine (pure — no React / HTTP / Mongo).
 */

import {
  UNICODE_TO_WINGDINGS_BYTE,
  WINGDINGS_BYTE_TO_UNICODE,
} from './mappings';
import {
  DISCLAIMER,
  MODEL_NOTE,
  modeLabel,
  type TranslationMode,
  type WingdingsCharResult,
  type WingdingsResult,
} from './types';

/** Map one Latin/Windows byte character to Unicode Wingdings equivalent. */
export function textCharToWingdings(ch: string): WingdingsCharResult {
  if (ch.length === 0) {
    return { source: ch, output: ch, supported: true };
  }
  // Only BMP single-code-unit Latin / CP1252-range chars map via byte table.
  const code = ch.codePointAt(0)!;
  if (code > 0xff || [...ch].length !== 1) {
    return { source: ch, output: ch, supported: false };
  }
  const uni = WINGDINGS_BYTE_TO_UNICODE.get(code);
  if (uni == null) {
    return { source: ch, output: ch, supported: false };
  }
  return {
    source: ch,
    output: String.fromCodePoint(uni),
    supported: true,
  };
}

/** Map one Unicode Wingdings-equivalent glyph back to Latin byte char. */
export function wingdingsCharToText(ch: string): WingdingsCharResult {
  if (ch.length === 0) {
    return { source: ch, output: ch, supported: true };
  }
  const code = ch.codePointAt(0)!;
  const full = String.fromCodePoint(code);
  // Already a mapped Latin byte that equals its Unicode (e.g. space).
  if (WINGDINGS_BYTE_TO_UNICODE.get(code) === code) {
    return { source: full, output: full, supported: true };
  }
  const byte = UNICODE_TO_WINGDINGS_BYTE.get(code);
  if (byte == null) {
    // Pass through unmapped Unicode; mark unsupported.
    return { source: full, output: full, supported: false };
  }
  return {
    source: full,
    output: String.fromCharCode(byte),
    supported: true,
  };
}

export function convertTextToWingdings(text: string): {
  output: string;
  chars: WingdingsCharResult[];
  unsupportedCount: number;
} {
  const chars: WingdingsCharResult[] = [];
  let unsupportedCount = 0;
  for (const ch of text) {
    const r = textCharToWingdings(ch);
    if (!r.supported) unsupportedCount += 1;
    chars.push(r);
  }
  return {
    output: chars.map((c) => c.output).join(''),
    chars,
    unsupportedCount,
  };
}

export function convertWingdingsToText(text: string): {
  output: string;
  chars: WingdingsCharResult[];
  unsupportedCount: number;
} {
  const chars: WingdingsCharResult[] = [];
  let unsupportedCount = 0;
  for (const ch of text) {
    const r = wingdingsCharToText(ch);
    if (!r.supported) unsupportedCount += 1;
    chars.push(r);
  }
  return {
    output: chars.map((c) => c.output).join(''),
    chars,
    unsupportedCount,
  };
}

export function convertWingdings(
  text: string,
  mode: TranslationMode
): {
  output: string;
  chars: WingdingsCharResult[];
  unsupportedCount: number;
} {
  return mode === 'text-to-wingdings'
    ? convertTextToWingdings(text)
    : convertWingdingsToText(text);
}

export function generateWingdingsResult(
  text: string,
  mode: TranslationMode
): WingdingsResult {
  const { output, chars, unsupportedCount } = convertWingdings(text, mode);
  const label = modeLabel(mode);
  return {
    output,
    mode,
    modeLabel: label,
    chars,
    unsupportedCount,
    summaryText: [
      'Wingdings Translator',
      `Mode: ${label}`,
      unsupportedCount
        ? `Unsupported characters: ${unsupportedCount}`
        : null,
      '',
      output,
    ]
      .filter((line) => line != null)
      .join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: WingdingsResult,
  pageUrl: string
): string {
  return `${result.summaryText}\n${pageUrl}`;
}

/** Reference rows for the guide (sorted by Wingdings byte). */
export function mappingReferenceRows(): readonly {
  latin: string;
  byteHex: string;
  unicodeHex: string;
  glyph: string;
}[] {
  const rows = [];
  for (const [b, u] of WINGDINGS_BYTE_TO_UNICODE) {
    rows.push({
      latin: b === 0x20 ? '␠' : String.fromCharCode(b),
      byteHex: `0x${b.toString(16).toUpperCase().padStart(2, '0')}`,
      unicodeHex: `U+${u.toString(16).toUpperCase()}`,
      glyph: String.fromCodePoint(u),
    });
  }
  return rows;
}
