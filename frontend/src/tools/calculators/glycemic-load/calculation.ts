/**
 * Glycemic Load (GL) = GI × available carbohydrate (g) / 100
 *
 * Portion GL bands commonly used with International Tables / Sydney GI:
 * - Low ≤ 10
 * - Medium 11–19
 * - High ≥ 20
 *
 * Educational only — use available (digestible) carbohydrate grams.
 */

import type { GlBand, GlycemicLoadResult } from './types';

export function glycemicLoad(gi: number, carbsGrams: number): number {
  return (gi * carbsGrams) / 100;
}

export function classifyGl(gl: number): { band: GlBand; bandLabel: string } {
  if (gl <= 10) return { band: 'low', bandLabel: 'Low GL' };
  if (gl <= 19) return { band: 'medium', bandLabel: 'Medium GL' };
  return { band: 'high', bandLabel: 'High GL' };
}

export function roundGl(value: number): number {
  return Math.round(value * 10) / 10;
}

export function calculateGlycemicLoad(input: {
  gi: number;
  carbsGrams: number;
}): GlycemicLoadResult {
  const gl = glycemicLoad(input.gi, input.carbsGrams);
  const { band, bandLabel } = classifyGl(gl);
  const rounded = roundGl(gl);
  return {
    gi: input.gi,
    carbsGrams: input.carbsGrams,
    gl,
    band,
    bandLabel,
    formattedGl: rounded.toFixed(1),
    disclaimer:
      'GL = GI × available carbohydrate grams ÷ 100. Educational estimate — not medical advice. Prefer available (digestible) carbs when known.',
  };
}
