/**
 * AP® Bio Score Calculator — pure scoring engine.
 *
 * Composite methodology (documented):
 * - Equal exam weighting (MC 50% / FRQ 50%) onto COMPOSITE_MAX = 120.
 * - mcWeighted = MC × (60 / 60)
 * - frqWeighted = FRQ × (60 / 32)
 * - composite = round(mcWeighted + frqWeighted), clamped 0–120
 *
 * Official CED uses six FRQs; this module follows the Omni five-prompt practice UI
 * (10/10/4/4/4). AP 1–5 cutoffs are illustrative estimates, not College Board tables.
 */

import {
  AP_THRESHOLDS,
  COMPOSITE_HALF,
  COMPOSITE_MAX,
  DISCLAIMER,
  FRQ_MAX,
  MC_MAX,
  MODEL_NOTE,
  Q1_MAX,
  Q2_MAX,
  Q3_MAX,
  Q4_MAX,
  Q5_MAX,
  SCORING_MODEL_ID,
  type ApBioScoreResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE, SCORING_MODEL_ID };

export function validateMultipleChoiceScore(value: number): boolean {
  return Number.isInteger(value) && value >= 0 && value <= MC_MAX;
}

export function validateFreeResponseScore(
  value: number,
  max: number,
): boolean {
  return Number.isInteger(value) && value >= 0 && value <= max;
}

export function calculateFreeResponseTotal(
  q1: number,
  q2: number,
  q3: number,
  q4: number,
  q5: number,
): number {
  return q1 + q2 + q3 + q4 + q5;
}

/** 50/50 weighting onto 0–120. */
export function calculateWeightedComposite(
  mc: number,
  frqTotal: number,
): { mcWeighted: number; frqWeighted: number; composite: number } {
  const mcWeighted = (mc * COMPOSITE_HALF) / MC_MAX;
  const frqWeighted = (frqTotal * COMPOSITE_HALF) / FRQ_MAX;
  const exact = mcWeighted + frqWeighted;
  const composite = Math.min(
    COMPOSITE_MAX,
    Math.max(0, Math.round(exact)),
  );
  return { mcWeighted, frqWeighted, composite };
}

export function convertCompositeToAPScore(
  compositeScore: number,
  scoringModel: typeof SCORING_MODEL_ID = SCORING_MODEL_ID,
): 1 | 2 | 3 | 4 | 5 | null {
  if (scoringModel !== SCORING_MODEL_ID) return null;
  if (
    !Number.isFinite(compositeScore) ||
    compositeScore < 0 ||
    compositeScore > COMPOSITE_MAX
  ) {
    return null;
  }
  for (const row of AP_THRESHOLDS) {
    if (compositeScore >= row.minComposite) return row.ap;
  }
  return 1;
}

export function getScoreInterpretation(apScore: 1 | 2 | 3 | 4 | 5): string {
  const row = AP_THRESHOLDS.find((t) => t.ap === apScore);
  const label = row?.label ?? 'Unknown';
  switch (apScore) {
    case 5:
      return `${label} — highly competitive for credit/placement at many colleges (policies vary).`;
    case 4:
      return `${label} — often earns credit or advanced placement where a 4 is accepted.`;
    case 3:
      return `${label} — commonly the minimum many colleges consider for credit.`;
    case 2:
      return `${label} — may not meet typical credit thresholds; check each school.`;
    default:
      return `${label} — typically does not qualify for college credit.`;
  }
}

export function formatAPBioResult(
  result: ApBioScoreResult,
  pageUrl: string,
): string {
  return [
    `MC ${result.multipleChoice}/${MC_MAX}`,
    `Q1 ${result.q1} Q2 ${result.q2} Q3 ${result.q3} Q4 ${result.q4} Q5 ${result.q5}`,
    `FRQ ${result.frqTotal}/${FRQ_MAX}`,
    `Composite ${result.composite}/${COMPOSITE_MAX}`,
    `AP® ${result.apScore}`,
    pageUrl,
  ].join('\n');
}

export function formatResultSummary(
  result: ApBioScoreResult,
  pageUrl: string,
): string {
  return formatAPBioResult(result, pageUrl);
}

export function buildApBioScoreResult(args: {
  multipleChoice: number;
  q1: number;
  q2: number;
  q3: number;
  q4: number;
  q5: number;
}): ApBioScoreResult | null {
  if (!validateMultipleChoiceScore(args.multipleChoice)) return null;
  if (!validateFreeResponseScore(args.q1, Q1_MAX)) return null;
  if (!validateFreeResponseScore(args.q2, Q2_MAX)) return null;
  if (!validateFreeResponseScore(args.q3, Q3_MAX)) return null;
  if (!validateFreeResponseScore(args.q4, Q4_MAX)) return null;
  if (!validateFreeResponseScore(args.q5, Q5_MAX)) return null;

  const frqTotal = calculateFreeResponseTotal(
    args.q1,
    args.q2,
    args.q3,
    args.q4,
    args.q5,
  );
  const { mcWeighted, frqWeighted, composite } = calculateWeightedComposite(
    args.multipleChoice,
    frqTotal,
  );
  const apScore = convertCompositeToAPScore(composite);
  if (apScore == null) return null;

  const row = AP_THRESHOLDS.find((t) => t.ap === apScore)!;
  const interpretation = getScoreInterpretation(apScore);

  return {
    multipleChoice: args.multipleChoice,
    q1: args.q1,
    q2: args.q2,
    q3: args.q3,
    q4: args.q4,
    q5: args.q5,
    frqTotal,
    mcWeighted,
    frqWeighted,
    composite,
    apScore,
    qualification: row.label,
    interpretation,
    summaryText: `AP® ${apScore} · composite ${composite}/${COMPOSITE_MAX}`,
    explanation: `MC ${args.multipleChoice} → ${mcWeighted.toFixed(2)} wt; FRQ ${frqTotal} → ${frqWeighted.toFixed(2)} wt; composite ${composite}. ${MODEL_NOTE}`,
  };
}
