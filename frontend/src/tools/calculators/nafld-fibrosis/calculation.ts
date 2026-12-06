/**
 * NAFLD Fibrosis Score (NFS) — Angulo et al., Hepatology 2007.
 *
 * BMI = weight_kg / height_m²
 * hyperglycemia = 1 if IFG/diabetes, else 0
 * NFS = −1.675 + 0.037×age + 0.094×BMI + 1.13×hyperglycemia
 *       + 0.99×(AST/ALT) − 0.013×platelets(×10⁹/L) − 0.66×albumin(g/dL)
 *
 * Bands (Angulo): < −1.455 low; −1.455 to 0.676 indeterminate; > 0.676 high
 * probability of advanced fibrosis. Educational — not a fibrosis stage diagnosis.
 * Historical NAFLD title preserved; modern MASLD terminology noted in UI copy.
 */

import type {
  AlbuminUnit,
  HeightUnit,
  NafldBand,
  NafldFibrosisResult,
  WeightUnit,
} from './types';

export const NFS_LOW_CUTOFF = -1.455;
export const NFS_HIGH_CUTOFF = 0.676;

export function heightToMeters(value: number, unit: HeightUnit): number {
  if (unit === 'cm') return value / 100;
  if (unit === 'ft') return value * 0.3048;
  return value;
}

export function heightFromMeters(meters: number, unit: HeightUnit): number {
  if (unit === 'cm') return meters * 100;
  if (unit === 'ft') return meters / 0.3048;
  return meters;
}

export function weightToKg(value: number, unit: WeightUnit): number {
  return unit === 'lb' ? value * 0.45359237 : value;
}

export function weightFromKg(kg: number, unit: WeightUnit): number {
  return unit === 'lb' ? kg / 0.45359237 : kg;
}

export function albuminToGdl(value: number, unit: AlbuminUnit): number {
  return unit === 'g/L' ? value / 10 : value;
}

export function albuminFromGdl(gdl: number, unit: AlbuminUnit): number {
  return unit === 'g/L' ? gdl * 10 : gdl;
}

export function computeBmi(weightKg: number, heightM: number): number {
  return weightKg / (heightM * heightM);
}

export function computeNfs(input: {
  ageYears: number;
  bmi: number;
  hyperglycemia: 0 | 1;
  ast: number;
  alt: number;
  platelets: number;
  albuminGdl: number;
}): number {
  const { ageYears, bmi, hyperglycemia, ast, alt, platelets, albuminGdl } =
    input;
  return (
    -1.675 +
    0.037 * ageYears +
    0.094 * bmi +
    1.13 * hyperglycemia +
    0.99 * (ast / alt) -
    0.013 * platelets -
    0.66 * albuminGdl
  );
}

export function bandForScore(score: number): NafldBand {
  if (score < NFS_LOW_CUTOFF) return 'low';
  if (score > NFS_HIGH_CUTOFF) return 'high';
  return 'indeterminate';
}

export function formatNfs(score: number): string {
  return score.toFixed(3);
}

export function calculateNafldFibrosis(input: {
  ageYears: number;
  height: number;
  heightUnit: HeightUnit;
  weight: number;
  weightUnit: WeightUnit;
  ifgOrDiabetes: boolean;
  ast: number;
  alt: number;
  platelets: number;
  albumin: number;
  albuminUnit: AlbuminUnit;
}): NafldFibrosisResult | null {
  if (
    !(input.ageYears > 0) ||
    !(input.height > 0) ||
    !(input.weight > 0) ||
    !(input.ast >= 0) ||
    !(input.alt > 0) ||
    !(input.platelets > 0) ||
    !(input.albumin > 0)
  ) {
    return null;
  }
  const heightM = heightToMeters(input.height, input.heightUnit);
  const weightKg = weightToKg(input.weight, input.weightUnit);
  if (!(heightM > 0) || !(weightKg > 0)) return null;
  const bmi = computeBmi(weightKg, heightM);
  const albuminGdl = albuminToGdl(input.albumin, input.albuminUnit);
  const score = computeNfs({
    ageYears: input.ageYears,
    bmi,
    hyperglycemia: input.ifgOrDiabetes ? 1 : 0,
    ast: input.ast,
    alt: input.alt,
    platelets: input.platelets,
    albuminGdl,
  });
  if (!Number.isFinite(score) || !Number.isFinite(bmi)) return null;
  const band = bandForScore(score);
  const interpretation =
    band === 'low'
      ? `NFS < ${NFS_LOW_CUTOFF}: low probability of advanced fibrosis (Angulo NAFLD cohort).`
      : band === 'high'
        ? `NFS > ${NFS_HIGH_CUTOFF}: high probability of advanced fibrosis (Angulo NAFLD cohort).`
        : `NFS ${NFS_LOW_CUTOFF} to ${NFS_HIGH_CUTOFF}: indeterminate — cannot reliably exclude or confirm advanced fibrosis.`;
  return {
    score,
    formattedScore: formatNfs(score),
    bmi,
    band,
    interpretation,
    disclaimer:
      'Educational NAFLD Fibrosis Score (Angulo 2007). Does not diagnose steatohepatitis or an individual fibrosis stage. Modern terminology often uses MASLD; this tool keeps the historical NFS label to match the reference UI.',
  };
}
