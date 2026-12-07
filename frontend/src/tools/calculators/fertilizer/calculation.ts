/**
 * Omni Fertilizer Calculator (biology/fertilizer).
 * fertilizer_rate = N_rate / (N_label / 100)
 * fertilizer_weight = fertilizer_rate × (lawn_area_m² / 10000)   [kg/ha → kg]
 *   (Omni internal: rate as kg/1000 ft² × area/92.903 — equivalent in SI)
 * P_rate = (P_label / 100) × fertilizer_rate
 * K_rate = (K_label / 100) × fertilizer_rate
 * fertilizer_bags = fertilizer_weight / bag_weight
 * Label P/K are oxide forms (P₂O₅ / K₂O).
 * https://www.omnicalculator.com/biology/fertilizer
 */

import type { FertilizerResult } from './types';

export const SOURCE_NOTE =
  'Omni: fertilizer rate = N rate ÷ (N%÷100); weight = rate×area/10 000 m²; applied P₂O₅/K₂O = rate×label%.';

export const DISCLAIMER =
  'Lawn/crop estimate only — follow soil tests and local extension guidance; avoid over-application and runoff.';

/** 1 lb / 1000 ft² ≈ 48.824 kg/ha (Omni rate unit bridge). */
export const LB_PER_1000SQFT_TO_KG_HA = 48.8243106;

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateFertilizer(input: {
  lawnAreaM2: number;
  nLabelPct: number;
  pLabelPct: number;
  kLabelPct: number;
  nRateKgHa: number;
  bagWeightKg?: number | null;
}): FertilizerResult {
  const {
    lawnAreaM2,
    nLabelPct,
    pLabelPct,
    kLabelPct,
    nRateKgHa,
    bagWeightKg,
  } = input;

  if (!(lawnAreaM2 > 0) || !Number.isFinite(lawnAreaM2)) {
    throw new Error('Lawn area must be a positive number of m².');
  }
  if (!(nLabelPct > 0) || nLabelPct > 100 || !Number.isFinite(nLabelPct)) {
    throw new Error('Nitrogen (N) on the label must be between 0 and 100%.');
  }
  if (
    pLabelPct < 0 ||
    pLabelPct > 100 ||
    !Number.isFinite(pLabelPct) ||
    kLabelPct < 0 ||
    kLabelPct > 100 ||
    !Number.isFinite(kLabelPct)
  ) {
    throw new Error('P and K label percents must be between 0 and 100.');
  }
  if (!(nRateKgHa > 0) || !Number.isFinite(nRateKgHa)) {
    throw new Error('Desired N rate must be a positive kg/ha value.');
  }
  if (nLabelPct + pLabelPct + kLabelPct > 100.0001) {
    throw new Error('N+P+K label percents cannot exceed 100%.');
  }

  const fertilizerRateKgHa = nRateKgHa / (nLabelPct / 100);
  const fertilizerWeightKg = fertilizerRateKgHa * (lawnAreaM2 / 10000);
  const appliedPRateKgHa = fertilizerRateKgHa * (pLabelPct / 100);
  const appliedKRateKgHa = fertilizerRateKgHa * (kLabelPct / 100);

  let bagCount: number | null = null;
  if (bagWeightKg != null) {
    if (!(bagWeightKg > 0) || !Number.isFinite(bagWeightKg)) {
      throw new Error('Bag weight must be a positive number of kg.');
    }
    bagCount = fertilizerWeightKg / bagWeightKg;
  }

  return {
    fertilizerRateKgHa: round(fertilizerRateKgHa, 2),
    fertilizerWeightKg: round(fertilizerWeightKg, 2),
    appliedPRateKgHa: round(appliedPRateKgHa, 1),
    appliedKRateKgHa: round(appliedKRateKgHa, 1),
    bagCount: bagCount == null ? null : round(bagCount, 1),
    interpretation: `Apply about ${round(fertilizerWeightKg, 2)} kg of fertilizer (${round(fertilizerRateKgHa, 2)} kg/ha) to supply the target N rate; this also applies ~${round(appliedPRateKgHa, 1)} kg/ha P₂O₅ and ~${round(appliedKRateKgHa, 1)} kg/ha K₂O.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
