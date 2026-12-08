/**
 * PTE Score Calculator — interpret an existing PTE Academic overall score.
 */

export const MODEL_NOTE =
  'This tool interprets an official PTE Academic overall score you already have. It does not recalculate Pearson’s examination score from skill averages. IELTS values use Pearson’s July 2025 concordance; CEFR uses Pearson’s Score Guide; TOEFL iBT uses CEFR-bridged approximate ranges only (no updated direct Pearson PTE–TOEFL table yet).';

export const DISCLAIMER =
  'Educational reference only. Concordance is approximate. Institutions and immigration authorities set their own score requirements. PTE Academic is not the same as PTE Core. Always verify with Pearson and the receiving organization.';

export const GUIDANCE_NOTE =
  'Enter your official PTE Academic overall score (10–90). Interpretation and published comparisons update automatically.';

export const EMPTY_RESULT_MESSAGE =
  'Enter a valid PTE Academic overall score (10–90) to see interpretation and comparisons.';

export const SCORE_TOOLTIP =
  'Enter the overall score from your official PTE Academic score report. Valid range is 10–90. This calculator interprets that result; it does not generate a Pearson exam score.';

export interface PteScoreInput {
  score: string;
}

export interface PteScoreResult {
  score: number;
  scoreDisplay: string;
  proficiencyLabel: string;
  cefrLevel: string;
  cefrDescription: string;
  ieltsBand: number | null;
  ieltsDisplay: string;
  toeflMin: number | null;
  toeflMax: number | null;
  toeflDisplay: string;
  bandRangeLabel: string;
  interpretation: string;
  breakdownText: string;
  summaryText: string;
  explanation: string;
}

export interface PteScoreFieldErrors {
  form?: string;
  score?: string;
}

export function createDefaultInput(): PteScoreInput {
  return { score: '65' };
}

export function createEmptyInput(): PteScoreInput {
  return createDefaultInput();
}

export function createBlankInput(): PteScoreInput {
  return { score: '' };
}
