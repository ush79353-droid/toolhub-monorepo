/**
 * Reverse Text — pure client-side transforms (grapheme-aware when possible).
 */

import type {
  PalindromeVerdict,
  ReverseMode,
  ReverseTextResult,
  TextStats,
} from './types';

/** Practical soft limit — warn/reject above this (do not silently truncate). */
export const MAX_INPUT_CHARS = 100_000;

type SegmenterLike = {
  segment(input: string): Iterable<{ segment: string }>;
};

function getGraphemeSegmenter(): SegmenterLike | null {
  try {
    // Intl.Segmenter is available in modern browsers / Node 16+
    const Ctor = (
      Intl as unknown as {
        Segmenter?: new (
          locales?: string | string[],
          options?: { granularity: string }
        ) => SegmenterLike;
      }
    ).Segmenter;
    if (!Ctor) return null;
    return new Ctor(undefined, { granularity: 'grapheme' });
  } catch {
    return null;
  }
}

/**
 * Split into user-perceived graphemes.
 * Fallback: Array.from (code points) — better than UTF-16 units, weaker than Segmenter.
 */
export function splitGraphemes(text: string): string[] {
  const seg = getGraphemeSegmenter();
  if (seg) {
    return Array.from(seg.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

export function reverseGraphemes(text: string): string {
  return splitGraphemes(text).reverse().join('');
}

export function reverseWordOrder(text: string): string {
  if (text === '') return '';
  return text
    .split('\n')
    .map((line) => {
      const words = line.match(/\S+/g);
      if (!words || words.length === 0) return line;
      const lead = line.match(/^\s*/)?.[0] ?? '';
      const trail = line.match(/\s*$/)?.[0] ?? '';
      return `${lead}${[...words].reverse().join(' ')}${trail}`;
    })
    .join('\n');
}

export function reverseLettersInWords(text: string): string {
  return text.replace(/\S+/g, (w) => reverseGraphemes(w));
}

export function reverseLineOrder(text: string): string {
  const lines = text.split('\n');
  return lines.reverse().join('\n');
}

export function reverseEachLine(text: string): string {
  return text
    .split('\n')
    .map((line) => reverseGraphemes(line))
    .join('\n');
}

/**
 * Basic sentence split on .!? followed by space/end. Not a full NLP parser.
 */
export function reverseSentenceOrder(text: string): string {
  const parts: string[] = [];
  const re = /[^.!?]+(?:[.!?]+|$)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    const chunk = m[0];
    if (chunk.trim() !== '') parts.push(chunk.trim());
  }
  if (parts.length <= 1) return text;
  return parts.reverse().join(' ');
}

export function reverseDigits(text: string): string {
  return text.replace(/\d+/g, (run) => [...run].reverse().join(''));
}

/**
 * Limited Latin mirror map for decorative "mirror-style" output.
 * Unsupported chars are left as-is and reported.
 */
const MIRROR_MAP: Record<string, string> = {
  a: 'ɒ',
  b: 'd',
  c: 'ɔ',
  d: 'b',
  e: 'ɘ',
  f: 'ʇ',
  g: 'ǫ',
  h: 'ʜ',
  i: 'i',
  j: 'ꞁ',
  k: 'ʞ',
  l: 'l',
  m: 'm',
  n: 'n',
  o: 'o',
  p: 'q',
  q: 'p',
  r: 'ɿ',
  s: 'ƨ',
  t: 'ƚ',
  u: 'u',
  v: 'v',
  w: 'w',
  x: 'x',
  y: 'ʏ',
  z: 'z',
  A: 'A',
  B: '𐐒',
  C: 'Ɔ',
  D: 'ᗡ',
  E: 'Ǝ',
  F: 'ᖵ',
  G: 'Ǝ',
  H: 'H',
  I: 'I',
  J: 'Ⴑ',
  K: 'ꓘ',
  L: '⅃',
  M: 'M',
  N: 'N',
  O: 'O',
  P: 'ꟼ',
  Q: 'Ὁ',
  R: 'ᴚ',
  S: 'S',
  T: 'T',
  U: 'U',
  V: 'V',
  W: 'W',
  X: 'X',
  Y: 'Y',
  Z: 'Z',
};

export function mirrorStyleText(text: string): {
  output: string;
  unsupported: string[];
} {
  const unsupported = new Set<string>();
  const graphemes = splitGraphemes(text);
  const mapped = graphemes.map((g) => {
    if (g.length === 1 && MIRROR_MAP[g]) return MIRROR_MAP[g]!;
    if (/^\s$/.test(g) || /[0-9.,!?'"()\-]/.test(g)) return g;
    if (g.length === 1 && /[A-Za-z]/.test(g) && !MIRROR_MAP[g]) {
      unsupported.add(g);
      return g;
    }
    if (!/^\s$/.test(g) && !/[0-9.,!?'"()\-]/.test(g) && !MIRROR_MAP[g]) {
      // non-mapped letters / emoji etc.
      if (/[A-Za-z]/.test(g) || g.length > 1) unsupported.add(g);
    }
    return g;
  });
  return {
    output: mapped.reverse().join(''),
    unsupported: [...unsupported],
  };
}

export function applyReverseMode(
  text: string,
  mode: ReverseMode
): { output: string; mirrorUnsupported: string[] } {
  switch (mode) {
    case 'entire':
      return { output: reverseGraphemes(text), mirrorUnsupported: [] };
    case 'wordOrder':
      return { output: reverseWordOrder(text), mirrorUnsupported: [] };
    case 'lettersInWords':
      return { output: reverseLettersInWords(text), mirrorUnsupported: [] };
    case 'lineOrder':
      return { output: reverseLineOrder(text), mirrorUnsupported: [] };
    case 'eachLine':
      return { output: reverseEachLine(text), mirrorUnsupported: [] };
    case 'sentenceOrder':
      return { output: reverseSentenceOrder(text), mirrorUnsupported: [] };
    case 'digits':
      return { output: reverseDigits(text), mirrorUnsupported: [] };
    case 'mirror': {
      const m = mirrorStyleText(text);
      return { output: m.output, mirrorUnsupported: m.unsupported };
    }
  }
}

export function computeTextStats(text: string): TextStats {
  const graphemes = splitGraphemes(text);
  const codePoints = Array.from(text).length;
  const words = (text.match(/\S+/g) || []).length;
  const lines = text === '' ? 0 : text.split('\n').length;
  const sentences = (text.match(/[^.!?]+[.!?]+|[^.!?\s][^.!?]*$/g) || [])
    .map((s) => s.trim())
    .filter(Boolean).length;
  const nonWhitespace = (text.match(/\S/g) || []).length;
  return {
    codeUnits: text.length,
    codePoints,
    graphemes: graphemes.length,
    words,
    lines,
    sentences,
    nonWhitespace,
  };
}

export function normalizeForPalindrome(
  text: string,
  opts: {
    ignoreCase: boolean;
    ignoreSpaces: boolean;
    ignorePunctuation: boolean;
    normalizeUnicode: boolean;
  }
): string {
  let s = text;
  if (opts.normalizeUnicode) {
    s = s.normalize('NFC');
  }
  if (opts.ignoreCase) s = s.toLowerCase();
  if (opts.ignoreSpaces) s = s.replace(/\s+/g, '');
  if (opts.ignorePunctuation) {
    s = s.replace(/[^\p{L}\p{N}]/gu, '');
  }
  return s;
}

export function checkPalindrome(
  text: string,
  opts: {
    ignoreCase: boolean;
    ignoreSpaces: boolean;
    ignorePunctuation: boolean;
    normalizeUnicode: boolean;
  }
): { verdict: PalindromeVerdict; normalized: string } {
  if (text.trim() === '') {
    return { verdict: 'empty', normalized: '' };
  }
  const normalized = normalizeForPalindrome(text, opts);
  if (normalized.length === 0) {
    return { verdict: 'empty', normalized };
  }
  const g = splitGraphemes(normalized);
  const rev = [...g].reverse().join('');
  return {
    verdict: g.join('') === rev ? 'palindrome' : 'not_palindrome',
    normalized,
  };
}

export function computeReverseText(args: {
  text: string;
  mode: ReverseMode;
  showPalindrome: boolean;
  ignoreCase: boolean;
  ignoreSpaces: boolean;
  ignorePunctuation: boolean;
  normalizeUnicode: boolean;
}): ReverseTextResult {
  const { output, mirrorUnsupported } = applyReverseMode(args.text, args.mode);
  const stats = computeTextStats(args.text);
  let palindrome: PalindromeVerdict | null = null;
  let palindromeNormalized: string | null = null;
  if (args.showPalindrome) {
    const p = checkPalindrome(args.text, {
      ignoreCase: args.ignoreCase,
      ignoreSpaces: args.ignoreSpaces,
      ignorePunctuation: args.ignorePunctuation,
      normalizeUnicode: args.normalizeUnicode,
    });
    palindrome = p.verdict;
    palindromeNormalized = p.normalized || null;
  }
  return {
    mode: args.mode,
    output,
    stats,
    palindrome,
    palindromeNormalized,
    mirrorUnsupported,
  };
}

export function formatResultSummary(
  result: ReverseTextResult,
  original: string,
  pageUrl: string
): string {
  return [
    'Omega Calculators',
    'Reverse Text Generator',
    '',
    'Original:',
    original,
    '',
    'Reversed:',
    result.output,
    '',
    `Mode: ${result.mode}`,
    '',
    pageUrl,
  ].join('\n');
}
