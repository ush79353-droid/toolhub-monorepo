/**
 * Final Grade Calculator — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type AssignmentBreakdown,
  type AssignmentRow,
  type FinalGradeMode,
  type FinalGradeResult,
  type LetterGrade,
  type TargetStatus,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

/** Illustrative default letter bands (inclusive lower bound). */
export const DEFAULT_LETTER_BANDS: readonly {
  min: number;
  letter: LetterGrade;
}[] = [
  { min: 97, letter: 'A+' },
  { min: 93, letter: 'A' },
  { min: 90, letter: 'A-' },
  { min: 87, letter: 'B+' },
  { min: 83, letter: 'B' },
  { min: 80, letter: 'B-' },
  { min: 77, letter: 'C+' },
  { min: 73, letter: 'C' },
  { min: 70, letter: 'C-' },
  { min: 60, letter: 'D' },
  { min: 0, letter: 'F' },
] as const;

export function validateCurrentGrade(value: number): boolean {
  return Number.isFinite(value) && value >= 0 && value <= 100;
}

export function validateFinalExamWeight(value: number): boolean {
  return Number.isFinite(value) && value >= 0 && value <= 100;
}

export function validateTargetGrade(value: number): boolean {
  return Number.isFinite(value) && value >= 0 && value <= 100;
}

export function validateExamScore(value: number): boolean {
  return Number.isFinite(value) && value >= 0 && value <= 100;
}

/** W as decimal 0–1. */
export function calculateFinalCourseGrade(
  currentGrade: number,
  examWeightPercent: number,
  examScore: number,
): number | null {
  if (
    !validateCurrentGrade(currentGrade) ||
    !validateFinalExamWeight(examWeightPercent) ||
    !validateExamScore(examScore)
  ) {
    return null;
  }
  const w = examWeightPercent / 100;
  return currentGrade * (1 - w) + examScore * w;
}

export function calculateRequiredExamScore(
  currentGrade: number,
  examWeightPercent: number,
  targetGrade: number,
): number | null {
  if (
    !validateCurrentGrade(currentGrade) ||
    !validateFinalExamWeight(examWeightPercent) ||
    !validateTargetGrade(targetGrade)
  ) {
    return null;
  }
  if (!(examWeightPercent > 0)) return null;
  const w = examWeightPercent / 100;
  return (targetGrade - currentGrade * (1 - w)) / w;
}

export function calculateMaximumPossibleGrade(
  currentGrade: number,
  examWeightPercent: number,
): number | null {
  return calculateFinalCourseGrade(currentGrade, examWeightPercent, 100);
}

export function calculatePointsBasedGrade(
  pointsEarned: number,
  totalPoints: number,
): number | null {
  if (
    !Number.isFinite(pointsEarned) ||
    !Number.isFinite(totalPoints) ||
    pointsEarned < 0 ||
    !(totalPoints > 0)
  ) {
    return null;
  }
  return (pointsEarned / totalPoints) * 100;
}

export function calculateAssignmentPercentage(
  earned: number,
  maximum: number,
): number | null {
  if (
    !Number.isFinite(earned) ||
    !Number.isFinite(maximum) ||
    earned < 0 ||
    !(maximum > 0)
  ) {
    return null;
  }
  return (earned / maximum) * 100;
}

/** Weight is a percentage (e.g. 30). Contribution = (score/max) × weight. */
export function calculateWeightedAssignmentGrade(
  rows: readonly { score: number; maximum: number; weight: number }[],
): number | null {
  if (rows.length === 0) return null;
  let sum = 0;
  for (const row of rows) {
    if (
      !Number.isFinite(row.score) ||
      !Number.isFinite(row.maximum) ||
      !Number.isFinite(row.weight) ||
      row.score < 0 ||
      !(row.maximum > 0) ||
      row.weight < 0
    ) {
      return null;
    }
    sum += (row.score / row.maximum) * row.weight;
  }
  return sum;
}

export function calculateRemainingAssessmentWeight(
  totalWeightPercent: number,
): number {
  if (!Number.isFinite(totalWeightPercent)) return 100;
  return Math.max(0, 100 - totalWeightPercent);
}

export function convertPercentageToLetterGrade(
  percent: number,
  bands: readonly { min: number; letter: LetterGrade }[] = DEFAULT_LETTER_BANDS,
): LetterGrade | null {
  if (!Number.isFinite(percent)) return null;
  for (const band of bands) {
    if (percent >= band.min) return band.letter;
  }
  return 'F';
}

