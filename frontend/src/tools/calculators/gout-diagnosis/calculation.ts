/**
 * Janssens clinical diagnostic rule for gout in acute monoarthritis.
 *
 * Janssens MP et al. Ann Rheum Dis 2010;69:1290-1295. PMID 20625017.
 * Seven-item score (0–13); half-point for onset within 24 hours.
 * Validation cohort gout prevalence by score group: ≤4 → 2.2%; >4 and <8 → 31.2%;
 * ≥8 → 80.4% (original rule uses ≤4, 4–<8, ≥8 cutoffs).
 *
 * Estimates likelihood in the rule’s validated clinical context only — not a
 * diagnosis, does not exclude septic arthritis, and does not replace crystal
 * identification in synovial fluid.
 */

import type {
  GoutCriterionPoints,
  GoutDiagnosisInput,
  GoutDiagnosisResult,
  GoutLikelihoodBand,
  PatientSex,
  YesNo,
} from './types';

export const SOURCE_NOTE =
  'Janssens MP et al., Ann Rheum Dis 2010;69:1290-1295 (PMID 20625017): seven-item clinical rule for gout among patients with acute monoarthritis. Serum urate threshold >5.88 mg/dL (>0.35 mmol/L). Score groups ≤4, >4 to <8, and ≥8 map to validation-cohort gout prevalence 2.2%, 31.2%, and 80.4%.';

export const DISCLAIMER =
  'Educational likelihood estimate only. This rule does not diagnose gout, rule out urgent joint infection, or replace synovial-fluid crystal analysis. Elevated serum uric acid alone is not diagnostic. Not for treatment, dosing, or emergency triage.';

const POINTS = {
  sexMale: 2,
  previousArthritisAttack: 2,
  onsetWithinOneDay: 0.5,
  jointRedness: 1,
  firstMtpInvolved: 2.5,
  hypertensionOrCvd: 1.5,
  serumUricAcidAboveThreshold: 3.5,
} as const;

export const COHORT_PREVALENCE: Record<GoutLikelihoodBand, number> = {
  unlikely: 2.2,
  intermediate: 31.2,
  veryLikely: 80.4,
};

function yesNoPoints(value: YesNo, weight: number): number {
  return value === 'yes' ? weight : 0;
}

function sexPoints(sex: PatientSex): number {
  return sex === 'male' ? POINTS.sexMale : 0;
}

export function computeBreakdown(input: GoutDiagnosisInput): GoutCriterionPoints {
  return {
    sex: sexPoints(input.sex),
    previousArthritisAttack: yesNoPoints(
      input.previousArthritisAttack,
      POINTS.previousArthritisAttack,
    ),
    onsetWithinOneDay: yesNoPoints(
      input.onsetWithinOneDay,
      POINTS.onsetWithinOneDay,
    ),
    jointRedness: yesNoPoints(input.jointRedness, POINTS.jointRedness),
    firstMtpInvolved: yesNoPoints(
      input.firstMtpInvolved,
      POINTS.firstMtpInvolved,
    ),
    hypertensionOrCvd: yesNoPoints(
      input.hypertensionOrCvd,
      POINTS.hypertensionOrCvd,
    ),
    serumUricAcidAboveThreshold: yesNoPoints(
      input.serumUricAcidAboveThreshold,
      POINTS.serumUricAcidAboveThreshold,
    ),
  };
}

export function sumBreakdown(points: GoutCriterionPoints): number {
  return (Object.values(points) as number[]).reduce((a, b) => a + b, 0);
}

/** Published cutoffs: ≤4 unlikely; >4 and <8 intermediate; ≥8 very likely. */
export function classifyGoutScore(score: number): GoutLikelihoodBand | null {
  if (!Number.isFinite(score) || score < 0 || score > 13) return null;
  if (score <= 4) return 'unlikely';
  if (score < 8) return 'intermediate';
  return 'veryLikely';
}

const BAND_LABEL: Record<GoutLikelihoodBand, string> = {
  unlikely: 'Gout unlikely',
  intermediate: 'Intermediate likelihood',
  veryLikely: 'Gout very likely',
};

export function bandLabel(band: GoutLikelihoodBand): string {
  return BAND_LABEL[band];
}

export function formatClinicalScore(score: number): string {
  if (!Number.isFinite(score)) return '';
  if (Number.isInteger(score)) return String(score);
  return score.toFixed(1);
}

function interpretationSentence(
  band: GoutLikelihoodBand,
  prevalence: number,
): string {
  const pct = `${prevalence}%`;
  switch (band) {
    case 'unlikely':
      return `The diagnosis of gout is unlikely. In this score range, there is about ${pct} prevalence of gout in the original validation cohort.`;
    case 'intermediate':
      return `The diagnosis of gout is of intermediate likelihood (${pct} cohort prevalence). Further evaluation such as synovial-fluid analysis may be appropriate when clinically indicated.`;
    case 'veryLikely':
      return `The diagnosis of gout is very likely (${pct} cohort prevalence in the Janssens rule validation set). Crystal confirmation still matters when the clinical stakes are high.`;
    default:
      return '';
  }
}

export function isInputComplete(input: GoutDiagnosisInput): boolean {
  if (input.sex === '') return false;
  return (
    input.previousArthritisAttack !== '' &&
    input.onsetWithinOneDay !== '' &&
    input.jointRedness !== '' &&
    input.firstMtpInvolved !== '' &&
    input.hypertensionOrCvd !== '' &&
    input.serumUricAcidAboveThreshold !== ''
  );
}

export function calculateGoutDiagnosis(
  input: GoutDiagnosisInput,
): GoutDiagnosisResult | null {
  if (!isInputComplete(input)) return null;

  const points = computeBreakdown(input);
  const score = sumBreakdown(points);
  const band = classifyGoutScore(score);
  if (!band) return null;

  const prevalence = COHORT_PREVALENCE[band];

  return {
    score,
    formattedScore: formatClinicalScore(score),
    points,
    band,
    bandLabel: bandLabel(band),
    cohortPrevalencePercent: prevalence,
    interpretation: interpretationSentence(band, prevalence),
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

/** Screenshot teaching row: female, all No → score 0, unlikely. */
export function femaleAllNoFixture(): GoutDiagnosisInput {
  return {
    sex: 'female',
    previousArthritisAttack: 'no',
    onsetWithinOneDay: 'no',
    jointRedness: 'no',
    firstMtpInvolved: 'no',
    hypertensionOrCvd: 'no',
    serumUricAcidAboveThreshold: 'no',
  };
}

/** Maximum score: male, all Yes → 13. */
export function maleAllYesFixture(): GoutDiagnosisInput {
  return {
    sex: 'male',
    previousArthritisAttack: 'yes',
    onsetWithinOneDay: 'yes',
    jointRedness: 'yes',
    firstMtpInvolved: 'yes',
    hypertensionOrCvd: 'yes',
    serumUricAcidAboveThreshold: 'yes',
  };
}