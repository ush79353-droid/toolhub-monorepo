/**
 * HOMA-IR and QUICKI from fasting glucose + fasting insulin.
 *
 * HOMA-IR = glucose(mg/dL) × insulin(µU/mL) / 405
 *         = glucose(mmol/L) × insulin / 22.5
 * QUICKI = 1 / (log10(insulin µU/mL) + log10(glucose mg/dL))
 *
 * mU/L ≡ µU/mL numerically for insulin.
 * Glucose: mmol/L = mg/dL / 18.0182
 *
 * Sources: Matthews et al. 1985 (HOMA); Katz et al. / AJpendo QUICKI literature
 * https://journals.physiology.org/doi/full/10.1152/ajpendo.00330.2002
 *
 * Educational estimate — not a diagnosis of insulin resistance.
 */

import type { GlucoseUnit, HomaIrResult } from './types';

export const MGDL_PER_MMOLL = 18.0182;

export function glucoseToMgDl(value: number, unit: GlucoseUnit): number {
  if (unit === 'mmol/L') return value * MGDL_PER_MMOLL;
  return value;
}

export function glucoseFromMgDl(mgDl: number, unit: GlucoseUnit): number {
  if (unit === 'mmol/L') return mgDl / MGDL_PER_MMOLL;
  return mgDl;
}

export function homaIrFromMgDl(glucoseMgDl: number, insulinUuMl: number): number {
  return (glucoseMgDl * insulinUuMl) / 405;
}

export function quickiFromMgDl(glucoseMgDl: number, insulinUuMl: number): number {
  return 1 / (Math.log10(insulinUuMl) + Math.log10(glucoseMgDl));
}

export function round3(value: number): number {
  return Math.round(value * 1000) / 1000;
}

export function calculateHomaIr(input: {
  glucoseMgDl: number;
  insulinUuMl: number;
}): HomaIrResult | null {
  const { glucoseMgDl, insulinUuMl } = input;
  if (!(glucoseMgDl > 0) || !(insulinUuMl > 0)) return null;
  const homa = homaIrFromMgDl(glucoseMgDl, insulinUuMl);
  const quicki = quickiFromMgDl(glucoseMgDl, insulinUuMl);
  if (!Number.isFinite(homa) || !Number.isFinite(quicki)) return null;
  return {
    glucoseMgDl,
    insulinUuMl,
    homaIr: homa,
    quicki,
    formattedHomaIr: round3(homa).toFixed(2),
    formattedQuicki: round3(quicki).toFixed(3),
    disclaimer:
      'Educational HOMA-IR / QUICKI from fasting labs — not a diagnosis of insulin resistance or diabetes. Cutoffs vary by assay and population.',
  };
}
