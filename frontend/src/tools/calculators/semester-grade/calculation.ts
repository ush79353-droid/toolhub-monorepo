/**
 * Semester Grade Calculator — pure weighted Q1/Q2/final engine.
 */

import {
  DISCLAIMER,
  DISPLAY_DECIMALS,
  GRADE_MAX,
  GRADE_MIN,
  MODEL_NOTE,
  WEIGHT_TARGET,
  WEIGHT_TOLERANCE,
  type SemesterGradeMode,
  type SemesterGradeResult,
  type TargetStatus,
} from './types';

export { DISCLAIMER, MODEL_NOTE, GRADE_MAX, GRADE_MIN, WEIGHT_TARGET };

/** Illustrative letter bands (inclusive lower bound). */
export const DEFAULT_LETTER_BANDS: readonly {
  min: number;
  letter: string;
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

export function parseNumber(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function isValidGrade(value: number): boolean {
  return Number.isFinite(value) && value >= GRADE_MIN && value <= GRADE_MAX;
}

export function isValidWeight(value: number): boolean {
  return Number.isFinite(value) && value >= 0 && value <= 100;
}

export function validateGradeWeights(
  w1: number,
  w2: number,
  w3: number,
): { ok: boolean; total: number; error?: string } {
  if (!isValidWeight(w1) || !isValidWeight(w2) || !isValidWeight(w3)) {
    return { ok: false, total: NaN, error: 'Weights must be between 0 and 100.' };
  }
  const total = w1 + w2 + w3;
  if (Math.abs(total - WEIGHT_TARGET) > WEIGHT_TOLERANCE) {
    return {
      ok: false,
      total,
      error: `Weights must total ${WEIGHT_TARGET}% (currently ${formatSemesterGrade(total)}%).`,
    };
  }
  return { ok: true, total };
}

/** Contribution = grade × (weight% / 100). */
export function calculateGradeContribution(
  grade: number,
  weightPercent: number,
): number | null {
  if (!isValidGrade(grade) || !isValidWeight(weightPercent)) return null;
  return grade * (weightPercent / 100);
}

export function calculateWeightedSemesterGrade(
  q1: number,
  w1: number,
  q2: number,
  w2: number,
  finalExam: number,
  w3: number,
): number | null {
  const weights = validateGradeWeights(w1, w2, w3);
  if (!weights.ok) return null;
  if (!isValidGrade(q1) || !isValidGrade(q2) || !isValidGrade(finalExam)) {
    return null;
  }
  const c1 = calculateGradeContribution(q1, w1);
  const c2 = calculateGradeContribution(q2, w2);
  const c3 = calculateGradeContribution(finalExam, w3);
  if (c1 == null || c2 == null || c3 == null) return null;
  const sum = c1 + c2 + c3;
  if (!Number.isFinite(sum)) return null;
  return sum;
}

/**
 * Required Final = (Desired − Q1×W1 − Q2×W2) / W3
 * Weights as percentages; converted to decimals inside.
 */
export function calculateRequiredFinalExamGrade(
  q1: number,
  w1: number,
  q2: number,
  w2: number,
  w3: number,
  desired: number,
): number | null {
  const weights = validateGradeWeights(w1, w2, w3);
  if (!weights.ok) return null;
  if (!(w3 > 0)) return null;
  if (
    !isValidGrade(q1) ||
    !isValidGrade(q2) ||
    !isValidGrade(desired)
  ) {
    return null;
  }
  const existing =
    q1 * (w1 / 100) + q2 * (w2 / 100);
  const required = (desired - existing) / (w3 / 100);
  if (!Number.isFinite(required)) return null;
  return required;
}

export function resolveTargetStatus(required: number): TargetStatus {
  if (!Number.isFinite(required)) return 'n/a';
  if (required > GRADE_MAX) return 'unachievable';
  if (required < GRADE_MIN) return 'already-secured';
  return 'achievable';
}

export function interpretSemesterGrade(percent: number): string {
  if (!Number.isFinite(percent)) return '';
  const letter = convertPercentageToLetterGrade(percent);
  if (percent >= 90) {
    return `Excellent standing (${letter ?? 'A-range'}). Strong semester performance under these weights.`;
  }
  if (percent >= 80) {
    return `Good standing (${letter ?? 'B-range'}). Solid semester result — confirm your school’s letter cutoffs.`;
  }
  if (percent >= 70) {
    return `Satisfactory range (${letter ?? 'C-range'}). Check whether your course requires a higher minimum to pass.`;
  }
  if (percent >= 60) {
    return `Borderline (${letter ?? 'D'}). Review your syllabus for the official passing threshold.`;
  }
  return `Below typical passing thresholds (${letter ?? 'F'}). Confirm your school’s policy and plan recovery options.`;
}

export function convertPercentageToLetterGrade(
  percent: number,
  bands: readonly { min: number; letter: string }[] = DEFAULT_LETTER_BANDS,
): string | null {
  if (!Number.isFinite(percent)) return null;
  for (const band of bands) {
    if (percent >= band.min) return band.letter;
  }
  return 'F';
}

export function formatSemesterGrade(
  value: number,
  decimals = DISPLAY_DECIMALS,
): string {
  if (!Number.isFinite(value)) return '';
  const factor = 10 ** decimals;
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  return rounded.toFixed(decimals);
}

export function formatSemesterGradeResult(args: {
  mode: SemesterGradeMode;
  q1: number;
  w1: number;
  q2: number;
  w2: number;
  w3: number;
  finalExam: number | null;
  desired: number | null;
  semester: number | null;
  requiredFinal: number | null;
}): SemesterGradeResult | null {
  const c1 = calculateGradeContribution(args.q1, args.w1);
  const c2 = calculateGradeContribution(args.q2, args.w2);
  if (c1 == null || c2 == null) return null;

  if (args.mode === 'semester') {
    if (args.finalExam == null || args.semester == null) return null;
    const c3 = calculateGradeContribution(args.finalExam, args.w3);
    if (c3 == null) return null;
    const letter = convertPercentageToLetterGrade(args.semester);
    const interpretation = interpretSemesterGrade(args.semester);
    const breakdownText = [
      `Q1: ${formatSemesterGrade(args.q1)}% × ${formatSemesterGrade(args.w1)}% = ${formatSemesterGrade(c1)}`,
      `Q2: ${formatSemesterGrade(args.q2)}% × ${formatSemesterGrade(args.w2)}% = ${formatSemesterGrade(c2)}`,
      `Final: ${formatSemesterGrade(args.finalExam)}% × ${formatSemesterGrade(args.w3)}% = ${formatSemesterGrade(c3)}`,
      `Semester = ${formatSemesterGrade(c1)} + ${formatSemesterGrade(c2)} + ${formatSemesterGrade(c3)} = ${formatSemesterGrade(args.semester)}%`,
    ].join('\n');
    return {
      mode: args.mode,
      q1Grade: args.q1,
      q1Weight: args.w1,
      q1Contribution: c1,
      q2Grade: args.q2,
      q2Weight: args.w2,
      q2Contribution: c2,
      finalGrade: args.finalExam,
      finalWeight: args.w3,
      finalContribution: c3,
      semesterGrade: args.semester,
      requiredFinal: null,
      desiredSemester: null,
      targetStatus: 'n/a',
      letterGrade: letter,
      interpretation,
      breakdownText,
      summaryText: `Semester grade ${formatSemesterGrade(args.semester)}%${letter ? ` (${letter})` : ''}`,
      explanation: `Semester = (${args.q1}×${args.w1 / 100}) + (${args.q2}×${args.w2 / 100}) + (${args.finalExam}×${args.w3 / 100}) = ${formatSemesterGrade(args.semester)}%.`,
    };
  }

  // required-final
  if (args.desired == null || args.requiredFinal == null) return null;
  const status = resolveTargetStatus(args.requiredFinal);
  let explanation: string;
  if (status === 'unachievable') {
    explanation = `Required final ${formatSemesterGrade(args.requiredFinal)}% exceeds ${GRADE_MAX}%. Target ${formatSemesterGrade(args.desired)}% is not achievable with Q1 ${args.q1}% and Q2 ${args.q2}% under these weights.`;
  } else if (status === 'already-secured') {
    explanation = `Required final ${formatSemesterGrade(args.requiredFinal)}% is below ${GRADE_MIN}%. Target ${formatSemesterGrade(args.desired)}% is already reached by the quarter grades alone.`;
  } else {
    explanation = `Required final = (${args.desired} − ${args.q1}×${args.w1 / 100} − ${args.q2}×${args.w2 / 100}) / ${args.w3 / 100} = ${formatSemesterGrade(args.requiredFinal)}%.`;
  }
  const breakdownText = [
    `Q1 contribution: ${formatSemesterGrade(c1)}`,
    `Q2 contribution: ${formatSemesterGrade(c2)}`,
    `Desired semester: ${formatSemesterGrade(args.desired)}%`,
    `Final weight: ${formatSemesterGrade(args.w3)}%`,
    `Required final: ${formatSemesterGrade(args.requiredFinal)}% (${status})`,
  ].join('\n');

  return {
    mode: args.mode,
    q1Grade: args.q1,
    q1Weight: args.w1,
    q1Contribution: c1,
    q2Grade: args.q2,
    q2Weight: args.w2,
    q2Contribution: c2,
    finalGrade: null,
    finalWeight: args.w3,
    finalContribution: null,
    semesterGrade: args.desired,
    requiredFinal: args.requiredFinal,
    desiredSemester: args.desired,
    targetStatus: status,
    letterGrade:
      status === 'achievable'
        ? convertPercentageToLetterGrade(args.desired)
        : convertPercentageToLetterGrade(args.desired),
    interpretation:
      status === 'achievable'
        ? `You need about ${formatSemesterGrade(args.requiredFinal)}% on the final to reach ${formatSemesterGrade(args.desired)}%.`
        : status === 'unachievable'
          ? 'Target cannot be reached with the final exam alone under this weight setup.'
          : 'Your quarter grades already meet or exceed the desired semester grade under these weights.',
    breakdownText,
    summaryText: `Required final ${formatSemesterGrade(args.requiredFinal)}% (${status})`,
    explanation,
  };
}

export function buildSemesterGradeResult(args: {
  mode: SemesterGradeMode;
  q1: number;
  w1: number;
  q2: number;
  w2: number;
  w3: number;
  finalExam: number | null;
  desired: number | null;
}): SemesterGradeResult | null {
  if (args.mode === 'semester') {
    if (args.finalExam == null) return null;
    const semester = calculateWeightedSemesterGrade(
      args.q1,
      args.w1,
      args.q2,
      args.w2,
      args.finalExam,
      args.w3,
    );
    if (semester == null) return null;
    return formatSemesterGradeResult({
      mode: args.mode,
      q1: args.q1,
      w1: args.w1,
      q2: args.q2,
      w2: args.w2,
      w3: args.w3,
      finalExam: args.finalExam,
      desired: null,
      semester,
      requiredFinal: null,
    });
  }

  if (args.desired == null) return null;
  const required = calculateRequiredFinalExamGrade(
    args.q1,
    args.w1,
    args.q2,
    args.w2,
    args.w3,
    args.desired,
  );
  if (required == null) return null;
  return formatSemesterGradeResult({
    mode: args.mode,
    q1: args.q1,
    w1: args.w1,
    q2: args.q2,
    w2: args.w2,
    w3: args.w3,
    finalExam: null,
    desired: args.desired,
    semester: null,
    requiredFinal: required,
  });
}

export function formatResultSummary(
  result: SemesterGradeResult,
  pageUrl: string,
): string {
  return [
    result.summaryText,
    result.breakdownText,
    result.explanation,
    pageUrl,
  ].join('\n');
}

export function generateSemesterShareResult(
  result: SemesterGradeResult,
  pageUrl: string,
): string {
  return formatResultSummary(result, pageUrl);
}
