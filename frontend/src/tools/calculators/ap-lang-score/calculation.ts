/**
 * AP® Lang Score Calculator — pure scoring engine.
 *
 * Composite methodology (documented):
 * - MCW = (MC / 45) × 45  (= MC)
 * - FRQW = (FRQ / 18) × 55
 * - Composite = round(MCW + FRQW), clamped 0–100
 *
 * Aligns with College Board CED section weights (45% MC / 55% FRQ).
 * AP 1–5 cutoffs are illustrative mutually exclusive estimates.
 */

import {
  AP_THRESHOLDS,
  COMPOSITE_MAX,
  DISCLAIMER,
  ESSAY_MAX,
  FRQ_MAX,
  FRQ_WEIGHT,
  MC_MAX,
  MC_WEIGHT,
  MODEL_NOTE,
  SCORING_MODEL_ID,
  type ApLangScoreResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE, SCORING_MODEL_ID };

export function validateReadingScore(value: number): boolean {
  return Number.isInteger(value) && value >= 0 && value <= MC_MAX;
}

export function validateSynthesisScore(value: number): boolean {
  return Number.isInteger(value) && value >= 0 && value <= ESSAY_MAX;
}

export function validateRhetoricalAnalysisScore(value: number): boolean {
  return Number.isInteger(value) && value >= 0 && value <= ESSAY_MAX;
}

export function validateArgumentScore(value: number): boolean {
  return Number.isInteger(value) && value >= 0 && value <= ESSAY_MAX;
}

export function calculateFreeResponseTotal(
  synthesis: number,
  rhetorical: number,
  argument: number,
): number {
  return synthesis + rhetorical + argument;
}

export function calculateWeightedMultipleChoice(mc: number): number {
  return (mc / MC_MAX) * MC_WEIGHT;
}

export function calculateWeightedFreeResponse(frqTotal: number): number {
  return (frqTotal / FRQ_MAX) * FRQ_WEIGHT;
}

export function calculateCompositeScore(
  mc: number,
  frqTotal: number,
): { mcWeighted: number; frqWeighted: number; composite: number } {
  const mcWeighted = calculateWeightedMultipleChoice(mc);
  const frqWeighted = calculateWeightedFreeResponse(frqTotal);
  const composite = Math.min(
    COMPOSITE_MAX,
    Math.max(0, Math.round(mcWeighted + frqWeighted)),
  );
  return { mcWeighted, frqWeighted, composite };
}

export function convertCompositeToAPLangScore(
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

export function getAPLangScoreInterpretation(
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

export function formatAPLangResult(
  result: ApLangScoreResult,
  pageUrl: string,
): string {
  return [
    `Reading ${result.reading}/${MC_MAX}`,
    `Synthesis ${result.synthesis} Rhetorical ${result.rhetorical} Argument ${result.argument}`,
    `FRQ ${result.frqTotal}/${FRQ_MAX}`,
    `Composite ${result.composite}/${COMPOSITE_MAX}`,
    `AP® ${result.apScore}`,
    pageUrl,
  ].join('\n');
}

export function formatResultSummary(
  result: ApLangScoreResult,
  pageUrl: string,
): string {
  return formatAPLangResult(result, pageUrl);
}

export function buildApLangScoreResult(args: {
  reading: number;
  synthesis: number;
  rhetorical: number;
  argument: number;
}): ApLangScoreResult | null {
  if (!validateReadingScore(args.reading)) return null;
  if (!validateSynthesisScore(args.synthesis)) return null;
  if (!validateRhetoricalAnalysisScore(args.rhetorical)) return null;
  if (!validateArgumentScore(args.argument)) return null;

  const frqTotal = calculateFreeResponseTotal(
    args.synthesis,
    args.rhetorical,
    args.argument,
  );
  const { mcWeighted, frqWeighted, composite } = calculateCompositeScore(
    args.reading,
    frqTotal,
  );
  const apScore = convertCompositeToAPLangScore(composite);
  if (apScore == null) return null;

  const row = AP_THRESHOLDS.find((t) => t.ap === apScore)!;
  const interpretation = getAPLangScoreInterpretation(apScore);

  return {
    reading: args.reading,
    synthesis: args.synthesis,
    rhetorical: args.rhetorical,
    argument: args.argument,
    frqTotal,
    mcWeighted,
    frqWeighted,
    composite,
    apScore,
    qualification: row.label,
    interpretation,
    summaryText: `AP® ${apScore} · composite ${composite}/${COMPOSITE_MAX}`,
    explanation: `MC ${args.reading} → ${mcWeighted.toFixed(2)} wt; FRQ ${frqTotal} → ${frqWeighted.toFixed(2)} wt; composite ${composite}. ${MODEL_NOTE}`,
  };
}
