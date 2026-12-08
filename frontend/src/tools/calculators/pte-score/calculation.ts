/**
 * PTE Score Calculator — pure interpretation & concordance lookup engine.
 */

import {
  CEFR_ALIGNMENT,
  COMPARISON_TABLE_ROWS,
  CONCORDANCE_SOURCE,
  CONCORDANCE_VERSION,
  IELTS_OVERALL_CONCORDANCE,
  PTE_MAX,
  PTE_MIN,
  TOEFL_CEFR_BRIDGE,
  type CefrAlignmentRow,
  type IeltsConcordanceRow,
  type ToeflCefrBridgeRow,
} from './concordance-tables';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type PteScoreResult,
} from './types';

export {
  CEFR_ALIGNMENT,
  CONCORDANCE_SOURCE,
  CONCORDANCE_VERSION,
  COMPARISON_TABLE_ROWS,
  DISCLAIMER,
  IELTS_OVERALL_CONCORDANCE,
  MODEL_NOTE,
  PTE_MAX,
  PTE_MIN,
};

/** Accept integers or one decimal place in [10, 90]. */
export function parsePteScore(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  if (!/^\d+(\.\d{1})?$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  if (n < PTE_MIN || n > PTE_MAX) return null;
  return n;
}

export function validatePTEScore(raw: string): {
  ok: boolean;
  value: number | null;
  error?: string;
} {
  const t = raw.trim();
  if (!t) return { ok: false, value: null };

  if (/^-/.test(t)) {
    return {
      ok: false,
      value: null,
      error: 'PTE score cannot be negative.',
    };
  }
  if (!/^\d+(\.\d+)?$/.test(t)) {
    return {
      ok: false,
      value: null,
      error: 'Enter a numeric PTE Academic score.',
    };
  }
  if (!/^\d+(\.\d{1})?$/.test(t)) {
    return {
      ok: false,
      value: null,
      error: 'Use at most one decimal place (e.g. 65 or 65.5).',
    };
  }

  const n = Number(t);
  if (!Number.isFinite(n)) {
    return {
      ok: false,
      value: null,
      error: 'Enter a numeric PTE Academic score.',
    };
  }
  if (n < PTE_MIN) {
    return {
      ok: false,
      value: null,
      error: `PTE Academic overall scores start at ${PTE_MIN}.`,
    };
  }
  if (n > PTE_MAX) {
    return {
      ok: false,
      value: null,
      error: `PTE Academic overall scores go up to ${PTE_MAX}.`,
    };
  }

  return { ok: true, value: n };
}

export function getCEFRComparison(score: number): CefrAlignmentRow | null {
  if (!Number.isFinite(score) || score < PTE_MIN || score > PTE_MAX) {
    return null;
  }
  return (
    CEFR_ALIGNMENT.find((row) => score >= row.pteMin && score <= row.pteMax) ??
    null
  );
}

export function getIELTSComparison(score: number): IeltsConcordanceRow | null {
  if (!Number.isFinite(score) || score < PTE_MIN || score > PTE_MAX) {
    return null;
  }
  return (
    IELTS_OVERALL_CONCORDANCE.find(
      (row) => score >= row.pteMin && score <= row.pteMax,
    ) ?? null
  );
}

export function getTOEFLComparison(
  score: number,
): ToeflCefrBridgeRow | null {
  const cefr = getCEFRComparison(score);
  if (!cefr) return null;
  return (
    TOEFL_CEFR_BRIDGE.find((row) => row.cefrLevel === cefr.level) ?? null
  );
}

export function getPTEBand(score: number): {
  cefr: CefrAlignmentRow;
  ielts: IeltsConcordanceRow | null;
  toefl: ToeflCefrBridgeRow | null;
} | null {
  const cefr = getCEFRComparison(score);
  if (!cefr) return null;
  return {
    cefr,
    ielts: getIELTSComparison(score),
    toefl: getTOEFLComparison(score),
  };
}

export function interpretPTEScore(score: number): string {
  const cefr = getCEFRComparison(score);
  if (!cefr) return '';
  return `${cefr.label} (${cefr.level}). ${cefr.description}`;
}

function formatScoreDisplay(score: number): string {
  return Number.isInteger(score) ? String(score) : score.toFixed(1);
}

export function generatePTEScoreBreakdown(result: {
  score: number;
  proficiencyLabel: string;
  cefrLevel: string;
  ieltsDisplay: string;
  toeflDisplay: string;
}): string {
  return [
    `PTE Academic overall = ${formatScoreDisplay(result.score)} / ${PTE_MAX}`,
    `Proficiency = ${result.proficiencyLabel}`,
    `CEFR = ${result.cefrLevel}`,
    `IELTS Academic (Pearson July 2025 concordance) = ${result.ieltsDisplay}`,
    `TOEFL iBT (CEFR-bridged approximate) = ${result.toeflDisplay}`,
    `Source version = ${CONCORDANCE_VERSION}`,
  ].join('\n');
}

export function formatPTEScoreResult(args: {
  score: number;
  cefr: CefrAlignmentRow;
  ielts: IeltsConcordanceRow | null;
  toefl: ToeflCefrBridgeRow | null;
}): PteScoreResult {
  const scoreDisplay = formatScoreDisplay(args.score);
  const ieltsDisplay =
    args.ielts != null ? args.ielts.ieltsBand.toFixed(1) : 'Not in published table';
  const toeflDisplay =
    args.toefl != null
      ? `${args.toefl.toeflMin}–${args.toefl.toeflMax} (approx.)`
      : 'Not published for this CEFR band';

  const bandRangeLabel = `CEFR ${args.cefr.level} (PTE ${args.cefr.pteMin}–${args.cefr.pteMax})`;
  const interpretation = interpretPTEScore(args.score);
  const breakdownText = generatePTEScoreBreakdown({
    score: args.score,
    proficiencyLabel: args.cefr.label,
    cefrLevel: args.cefr.level,
    ieltsDisplay,
    toeflDisplay,
  });

  const explanation = [
    `Your entered PTE Academic overall score is ${scoreDisplay} out of ${PTE_MAX}.`,
    `Pearson’s CEFR alignment places this in ${args.cefr.level} (${args.cefr.label}).`,
    args.ielts
      ? `Pearson’s July 2025 overall concordance maps PTE ${args.ielts.pteMin}–${args.ielts.pteMax} to IELTS Academic ${args.ielts.ieltsBand.toFixed(1)}.`
      : 'No IELTS Academic overall concordance row is published for this PTE score (table begins at PTE 24).',
    args.toefl
      ? `TOEFL iBT ${args.toefl.toeflMin}–${args.toefl.toeflMax} is shown only as a CEFR-bridged approximate range; Pearson has not published an updated direct PTE–TOEFL concordance.`
      : 'No TOEFL iBT range is shown for this CEFR band in the 2017 CEFR-bridged appendix.',
  ].join(' ');

  return {
    score: args.score,
    scoreDisplay,
    proficiencyLabel: args.cefr.label,
    cefrLevel: args.cefr.level,
    cefrDescription: args.cefr.description,
    ieltsBand: args.ielts?.ieltsBand ?? null,
    ieltsDisplay,
    toeflMin: args.toefl?.toeflMin ?? null,
    toeflMax: args.toefl?.toeflMax ?? null,
    toeflDisplay,
    bandRangeLabel,
    interpretation,
    breakdownText,
    summaryText: `PTE ${scoreDisplay}/90 · ${args.cefr.label} · CEFR ${args.cefr.level}`,
    explanation,
  };
}

export function buildPteScoreResult(score: number): PteScoreResult | null {
  const band = getPTEBand(score);
  if (!band) return null;
  return formatPTEScoreResult({
    score,
    cefr: band.cefr,
    ielts: band.ielts,
    toefl: band.toefl,
  });
}

export function formatResultSummary(
  result: PteScoreResult,
  pageUrl: string,
): string {
  return [
    result.summaryText,
    `IELTS Academic: ${result.ieltsDisplay}`,
    `TOEFL iBT: ${result.toeflDisplay}`,
    result.breakdownText,
    pageUrl,
  ].join('\n');
}

export function generatePTEScoreShareResult(
  result: PteScoreResult,
  pageUrl: string,
): string {
  return formatResultSummary(result, pageUrl);
}

export function comparisonRowForScore(score: number) {
  return (
    COMPARISON_TABLE_ROWS.find(
      (row) => score >= row.pteMin && score <= row.pteMax,
    ) ?? null
  );
}
