/**
 * Pure glitch-text engine — seeded combining-mark decoration.
 */

import {
  MAX_MARKS_PER_GRAPHEME,
  MAX_OUTPUT_CODEPOINTS,
  MODEL_NOTE,
  type GlitchStyle,
  type GlitchTextResult,
} from './types';
import { ABOVE_MARKS, BELOW_MARKS, MIDDLE_MARKS } from './unicode-marks';

export type GlitchOptions = {
  intensity: number;
  above: boolean;
  middle: boolean;
  below: boolean;
  style: GlitchStyle;
  preserveSpaces: boolean;
  decoratePunctuation: boolean;
  preserveLineBreaks: boolean;
  seed: number;
};

/** Mulberry32 — deterministic 0..1 PRNG. */
export function createRng(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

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

function isWhitespaceOnly(g: string): boolean {
  return /^\s+$/u.test(g) && !/\n|\r/.test(g);
}

function isLineBreak(g: string): boolean {
  return g === '\n' || g === '\r' || g === '\r\n';
}

function isPunctuation(g: string): boolean {
  if (g.length === 0) return false;
  // First code point punctuation / symbol check via Unicode property if available
  try {
    return /^\p{P}$/u.test([...g][0]!) || /^\p{S}$/u.test([...g][0]!);
  } catch {
    return /^[!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]$/.test(g);
  }
}

/** Resolve style into effective direction flags + intensity scale. */
export function resolveStyle(
  style: GlitchStyle,
  above: boolean,
  middle: boolean,
  below: boolean,
  intensity: number
): { above: boolean; middle: boolean; below: boolean; intensity: number } {
  switch (style) {
    case 'classic':
      return { above: true, middle: true, below: true, intensity };
    case 'zalgo':
      return {
        above: true,
        middle: true,
        below: true,
        intensity: Math.min(100, Math.round(intensity * 1.25)),
      };
    case 'light':
      return {
        above: true,
        middle: false,
        below: true,
        intensity: Math.min(intensity, 25),
      };
    case 'heavy':
      return {
        above: true,
        middle: true,
        below: true,
        intensity: Math.max(intensity, 70),
      };
    case 'underline':
      return { above: false, middle: false, below: true, intensity };
    case 'overline':
      return { above: true, middle: false, below: false, intensity };
    case 'strikethrough':
      return { above: false, middle: true, below: false, intensity };
    case 'custom':
    default:
      return { above, middle, below, intensity };
  }
}

/**
 * Map 0–100 intensity to per-grapheme mark budget (0–16).
 * Soft bands: light 0–2, medium 2–5, heavy 5–10, extreme 10–16.
 */
export function marksBudget(intensity: number): number {
  if (!Number.isFinite(intensity) || intensity <= 0) return 0;
  const t = Math.min(100, Math.max(0, intensity)) / 100;
  return Math.min(
    MAX_MARKS_PER_GRAPHEME,
    Math.round(t * MAX_MARKS_PER_GRAPHEME)
  );
}

function pickMarks(
  pool: readonly string[],
  count: number,
  rng: () => number
): string {
  if (count <= 0 || pool.length === 0) return '';
  let out = '';
  for (let i = 0; i < count; i++) {
    out += pool[Math.floor(rng() * pool.length)]!;
  }
  return out;
}

export function generateGlitchText(
  input: string,
  options: GlitchOptions
): {
  output: string;
  marksAdded: number;
  truncatedByOutputLimit: boolean;
  directions: { above: boolean; middle: boolean; below: boolean };
} {
  const resolved = resolveStyle(
    options.style,
    options.above,
    options.middle,
    options.below,
    options.intensity
  );
  const budget = marksBudget(resolved.intensity);
  const rng = createRng(options.seed >>> 0);
  const graphemes = segmentGraphemes(input);

  if (budget === 0 || (!resolved.above && !resolved.middle && !resolved.below)) {
    return {
      output: input,
      marksAdded: 0,
      truncatedByOutputLimit: false,
      directions: {
        above: resolved.above,
        middle: resolved.middle,
        below: resolved.below,
      },
    };
  }

  const activePools: { pool: readonly string[]; weight: number }[] = [];
  if (resolved.above) activePools.push({ pool: ABOVE_MARKS, weight: 1 });
  if (resolved.middle) activePools.push({ pool: MIDDLE_MARKS, weight: 1 });
  if (resolved.below) activePools.push({ pool: BELOW_MARKS, weight: 1 });

  let output = '';
  let marksAdded = 0;
  let truncated = false;

  for (const g of graphemes) {
    if (isLineBreak(g)) {
      if (options.preserveLineBreaks) {
        output += g;
      } else {
        output += ' ';
      }
      continue;
    }

    if (options.preserveSpaces && isWhitespaceOnly(g)) {
      output += g;
      continue;
    }

    if (!options.decoratePunctuation && isPunctuation(g)) {
      output += g;
      continue;
    }

    // Distribute budget across active pools (random split)
    const counts = activePools.map(() => 0);
    for (let i = 0; i < budget; i++) {
      const idx = Math.floor(rng() * activePools.length);
      counts[idx]!++;
    }

    let decorated = g;
    for (let i = 0; i < activePools.length; i++) {
      const chunk = pickMarks(activePools[i]!.pool, counts[i]!, rng);
      decorated += chunk;
      marksAdded += counts[i]!;
    }

    // Enforce output limit by code points
    const nextLen = [...output].length + [...decorated].length;
    if (nextLen > MAX_OUTPUT_CODEPOINTS) {
      truncated = true;
      break;
    }
    output += decorated;
  }

  return {
    output,
    marksAdded,
    truncatedByOutputLimit: truncated,
    directions: {
      above: resolved.above,
      middle: resolved.middle,
      below: resolved.below,
    },
  };
}

export function calculateGlitchText(
  text: string,
  options: GlitchOptions
): GlitchTextResult {
  const graphemes = segmentGraphemes(text);
  const gen = generateGlitchText(text, options);
  return {
    output: gen.output,
    inputGraphemes: graphemes.length,
    outputCodePoints: [...gen.output].length,
    marksAdded: gen.marksAdded,
    truncatedByOutputLimit: gen.truncatedByOutputLimit,
    style: options.style,
    intensity: options.intensity,
    directions: gen.directions,
    modelNote: MODEL_NOTE,
  };
}

export function formatResultSummary(
  result: GlitchTextResult,
  original: string,
  pageUrl: string
): string {
  const preview =
    result.output.length > 500
      ? `${result.output.slice(0, 500)}…`
      : result.output;
  return [
    'Glitch Text Generator',
    'Omega Calculators',
    '',
    `Original: ${original}`,
    `Style: ${result.style} · intensity ${result.intensity}`,
    '',
    preview,
    '',
    result.modelNote,
    '',
    pageUrl,
  ].join('\n');
}
