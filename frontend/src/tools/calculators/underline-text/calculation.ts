import {
  GENERATOR_UNDERLINE_MARKS,
  MAX_INPUT_CHARS,
  MODEL_NOTE,
  STYLE_META,
  type TextCaseMode,
  type UnderlineStyle,
  type UnderlineTextResult,
  type UnderlineVariant,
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

export function isLineBreakGrapheme(g: string): boolean {
  return g === '\n' || g === '\r' || g === '\r\n';
}

export function isTabGrapheme(g: string): boolean {
  return g === '\t';
}

export function isOrdinarySpace(g: string): boolean {
  return g === ' ';
}

/** Strip only this generator's underline combining marks from a grapheme. */
export function stripGeneratorUnderlineMarks(grapheme: string): string {
  if (!grapheme) return grapheme;
  const cps = [...grapheme];
  const kept = cps.filter((cp) => !GENERATOR_UNDERLINE_MARKS.has(cp));
  return kept.join('');
}

export function applyCase(text: string, mode: TextCaseMode): string {
  switch (mode) {
    case 'upper':
      return text.toLocaleUpperCase();
    case 'lower':
      return text.toLocaleLowerCase();
    case 'title':
      return text.replace(/\S+/gu, (w) => {
        const chars = [...w];
        if (chars.length === 0) return w;
        const first = chars[0]!.toLocaleUpperCase();
        const rest = chars.slice(1).join('').toLocaleLowerCase();
        return first + rest;
      });
    default:
      return text;
  }
}

export function countCharacters(text: string): number {
  return [...text].length;
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/u).filter(Boolean).length;
}

/**
 * Apply a combining underline mark to eligible graphemes.
 * Never marks newlines or tabs. Spaces only when underlineSpaces is true.
 */
export function applyCombiningUnderline(
  text: string,
  mark: string,
  underlineSpaces: boolean
): string {
  if (text === '') return '';
  const parts = segmentGraphemes(text);
  let out = '';
  for (const raw of parts) {
    if (isLineBreakGrapheme(raw) || isTabGrapheme(raw)) {
      out += raw;
      continue;
    }
    const base = stripGeneratorUnderlineMarks(raw);
    if (base === '') {
      out += raw;
      continue;
    }
    if (isOrdinarySpace(base)) {
      out += underlineSpaces ? base + mark : base;
      continue;
    }
    // Other whitespace (e.g. NBSP): leave unmarked for predictability
    if (/^\s+$/u.test(base)) {
      out += base;
      continue;
    }
    out += base + mark;
  }
  return out;
}

export function generateContinuousUnderline(text: string): string {
  return applyCombiningUnderline(text, '\u0332', true);
}

export function generateSeparatedUnderline(text: string): string {
  return applyCombiningUnderline(text, '\u0332', false);
}

export function generateDoubleUnderline(text: string): string {
  return applyCombiningUnderline(text, '\u0333', false);
}

export function generateWavyUnderline(text: string): string {
  return applyCombiningUnderline(text, '\u0330', false);
}

export function generateDottedUnderline(text: string): string {
  return applyCombiningUnderline(text, '\u0323', false);
}

export function generateUnderlineVariants(
  text: string,
  underlineSpacesOverride: boolean
): UnderlineVariant[] {
  return STYLE_META.map((meta) => {
    const spaces =
      meta.id === 'continuous'
        ? true
        : meta.id === 'separated'
          ? false
          : underlineSpacesOverride || meta.underlineSpaces;
    return {
      id: meta.id,
      label: meta.label,
      description: meta.description,
      output: applyCombiningUnderline(text, meta.mark, spaces),
    };
  });
}

/** Remove only generator underline marks from an entire string. */
export function removeGeneratorUnderlines(text: string): string {
  return segmentGraphemes(text)
    .map((g) => stripGeneratorUnderlineMarks(g))
    .join('');
}

export function calculateUnderlineText(args: {
  text: string;
  caseMode: TextCaseMode;
  underlineSpacesOverride: boolean;
}): UnderlineTextResult {
  const graphemeCount = segmentGraphemes(args.text).length;
  const characterCount = countCharacters(args.text);
  const wordCount = countWords(args.text);
  const truncatedRejected = characterCount > MAX_INPUT_CHARS;

  if (truncatedRejected || args.text.length === 0) {
    return {
      originalText: args.text,
      displaySource: '',
      variants: [],
      characterCount,
      graphemeCount,
      wordCount,
      truncatedRejected,
      modelNote: MODEL_NOTE,
    };
  }

  const displaySource = applyCase(args.text, args.caseMode);
  const variants = generateUnderlineVariants(
    displaySource,
    args.underlineSpacesOverride
  );

  return {
    originalText: args.text,
    displaySource,
    variants,
    characterCount,
    graphemeCount,
    wordCount,
    truncatedRejected: false,
    modelNote: MODEL_NOTE,
  };
}

export function formatCopyAll(variants: UnderlineVariant[]): string {
  return variants.map((v) => `${v.label}:\n${v.output}`).join('\n\n');
}

export function formatResultSummary(
  result: UnderlineTextResult,
  pageUrl: string
): string {
  const lines = [
    'Underline Text Generator — Omega Calculators',
    `Original: ${result.originalText}`,
    '',
  ];
  for (const v of result.variants) {
    lines.push(`${v.label}:\n${v.output}`, '');
  }
  lines.push(result.modelNote, pageUrl);
  return lines.join('\n');
}

export function styleById(
  variants: UnderlineVariant[],
  id: UnderlineStyle
): UnderlineVariant | undefined {
  return variants.find((v) => v.id === id);
}
