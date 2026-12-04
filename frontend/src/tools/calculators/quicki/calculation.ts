/**
 * QUICKI = 1 / (log10(fasting insulin µU/mL) + log10(fasting glucose mg/dL))
 *
 * Source: Katz et al. 2000 / Am J Physiol Endocrinol Metab literature
 * https://journals.physiology.org/doi/full/10.1152/ajpendo.00330.2002
 *
 * Educational — not a diagnosis. Thresholds vary by population.
 */

import type { GlucoseUnit, QuickiResult } from './types';

export const MGDL_PER_MMOLL = 18.0182;

export function glucoseToMgDl(value: number, unit: GlucoseUnit): number {
  return unit === 'mmol/L' ? value * MGDL_PER_MMOLL : value;
}

export function glucoseFromMgDl(mgDl: number, unit: GlucoseUnit): number {
  return unit === 'mmol/L' ? mgDl / MGDL_PER_MMOLL : mgDl;
}

export function calculateQuicki(
  insulinUuMl: number,
  glucoseMgDl: number,
): QuickiResult | null {
  if (!(insulinUuMl > 0) || !(glucoseMgDl > 0)) return null;
  const quicki =
    1 / (Math.log10(insulinUuMl) + Math.log10(glucoseMgDl));
  if (!Number.isFinite(quicki)) return null;
  return {
    quicki,
    formattedQuicki: (Math.round(quicki * 1000) / 1000).toFixed(3),
    disclaimer:
      'Educational QUICKI from fasting insulin and glucose — not a diagnosis of insulin resistance. Population cutoffs vary.',
  };
}
