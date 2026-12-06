/**
 * Osteoporosis Self-assessment Tool (OST).
 *
 * Formula (Koh et al. / USPSTF table of selected tools):
 *   OST = (weight_kg − age_years) × 0.2
 *       = (weight_kg − age_years) / 5
 *
 * Full floating precision is preserved (no integer truncation).
 *
 * Female three-tier bands (Ahmadzadeh et al., Med J Islam Repub Iran 2014;28:94,
 * PMC4301225 Table 2): low OST > 1; moderate −3 < OST < 1; high OST ≤ −3.
 *
 * USPSTF commonly cites OST < 2 as an increased-risk threshold when considering
 * DXA for postmenopausal women younger than 65.
 *
 * Male three-tier consumer bands are not applied: USPSTF finds insufficient
 * evidence for routine osteoporosis screening in men (I statement). Numeric OST
 * is still shown for men without a sex-specific category label.
 *
 * Sources:
 * - Koh LK et al. Osteoporos Int. 2001;12(8):699-705.
 * - USPSTF Screening for Osteoporosis to Prevent Fractures (JAMA 2025).
 *
 * Screening estimate only — not a diagnosis, FRAX probability, or DXA order.
 */

import type {
  OstBand,
  OsteoporosisRiskInput,
  OsteoporosisRiskResult,
  WeightUnit,
} from './types';

/** Exact inverse of KG_PER_LB (0.45359237). */
export const LB_PER_KG = 1 / 0.45359237;
export const KG_PER_LB = 0.45359237;

export const SOURCE_NOTE =
  'OST = 0.2 × (weight kg − age years), Osteoporosis Self-Assessment Tool (Cadarette et al.; USPSTF 2025 evidence summary Table 1). Postmenopausal-woman three-tier bands per Ahmadzadeh A et al., Med J Islam Repub Iran 2014;28:94 (PMC4301225).';

export const DISCLAIMER =
  'OST is an educational osteoporosis screening estimate, not a diagnosis or fracture-risk probability. Discuss DXA and treatment decisions with a clinician. Inputs stay in this browser session (share uses the page URL only).';

export function weightToKg(value: number, unit: WeightUnit): number {
  return unit === 'lb' ? value * KG_PER_LB : value;
}

export function weightFromKg(kg: number, unit: WeightUnit): number {
  return unit === 'lb' ? kg / KG_PER_LB : kg;
}

/** OST = 0.2 × (weightKg − ageYears). Returns null for non-positive inputs. */
export function computeOstScore(
  weightKg: number,
  ageYears: number,
): number | null {
  if (
    !Number.isFinite(weightKg) ||
    !Number.isFinite(ageYears) ||
    weightKg <= 0 ||
    ageYears <= 0
  ) {
    return null;
  }
  return 0.2 * (weightKg - ageYears);
}

/** PMC4301225 Table 2 strict inequalities; OST = 1 → moderate; OST = −3 → high. */
export function classifyFemaleOstRisk(score: number): OstBand | null {
  if (!Number.isFinite(score)) return null;
  if (score > 1) return 'low';
  if (score > -3) return 'moderate';
  return 'high';
}

export function bandLabel(band: OstBand): string {
  switch (band) {
    case 'low':
      return 'Low risk';
    case 'moderate':
      return 'Moderate risk';
    case 'high':
      return 'High risk';
  }
}

export function formatOstScore(score: number): string {
  if (!Number.isFinite(score)) return '—';
  const rounded = Math.round(score * 1000) / 1000;
  if (Number.isInteger(rounded)) return String(rounded);
  return String(rounded)
    .replace(/(\.\d*?[1-9])0+$/, '$1')
    .replace(/\.0+$/, '');
}

/** Independent literature-style mean fixture (age 57.1 y, weight 67.99 kg). */
export function postmenopausalCohortMeanFixture(): {
  ageYears: number;
  weightKg: number;
  ost: number;
} {
  const ageYears = 57.1;
  const weightKg = 67.99;
  return {
    ageYears,
    weightKg,
    ost: 0.2 * (weightKg - ageYears),
  };
}

function womenInterpretation(score: number, band: OstBand): string {
  return `OST score ${formatOstScore(score)} suggests ${bandLabel(band).toLowerCase()} on the postmenopausal-woman three-tier table (OST > 1 low; −3 < OST < 1 moderate; OST ≤ −3 high; Ahmadzadeh et al., 2014). USPSTF often cites OST < 2 as increased risk when considering DXA before age 65.`;
}

function menInterpretation(score: number): string {
  return `OST score ${formatOstScore(score)}. Sex-specific three-tier OST categories for men are not applied — USPSTF finds insufficient evidence to recommend routine osteoporosis screening in men. Research cohorts sometimes study OST < 2 as an increased-likelihood threshold for postmenopausal women; that is not a diagnosis.`;
}

export function calculateOsteoporosisRisk(
  input: OsteoporosisRiskInput,
): OsteoporosisRiskResult | null {
  const sex = input.sex;
  if (sex !== 'male' && sex !== 'female') return null;

  const age = Number(input.ageYears.trim());
  const weightRaw = Number(input.weight.trim().replace(/,/g, ''));
  if (
    !Number.isFinite(age) ||
    !Number.isFinite(weightRaw) ||
    age <= 0 ||
    weightRaw <= 0
  ) {
    return null;
  }

  const weightKg = weightToKg(weightRaw, input.weightUnit);
  const ostScore = computeOstScore(weightKg, age);
  if (ostScore === null) return null;

  const femaleRiskBand =
    sex === 'female' ? classifyFemaleOstRisk(ostScore) : null;

  return {
    ostScore,
    formattedOstScore: formatOstScore(ostScore),
    weightKg,
    ageYears: age,
    sex,
    femaleRiskBand,
    riskBandLabel: femaleRiskBand ? bandLabel(femaleRiskBand) : null,
    interpretation:
      sex === 'female' && femaleRiskBand
        ? womenInterpretation(ostScore, femaleRiskBand)
        : menInterpretation(ostScore),
    disclaimer: DISCLAIMER,
  };
}
