/**
 * APRI — AST to Platelet Ratio Index (Wai et al. 2003).
 *
 * APRI = ((AST / AST_ULN) / platelet_count_×10^9/L) × 100
 *
 * Default AST ULN often 40 IU/L (lab-specific). Platelets in ×10^9/L.
 *
 * Sources:
 * - Wai et al., Hepatology 2003: https://doi.org/10.1053/jhep.2003.50346
 * - Lin et al. updated meta-analysis (HCV fibrosis): https://doi.org/10.1002/hep.24105
 *
 * Educational noninvasive fibrosis risk index — not a biopsy replacement or diagnosis.
 */

import type { ApriResult } from './types';

export function computeApri(
  astLevel: number,
  astUpperLimit: number,
  plateletCount: number,
): number {
  return ((astLevel / astUpperLimit) / plateletCount) * 100;
}

export function roundApriDisplay(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return rounded.toFixed(2).replace(/\.?0+$/, '') || '0';
}

export function calculateApri(input: {
  astLevel: number;
  astUpperLimit: number;
  plateletCount: number;
}): ApriResult | null {
  const { astLevel, astUpperLimit, plateletCount } = input;
  if (!(astLevel >= 0) || !(astUpperLimit > 0) || !(plateletCount > 0)) {
    return null;
  }
  const apri = computeApri(astLevel, astUpperLimit, plateletCount);
  if (!Number.isFinite(apri)) return null;
  return {
    apri,
    formattedApri: roundApriDisplay(apri),
    disclaimer:
      'Educational APRI (AST to Platelet Ratio Index) for fibrosis risk context — not a diagnosis or biopsy substitute. Thresholds and performance vary by population and endpoint.',
  };
}