export function formatFinalGradeResult(value: number): string {
  if (!Number.isFinite(value)) return '';
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  return rounded.toFixed(2);
}

export function resolveTargetStatus(requiredExam: number): TargetStatus {
  if (!Number.isFinite(requiredExam)) return 'n/a';
  if (requiredExam > 100) return 'unachievable';
  if (requiredExam < 0) return 'already-secured';
  return 'achievable';
}

export function parsePercent(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function buildAssignmentBreakdown(
  assignments: readonly AssignmentRow[],
): AssignmentBreakdown[] {
  const out: AssignmentBreakdown[] = [];
  for (const a of assignments) {
    const score = parsePercent(a.score);
    const maximum = parsePercent(a.maximum);
    const weight = parsePercent(a.weight);
    if (score == null || maximum == null || weight == null) continue;
    if (!(maximum > 0) || score < 0 || weight < 0) continue;
    const percent = (score / maximum) * 100;
    const contribution = (score / maximum) * weight;
    out.push({
      id: a.id,
      name: a.name.trim() || 'Assignment',
      percent,
      weight,
      contribution,
    });
  }
  return out;
}

function weightNoteForTotal(totalWeight: number): string | null {
  if (Math.abs(totalWeight - 100) < 1e-9) return null;
  if (totalWeight < 100) {
    return `Completed weight is ${formatFinalGradeResult(totalWeight)}% (remaining ${formatFinalGradeResult(100 - totalWeight)}%). Result is the completed-weight contribution — not silently renormalized to 100%.`;
  }
  return `Weights total ${formatFinalGradeResult(totalWeight)}% (over 100%). Result is the raw weighted sum — not silently renormalized.`;
}

export function buildFinalGradeResult(args: {
  mode: FinalGradeMode;
  currentGrade: number | null;
  examWeight: number | null;
  examScore: number | null;
  targetGrade: number | null;
  pointsEarned: number | null;
  pointsPossible: number | null;
  showLetterGrade: boolean;
  assignments: readonly AssignmentRow[];
}): FinalGradeResult | null {
  const {
    mode,
    currentGrade,
    examWeight,
    examScore,
    targetGrade,
    pointsEarned,
    pointsPossible,
    showLetterGrade,
    assignments,
  } = args;

  if (mode === 'final-course') {
    if (currentGrade == null || examWeight == null || examScore == null) {
      return null;
    }
    const finalGrade = calculateFinalCourseGrade(
      currentGrade,
      examWeight,
      examScore,
    );
    if (finalGrade == null || !Number.isFinite(finalGrade)) return null;
    const maxPossible = calculateMaximumPossibleGrade(currentGrade, examWeight);
    const letter = showLetterGrade
      ? convertPercentageToLetterGrade(finalGrade)
      : null;
    return {
      mode,
      primaryLabel: 'Final course grade',
      primaryValue: finalGrade,
      letterGrade: letter,
      currentGrade,
      examWeight,
      examScore,
      targetGrade: null,
      requiredExamScore: null,
      maximumPossibleGrade: maxPossible,
      targetStatus: 'n/a',
      pointsEarned: null,
      pointsPossible: null,
      assignmentCount: 0,
      totalWeight: 0,
      remainingWeight: 0,
      weightedGrade: null,
      weightNote: null,
      breakdown: [],
      summaryText: `Final course grade ${formatFinalGradeResult(finalGrade)}%${letter ? ` (${letter})` : ''}`,
      explanation: `F = ${currentGrade}×(1−${examWeight / 100}) + ${examScore}×${examWeight / 100} = ${formatFinalGradeResult(finalGrade)}%.`,
    };
  }

  if (mode === 'required-exam') {
    if (currentGrade == null || examWeight == null || targetGrade == null) {
      return null;
    }
    if (!(examWeight > 0)) return null;
    const required = calculateRequiredExamScore(
      currentGrade,
      examWeight,
      targetGrade,
    );
    if (required == null || !Number.isFinite(required)) return null;
    const status = resolveTargetStatus(required);
    const maxPossible = calculateMaximumPossibleGrade(currentGrade, examWeight);
    const letter =
      showLetterGrade && status === 'achievable'
        ? convertPercentageToLetterGrade(targetGrade)
        : showLetterGrade
          ? convertPercentageToLetterGrade(targetGrade)
          : null;
    let explanation: string;
    if (status === 'unachievable') {
      explanation = `Required exam ${formatFinalGradeResult(required)}% exceeds 100%. Target ${targetGrade}% is not achievable with current grade ${currentGrade}% and exam weight ${examWeight}%. Max possible ≈ ${formatFinalGradeResult(maxPossible ?? NaN)}%.`;
    } else if (status === 'already-secured') {
      explanation = `Required exam ${formatFinalGradeResult(required)}% is below 0%. The target ${targetGrade}% is already secured by the current grade alone under these weights.`;
    } else {
      explanation = `E = (${targetGrade} − ${currentGrade}×(1−${examWeight / 100})) / ${examWeight / 100} = ${formatFinalGradeResult(required)}%.`;
    }
    return {
      mode,
      primaryLabel: 'Required final exam score',
      primaryValue: required,
      letterGrade: letter,
      currentGrade,
      examWeight,
      examScore: null,
      targetGrade,
      requiredExamScore: required,
      maximumPossibleGrade: maxPossible,
      targetStatus: status,
      pointsEarned: null,
      pointsPossible: null,
      assignmentCount: 0,
      totalWeight: 0,
      remainingWeight: 0,
      weightedGrade: null,
      weightNote: null,
      breakdown: [],
      summaryText: `Required final exam ${formatFinalGradeResult(required)}% (${status})`,
      explanation,
    };
  }

  if (mode === 'points') {
    if (pointsEarned == null || pointsPossible == null) return null;
    const grade = calculatePointsBasedGrade(pointsEarned, pointsPossible);
    if (grade == null || !Number.isFinite(grade)) return null;
    const letter = showLetterGrade
      ? convertPercentageToLetterGrade(grade)
      : null;
    return {
      mode,
      primaryLabel: 'Points-based grade',
      primaryValue: grade,
      letterGrade: letter,
      currentGrade: null,
      examWeight: null,
      examScore: null,
      targetGrade: null,
      requiredExamScore: null,
      maximumPossibleGrade: null,
      targetStatus: 'n/a',
      pointsEarned,
      pointsPossible,
      assignmentCount: 0,
      totalWeight: 0,
      remainingWeight: 0,
      weightedGrade: null,
      weightNote: null,
      breakdown: [],
      summaryText: `Grade ${formatFinalGradeResult(grade)}%${letter ? ` (${letter})` : ''}`,
      explanation: `${pointsEarned} / ${pointsPossible} × 100 = ${formatFinalGradeResult(grade)}%.`,
    };
  }

  // weighted
  const breakdown = buildAssignmentBreakdown(assignments);
  if (breakdown.length === 0) return null;
  const totalWeight = breakdown.reduce((s, b) => s + b.weight, 0);
  const weighted = breakdown.reduce((s, b) => s + b.contribution, 0);
  if (!Number.isFinite(weighted)) return null;
  const remaining = calculateRemainingAssessmentWeight(totalWeight);
  const letter = showLetterGrade
    ? convertPercentageToLetterGrade(weighted)
    : null;
  const note = weightNoteForTotal(totalWeight);

  return {
    mode,
    primaryLabel: 'Weighted course grade',
    primaryValue: weighted,
    letterGrade: letter,
    currentGrade: null,
    examWeight: null,
    examScore: null,
    targetGrade: null,
    requiredExamScore: null,
    maximumPossibleGrade: null,
    targetStatus: 'n/a',
    pointsEarned: null,
    pointsPossible: null,
    assignmentCount: breakdown.length,
    totalWeight,
    remainingWeight: remaining,
    weightedGrade: weighted,
    weightNote: note,
    breakdown,
    summaryText: `Weighted grade ${formatFinalGradeResult(weighted)}%${letter ? ` (${letter})` : ''}`,
    explanation:
      note ??
      `Σ((score/max)×weight) over ${breakdown.length} assignment(s) = ${formatFinalGradeResult(weighted)}%.`,
  };
}

export function formatResultSummary(
  result: FinalGradeResult,
  pageUrl: string,
): string {
  return [
    result.summaryText,
    `Mode ${result.mode}`,
    result.explanation,
    pageUrl,
  ].join('\n');
}
