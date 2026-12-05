/**
 * Mirror text transforms — pure engine (no React / HTTP / Mongo).
 */

import { MIRROR_MAP } from './unicode-mappings';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type MirrorMode,
  type MirrorTextResult,
} from './types';

export function segmentGraphemes(text: string): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    try {
      const seg = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
      return [...seg.segment(text)].map((s) => s.segment);
    } catch {
      // fall through
    }
  }
  return Array.from(text);
}

export function reverseText(text: string): string {
  return segmentGraphemes(text).reverse().join('');
}

export function mapMirrorCharacter(grapheme: string): {
  out: string;
  mapped: boolean;
} {
  if (grapheme === '') return { out: '', mapped: true };
  if (
    grapheme === '\n' ||
    grapheme === '\r' ||
    grapheme === '\r\n' ||
    grapheme === '\t' ||
    grapheme === ' '
  ) {
    return { out: grapheme, mapped: true };
  }
  const direct = MIRROR_MAP[grapheme];
  if (direct != null) return { out: direct, mapped: true };
  const cps = [...grapheme];
  if (cps.length === 1) {
    const m = MIRROR_MAP[cps[0]!];
    if (m != null) return { out: m, mapped: true };
    return { out: grapheme, mapped: false };
  }
  return { out: grapheme, mapped: false };
}

export function mirrorCharacters(text: string): {
  text: string;
  unsupported: number;
} {
  let unsupported = 0;
  const out = segmentGraphemes(text)
    .map((g) => {
      const r = mapMirrorCharacter(g);
      if (!r.mapped && g.trim() !== '') unsupported += 1;
      return r.out;
    })
    .join('');
  return { text: out, unsupported };
}

/** Reverse graphemes within each whitespace-separated word; keep separators. */
export function reverseEachWord(text: string): string {
  return text.replace(/[^\s]+/gu, (word) => reverseText(word));
}

/** Reverse order of whitespace-separated words; keep leading/trailing space. */
export function reverseWordOrder(text: string): string {
  const lead = text.match(/^\s*/u)?.[0] ?? '';
  const trail = text.match(/\s*$/u)?.[0] ?? '';
  const end =
    trail.length > 0 ? text.length - trail.length : text.length;
  const core = text.slice(lead.length, end);
  if (!core) return text;
  const plain = core.split(/\s+/u).filter(Boolean).reverse().join(' ');
  return `${lead}${plain}${trail}`;
}

/** Map mirrors then reverse graphemes (classic “mirror writing” string). */
export function mirrorWordsAndText(text: string): {
  text: string;
  unsupported: number;
} {
  const mapped = mirrorCharacters(text);
  return {
    text: reverseText(mapped.text),
    unsupported: mapped.unsupported,
  };
}

export function transformMirrorText(
  text: string,
  mode: MirrorMode
): { text: string; unsupported: number } {
  switch (mode) {
    case 'reverse-text':
      return { text: reverseText(text), unsupported: 0 };
    case 'mirror-characters':
      return mirrorCharacters(text);
    case 'reverse-each-word':
      return { text: reverseEachWord(text), unsupported: 0 };
    case 'reverse-word-order':
      return { text: reverseWordOrder(text), unsupported: 0 };
    case 'mirror-words-and-text':
      return mirrorWordsAndText(text);
  }
}

export function countCharacters(text: string): number {
  return segmentGraphemes(text).length;
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/u).filter(Boolean).length;
}

/** Process each line independently for reverse/mirror; keep newlines. */
export function transformMultiline(
  text: string,
  mode: MirrorMode
): { text: string; unsupported: number } {
  if (text === '') return { text: '', unsupported: 0 };
  const parts = text.split(/(\r\n|\n|\r)/);
  let unsupported = 0;
  const out: string[] = [];
  for (const part of parts) {
    if (part === '\n' || part === '\r' || part === '\r\n') {
      out.push(part);
      continue;
    }
    const r = transformMirrorText(part, mode);
    unsupported += r.unsupported;
    out.push(r.text);
  }
  return { text: out.join(''), unsupported };
}

export function convertMirrorText(
  text: string,
  mode: MirrorMode
): MirrorTextResult {
  const { text: output, unsupported } = transformMultiline(text, mode);
  return {
    mode,
    output,
    inputGraphemes: countCharacters(text),
    outputGraphemes: countCharacters(output),
    wordCount: countWords(text),
    unsupportedMapped: unsupported,
    summaryText: [
      'Mirror Text Generator',
      `Mode: ${mode}`,
      `Input: ${text}`,
      `Output: ${output}`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: MirrorTextResult,
  pageUrl: string,
  originalInput = ''
): string {
  const clip = (s: string) =>
    s.length > 200 ? `${s.slice(0, 200)}…` : s;
  return [
    'Mirror Text Generator',
    `Mode: ${result.mode}`,
    originalInput ? `Input: ${clip(originalInput)}` : null,
    `Output: ${clip(result.output)}`,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
