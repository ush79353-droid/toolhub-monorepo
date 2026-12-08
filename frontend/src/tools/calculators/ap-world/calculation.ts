/**
 * AP® World Calculator — pure scoring engine.
 *
 * Composite (full float; display rounds to 2 decimals):
 * - MCQ = (correct / 55) × 40
 * - SAQ = ((saq1+saq2+saq3) / 9) × 20
 * - DBQ = (score / 7) × 25
 * - LEQ = (score / 6) × 15
 * - Composite = sum, clamped 0–100
 *
 * AP 1–5 cutoffs live in AP_SCORE_BOUNDARIES (illustrative, configurable).
 */

import {
  AP_SCORE_BOUNDARIES,
  COMPOSITE_MAX,
  DBQ_MAX,
  DBQ_WEIGHT,
  DISCLAIMER,
  LEQ_MAX,
  LEQ_WEIGHT,
  MCQ_MAX,
  MCQ_WEIGHT,
  MODEL_NOTE,
  SAQ_MAX,
  SAQ_TOTAL_MAX,
  SAQ_WEIGHT,
  SCORING_MODEL_ID,
  type ApWorldResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE, SCORING_MODEL_ID };

export function validateMcqScore(value: number): boolean {
  return Number.isInteger(value) && value >= 0 && value <= MCQ_MAX;
}

export function validateSaqScore(value: number): boolean {
  return Number.isInteger(value) && value >= 0 && value <= SAQ_MAX;
}

export function validateDbqScore(value: number): boolean {
  return Number.isInteger(value) && value >= 0 && value <= DBQ_MAX;
}

export function validateLeqScore(value: number): boolean {
  return Number.isInteger(value) && value >= 0 && value <= LEQ_MAX;
}

export function calculateSaqTotal(
  saq1: number,
  saq2: number,
  saq3: number,
): number {
  return saq1 + saq2 + saq3;
}

export function calculateMCQContribution(mcq: number): number {
  return (mcq / MCQ_MAX) * MCQ_WEIGHT;
}

export function calculateSAQContribution(saqTotal: number): number {
  return (saqTotal / SAQ_TOTAL_MAX) * SAQ_WEIGHT;
}

export function calculateDBQContribution(dbq: number): number {
  return (dbq / DBQ_MAX) * DBQ_WEIGHT;
}

export function calculateLEQContribution(leq: number): number {
  return (leq / LEQ_MAX) * LEQ_WEIGHT;
}

export function calculateCompositeScore(args: {
  mcq: number;
  saqTotal: number;
  dbq: number;
  leq: number;
}): {
  mcqContribution: number;
  saqContribution: number;
  dbqContribution: number;
  leqContribution: number;
  composite: number;
} {
  const mcqContribution = calculateMCQContribution(args.mcq);
  const saqContribution = calculateSAQContribution(args.saqTotal);
  const dbqContribution = calculateDBQContribution(args.dbq);
  const leqContribution = calculateLEQContribution(args.leq);
  const raw =
    mcqContribution + saqContribution + dbqContribution + leqContribution;
  const composite = Math.min(COMPOSITE_MAX, Math.max(0, raw));
  return {
    mcqContribution,
    saqContribution,
    dbqContribution,
    leqContribution,
    composite,
  };
}

export function formatCompositeScore(composite: number): string {
  return composite.toFixed(2);
}

export function determineAPScore(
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
  for (const row of AP_SCORE_BOUNDARIES) {
    if (compositeScore >= row.minComposite) return row.ap;
  }
  return 1;
}

export function getAPScoreClassification(
  apScore: 1 | 2 | 3 | 4 | 5,
): string {
  return (
    AP_SCORE_BOUNDARIES.find((t) => t.ap === apScore)?.label ?? 'Unknown'
  );
}

export function getAPWorldScoreInterpretation(
  apScore: 1 | 2 | 3 | 4 | 5,
): string {
  const label = getAPScoreClassification(apScore);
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

export function formatApWorldResult(
  result: ApWorldResult,
  pageUrl: string,
): string {
  return [
    `MCQ ${result.mcq}/${MCQ_MAX}`,
    `SAQ ${result.saqTotal}/${SAQ_TOTAL_MAX} (${result.saq1}+${result.saq2}+${result.saq3})`,
    `DBQ ${result.dbq}/${DBQ_MAX}`,
    `LEQ ${result.leq}/${LEQ_MAX}`,
    `Composite ${result.compositeDisplay}/${COMPOSITE_MAX}`,
    `AP® ${result.apScore} (${result.qualification})`,
    pageUrl,
  ].join('\n');
}

export function formatResultSummary(
  result: ApWorldResult,
  pageUrl: string,
): string {
  return formatApWorldResult(result, pageUrl);
}

export function buildApWorldResult(args: {
  mcq: number;
  saq1: number;
  saq2: number;
  saq3: number;
  dbq: number;
  leq: number;
}): ApWorldResult | null {
  if (!validateMcqScore(args.mcq)) return null;
  if (!validateSaqScore(args.saq1)) return null;
  if (!validateSaqScore(args.saq2)) return null;
  if (!validateSaqScore(args.saq3)) return null;
  if (!validateDbqScore(args.dbq)) return null;
  if (!validateLeqScore(args.leq)) return null;

  const saqTotal = calculateSaqTotal(args.saq1, args.saq2, args.saq3);
  const weighted = calculateCompositeScore({
    mcq: args.mcq,
    saqTotal,
    dbq: args.dbq,
    leq: args.leq,
  });
  const apScore = determineAPScore(weighted.composite);
  if (apScore == null) return null;

  const qualification = getAPScoreClassification(apScore);
  const interpretation = getAPWorldScoreInterpretation(apScore);
  const compositeDisplay = formatCompositeScore(weighted.composite);
  const totalRawPoints =
    args.mcq + saqTotal + args.dbq + args.leq;
  const totalRawMax = MCQ_MAX + SAQ_TOTAL_MAX + DBQ_MAX + LEQ_MAX;

  return {
    mcq: args.mcq,
    saq1: args.saq1,
    saq2: args.saq2,
    saq3: args.saq3,
    saqTotal,
    dbq: args.dbq,
    leq: args.leq,
    mcqContribution: weighted.mcqContribution,
    saqContribution: weighted.saqContribution,
    dbqContribution: weighted.dbqContribution,
    leqContribution: weighted.leqContribution,
    composite: weighted.composite,
    compositeDisplay,
    overallPercent: weighted.composite,
    totalRawPoints,
    totalRawMax,
    apScore,
    qualification,
    interpretation,
    summaryText: `AP® ${apScore} · composite ${compositeDisplay}/${COMPOSITE_MAX}`,
    explanation: `MCQ ${weighted.mcqContribution.toFixed(4)} + SAQ ${weighted.saqContribution.toFixed(4)} + DBQ ${weighted.dbqContribution.toFixed(4)} + LEQ ${weighted.leqContribution.toFixed(4)} = ${compositeDisplay}. ${MODEL_NOTE}`,
  };
}
