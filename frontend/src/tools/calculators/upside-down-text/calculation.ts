import { UPSIDE_DOWN_MAP } from './unicode-mappings';
import {
  MAX_INPUT_CHARS,
  MODEL_NOTE,
  type TextOrderMode,
  type UpsideDownTextResult,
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

export function reverseGraphemes(text: string): string {
  return segmentGraphemes(text).reverse().join('');
}

/**
 * Map a single grapheme. Multi-code-point clusters (emoji ZWJ, accents as
 * separate marks) are preserved whole when no single-char map exists.
 */
export function mapUpsideDownCharacter(grapheme: string): {
  out: string;
  mapped: boolean;
} {
  if (grapheme === '') return { out: '', mapped: true };
  if (grapheme === '\n' || grapheme === '\r' || grapheme === '\r\n') {
    return { out: grapheme, mapped: true };
  }
  if (grapheme === '\t' || grapheme === ' ') {
    return { out: grapheme, mapped: true };
  }
  // Prefer exact grapheme key, then first code point for single-letter maps
  const direct = UPSIDE_DOWN_MAP[grapheme];
  if (direct != null) return { out: direct, mapped: true };

  const cps = [...grapheme];
  if (cps.length === 1) {
    const m = UPSIDE_DOWN_MAP[cps[0]!];
    if (m != null) return { out: m, mapped: true };
    return { out: grapheme, mapped: false };
  }
  // Complex cluster: leave intact (do not corrupt emoji / combining sequences)
  return { out: grapheme, mapped: false };
}

export function convertUpsideDownText(
  text: string,
  mode: TextOrderMode
): { text: string; unsupported: number } {
  if (text === '') return { text: '', unsupported: 0 };

  // Line-independent processing: reverse each line, keep paragraph order
  const lines = text.split(/(\r\n|\n|\r)/);
  let unsupported = 0;
  const outParts: string[] = [];

  for (const part of lines) {
    if (part === '\n' || part === '\r' || part === '\r\n') {
      outParts.push(part);
      continue;
    }
    outParts.push(transformTextLine(part, mode, (n) => {
      unsupported += n;
    }));
  }

  return { text: outParts.join(''), unsupported };
}

export function transformTextLine(
  line: string,
  mode: TextOrderMode,
  onUnsupported?: (n: number) => void
): string {
  const graphemes = segmentGraphemes(line);
  let unsup = 0;
  const mapped = graphemes.map((g) => {
    const r = mapUpsideDownCharacter(g);
    if (!r.mapped) unsup += 1;
    return r.out;
  });
  onUnsupported?.(unsup);
  if (mode === 'reversed') {
    return mapped.reverse().join('');
  }
  return mapped.join('');
}

export function transformMultilineText(
  text: string,
  mode: TextOrderMode
): string {
  return convertUpsideDownText(text, mode).text;
}

export function countCharacters(text: string): number {
  return [...text].length;
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/u).filter(Boolean).length;
}

export function countUnsupportedCharacters(
  text: string,
  mode: TextOrderMode
): number {
  return convertUpsideDownText(text, mode).unsupported;
}

export function calculateUpsideDownText(args: {
  text: string;
  mode: TextOrderMode;
}): UpsideDownTextResult {
  const characterCount = countCharacters(args.text);
  const graphemeCount = segmentGraphemes(args.text).length;
  const wordCount = countWords(args.text);
  const truncatedRejected = characterCount > MAX_INPUT_CHARS;

  if (truncatedRejected || args.text.length === 0) {
    return {
      originalText: args.text,
      transformedText: '',
      mode: args.mode,
      characterCount,
      graphemeCount,
      wordCount,
      unsupportedCharacterCount: 0,
      truncatedRejected,
      modelNote: MODEL_NOTE,
    };
  }

  const { text: transformedText, unsupported } = convertUpsideDownText(
    args.text,
    args.mode
  );

  return {
    originalText: args.text,
    transformedText,
    mode: args.mode,
    characterCount,
    graphemeCount,
    wordCount,
    unsupportedCharacterCount: unsupported,
    truncatedRejected: false,
    modelNote: MODEL_NOTE,
  };
}

export function formatShareText(result: UpsideDownTextResult): string {
  return [
    'Upside-Down Text Generator — Omega Calculators',
    `Mode: ${result.mode}`,
    '',
    'Original Text:',
    result.originalText,
    '',
    'Upside-Down Text:',
    result.transformedText,
    '',
    result.modelNote,
  ].join('\n');
}

export function formatResultSummary(
  result: UpsideDownTextResult,
  pageUrl: string
): string {
  return `${formatShareText(result)}\n${pageUrl}`;
}
