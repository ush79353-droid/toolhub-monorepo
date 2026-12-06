/**
 * AST/ALT ratio (De Ritis ratio) = AST ÷ ALT.
 *
 * Educational laboratory ratio. Common teaching associations (not diagnoses):
 * - Ratio >2 with enzyme elevation may suggest alcoholic hepatitis context.
 * - Ratio >1 in chronic viral hepatitis may associate with fibrosis/cirrhosis risk.
 * - Ratio <1 often seen in many hepatocellular patterns (e.g. viral / NAFLD contexts).
 *
 * Sources (context, not diagnostic cutoffs for this tool alone):
 * - Botros & Sikaris, Clin Biochem Rev 2013 (De Ritis review): https://pmc.ncbi.nlm.nih.gov/articles/PMC3866949/
 * - MSD Manual liver tests (alcohol-related AST:ALT often >2)
 *
 * U/L and IU/L are treated as numerically identical for AST/ALT.
 */

import type { AstAltResult } from './types';

export function computeAstAltRatio(ast: number, alt: number): number {
  return ast / alt;
}

export function formatRatio(ratio: number): string {
  const rounded = Math.round(ratio * 100) / 100;
  return rounded.toFixed(2).replace(/\.?0+$/, '') || '0';
}

export function calculateAstAltRatio(input: {
  ast: number;
  alt: number;
}): AstAltResult | null {
  const { ast, alt } = input;
  if (!(ast >= 0) || !(alt > 0)) return null;
  const ratio = computeAstAltRatio(ast, alt);
  if (!Number.isFinite(ratio)) return null;
  return {
    ratio,
    formattedRatio: formatRatio(ratio),
    disclaimer:
      'Educational AST/ALT (De Ritis) ratio — not a diagnosis of alcoholic hepatitis, cirrhosis, viral hepatitis, or NAFLD. Absolute enzyme levels and clinical context matter.',
  };
}
