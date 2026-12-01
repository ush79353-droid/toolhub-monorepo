/**
 * Denver HIV Risk Score (DHRS) — Haukoos et al.
 *
 * Points from the published pruned model (Am J Epidemiol / PMC3390011).
 * Optional race omitted → 0 (same as White/Other). Sexual practice is a
 * single exclusive choice (highest-applicable practice in clinical use).
 * Other risk: IDU, past HIV testing, or Neither (exclusive).
 *
 * Prevalence bands from the derivation cohort (screening prevalence, not
 * a diagnosis). Fixture: age 33–46 (+12), male (+21), receptive anal (+8),
 * past testing (−4), white (0) → 37 → moderate → 0.99%.
 */

import type {
  AgeBand,
  DenverHivRiskScoreInput,
  DenverHivRiskScoreResult,
  OtherRisk,
  RaceOpt,
  SexualPractice,
  Sex,
} from './types';

export const SOURCE_NOTE =
  'Haukoos JS et al. Denver HIV Risk Score. Am J Epidemiol (derivation/validation). Educational screening prioritization — not a diagnosis.';

export const DISCLAIMER =
  'Educational screening score only. Prevalence figures are cohort screening rates by score band, not a personal diagnosis or current local prevalence.';

const AGE_POINTS: Record<AgeBand, number> = {
  lt22: 0,
  a22to25: 4,
  a26to32: 10,
  a33to46: 12,
  a47to54: 10,
  a55to60: 4,
  gt60: 0,
};

const SEX_POINTS: Record<Sex, number> = {
  female: 0,
  male: 21,
};

const PRACTICE_POINTS: Record<SexualPractice, number> = {
  sexWithMale: 22,
  receptiveAnal: 8,
  vaginal: -10,
  none: 0,
};

const OTHER_POINTS: Record<OtherRisk, number> = {
  idu: 9,
  pastTest: -4,
  neither: 0,
};

const RACE_POINTS: Record<Exclude<RaceOpt, ''>, number> = {
  black: 9,
  hispanic: 3,
  white: 0,
  other: 0,
};

export function calculateDenverHivRiskScore(
  input: DenverHivRiskScoreInput,
): DenverHivRiskScoreResult {
  const score =
    AGE_POINTS[input.ageBand] +
    SEX_POINTS[input.sex] +
    PRACTICE_POINTS[input.sexualPractice] +
    OTHER_POINTS[input.otherRisk] +
    (input.race === '' ? 0 : RACE_POINTS[input.race]);

  const band = bandForScore(score);
  return {
    score,
    riskLevel: band.level,
    prevalencePercent: band.prevalence,
    recommendation: band.recommendation,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}

function bandForScore(score: number): {
  level: string;
  prevalence: number;
  recommendation: string;
} {
  if (score < 20) {
    return {
      level: 'very low',
      prevalence: 0.31,
      recommendation:
        'Screening prevalence is lowest in this band; testing decisions remain clinical.',
    };
  }
  if (score < 30) {
    return {
      level: 'low',
      prevalence: 0.41,
      recommendation:
        'Consider HIV testing based on clinical context and guidelines.',
    };
  }
  if (score < 40) {
    return {
      level: 'moderate',
      prevalence: 0.99,
      recommendation:
        'The patient should be tested at least once, with more testing in the future if needed.',
    };
  }
  if (score < 50) {
    return {
      level: 'high',
      prevalence: 1.59,
      recommendation:
        'Prioritize HIV testing; repeat testing as clinically indicated.',
    };
  }
  return {
    level: 'very high',
    prevalence: 3.59,
    recommendation:
      'Strongly prioritize HIV testing; arrange follow-up as clinically indicated.',
  };
}
