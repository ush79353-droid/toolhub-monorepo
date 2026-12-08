/**
 * AP® Chem Score Calculator — pure scoring engine.
 *
 * Composite methodology (documented):
 * - Equal exam weighting (MC 50% / FRQ 50%) onto COMPOSITE_MAX = 100.
 * - mcWeighted = MC × (50 / 60)
 * - frqWeighted = FRQ × (50 / 46)
 * - composite = round(mcWeighted + frqWeighted), clamped 0–100
 *
 * Aligns with College Board CED structure (60 MC + 3×10 + 4×4 FRQ).
 * AP 1–5 cutoffs are illustrative estimates, not College Board tables.
 */

import {
  AP_THRESHOLDS,
  COMPOSITE_HALF,
  COMPOSITE_MAX,
  DISCLAIMER,
  FRQ_MAX,
  LQ_MAX,
  MC_MAX,
  MODEL_NOTE,
  SCORING_MODEL_ID,
  SQ_MAX,
  type ApChemScoreResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE, SCORING_MODEL_ID };

export function validateMultipleChoiceScore(value: number): boolean {
  return Number.isInteger(value) && value >= 0 && value <= MC_MAX;
}

export function validateLongQuestionScore(value: number): boolean {
  return Number.isInteger(value) && value >= 0 && value <= LQ_MAX;
}

export function validateShortQuestionScore(value: number): boolean {
  return Number.isInteger(value) && value >= 0 && value <= SQ_MAX;
}

export function calculateFreeResponseTotal(
  lq1: number,
  lq2: number,
  lq3: number,
  sq1: number,
  sq2: number,
  sq3: number,
  sq4: number,
): number {
  return lq1 + lq2 + lq3 + sq1 + sq2 + sq3 + sq4;
}

/** 50/50 weighting onto 0–100. */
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

export function convertCompositeToAPChemScore(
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

export function getChemistryScoreInterpretation(
  apScore: 1 | 2 | 3 | 4 | 5,
): string {
  const row = AP_THRESHOLDS.find((t) => t.ap === apScore);
  const label = row?.label ?? 'Unknown';
  switch (apScore) {
    case 5:
      return `${label} — highly competitive for credit/placement at many colleges (policies vary).`;
    case 4:
      return `${label} — a strong score; often earns credit where a 4 is accepted.`;
    case 3:
      return `${label} — commonly the minimum many colleges consider for credit.`;
    case 2:
      return `${label} — may not meet typical credit thresholds; check each school.`;
    default:
      return `${label} — typically does not qualify for college credit.`;
  }
}

export function formatAPChemResult(
  result: ApChemScoreResult,
  pageUrl: string,
): string {
  return [
    `MC ${result.multipleChoice}/${MC_MAX}`,
    `LQ ${result.lq1}/${result.lq2}/${result.lq3}`,
    `SQ ${result.sq1}/${result.sq2}/${result.sq3}/${result.sq4}`,
    `FRQ ${result.frqTotal}/${FRQ_MAX}`,
    `Composite ${result.composite}/${COMPOSITE_MAX}`,
    `AP® ${result.apScore}`,
    pageUrl,
  ].join('\n');
}

export function formatResultSummary(
  result: ApChemScoreResult,
  pageUrl: string,
): string {
  return formatAPChemResult(result, pageUrl);
}

export function buildApChemScoreResult(args: {
  multipleChoice: number;
  lq1: number;
  lq2: number;
  lq3: number;
  sq1: number;
  sq2: number;
  sq3: number;
  sq4: number;
}): ApChemScoreResult | null {
  if (!validateMultipleChoiceScore(args.multipleChoice)) return null;
  if (!validateLongQuestionScore(args.lq1)) return null;
  if (!validateLongQuestionScore(args.lq2)) return null;
  if (!validateLongQuestionScore(args.lq3)) return null;
  if (!validateShortQuestionScore(args.sq1)) return null;
  if (!validateShortQuestionScore(args.sq2)) return null;
  if (!validateShortQuestionScore(args.sq3)) return null;
  if (!validateShortQuestionScore(args.sq4)) return null;

  const frqTotal = calculateFreeResponseTotal(
    args.lq1,
    args.lq2,
    args.lq3,
    args.sq1,
    args.sq2,
    args.sq3,
    args.sq4,
  );
  const { mcWeighted, frqWeighted, composite } = calculateWeightedComposite(
    args.multipleChoice,
    frqTotal,
  );
  const apScore = convertCompositeToAPChemScore(composite);
  if (apScore == null) return null;

  const row = AP_THRESHOLDS.find((t) => t.ap === apScore)!;
  const interpretation = getChemistryScoreInterpretation(apScore);

  return {
    multipleChoice: args.multipleChoice,
    lq1: args.lq1,
    lq2: args.lq2,
    lq3: args.lq3,
    sq1: args.sq1,
    sq2: args.sq2,
    sq3: args.sq3,
    sq4: args.sq4,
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
