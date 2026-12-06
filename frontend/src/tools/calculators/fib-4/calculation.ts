/**
 * FIB-4 (Sterling et al. 2006) and companion APRI (Wai et al. 2003).
 *
 * FIB-4 = (age × AST) / (platelets_×10^9/L × √ALT)
 * APRI = ((AST / AST_ULN) / platelets_×10^9/L) × 100
 *
 * This tool uses fixed AST ULN = 40 U/L for embedded APRI (no ULN field in screenshot).
 * Platelet units 10³/µL, /mm³, and ×10⁹/L are numerically equivalent for whole blood counts.
 *
 * Sources:
 * - Sterling et al. Hepatology 2006 (FIB-4): https://pubmed.ncbi.nlm.nih.gov/16729309/
 * - Wai et al. Hepatology 2003 (APRI)
 *
 * Educational noninvasive indices — not a fibrosis diagnosis.
 */

import type { Fib4Result, PlateletUnit } from './types';

export const AST_ULN_DEFAULT = 40;

export function plateletsToX10e9PerL(
  value: number,
  _unit: PlateletUnit,
): number {
  // All three common count units are numerically identical for this use.
  return value;
}

export function computeFib4(
  ageYears: number,
  ast: number,
  alt: number,
  plateletsX10e9: number,
): number {
  return (ageYears * ast) / (plateletsX10e9 * Math.sqrt(alt));
}

export function computeApri(
  ast: number,
  plateletsX10e9: number,
  astUln: number = AST_ULN_DEFAULT,
): number {
  return ((ast / astUln) / plateletsX10e9) * 100;
}

export function formatScore(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return rounded.toFixed(2).replace(/\.?0+$/, '') || '0';
}

export function calculateFib4(input: {
  ageYears: number;
  ast: number;
  alt: number;
  plateletsX10e9: number;
}): Fib4Result | null {
  const { ageYears, ast, alt, plateletsX10e9 } = input;
  if (
    !(ageYears > 0) ||
    !(ast >= 0) ||
    !(alt > 0) ||
    !(plateletsX10e9 > 0)
  ) {
    return null;
  }
  const fib4 = computeFib4(ageYears, ast, alt, plateletsX10e9);
  const apri = computeApri(ast, plateletsX10e9);
  if (!Number.isFinite(fib4) || !Number.isFinite(apri)) return null;
  return {
    fib4,
    apri,
    formattedFib4: formatScore(fib4),
    formattedApri: formatScore(apri),
    ageOutsidePeakWindow: ageYears < 35 || ageYears > 65,
    disclaimer:
      'Educational FIB-4 / APRI fibrosis risk indices — not a biopsy substitute or diagnosis. Performance is often discussed for ages ~35–65; cutoffs are population-specific.',
  };
}
