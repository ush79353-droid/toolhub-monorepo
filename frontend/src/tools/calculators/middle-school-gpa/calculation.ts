/**
 * Middle School GPA Calculator — pure unweighted / weighted / cumulative engine.
 */

import {
  DISCLAIMER,
  LETTER_GRADES,
  MODEL_NOTE,
  scaleMax,
  type CourseBreakdown,
  type CourseRow,
  type CustomScaleRow,
  type GradingScaleId,
  type LetterGrade,
  type MsGpaResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export const SCALE_4_MAP: Record<LetterGrade, number> = {
  'A+': 4.0,
  A: 4.0,
  'A-': 3.7,
  'B+': 3.3,
  B: 3.0,
  'B-': 2.7,
  'C+': 2.3,
  C: 2.0,
  'C-': 1.7,
  'D+': 1.3,
  D: 1.0,
  'D-': 0.7,
  F: 0.0,
};

/** Default middle-school illustrative map (A+ = 4.3). */
export const SCALE_43_MAP: Record<LetterGrade, number> = {
  ...SCALE_4_MAP,
  'A+': 4.3,
};

export function isLetterGrade(value: string): value is LetterGrade {
  return (LETTER_GRADES as readonly string[]).includes(value);
}

export function parseCustomScaleMap(
  rows: readonly CustomScaleRow[],
): Record<LetterGrade, number> | null {
  const map = {} as Record<LetterGrade, number>;
  const seen = new Set<string>();
  for (const row of rows) {
    if (!isLetterGrade(row.letter)) return null;
    if (seen.has(row.letter)) return null;
    seen.add(row.letter);
    const n = Number(row.points.trim());
    if (!Number.isFinite(n) || n < 0) return null;
    map[row.letter] = n;
  }
  for (const letter of LETTER_GRADES) {
    if (!(letter in map)) return null;
  }
  return map;
}

export function getGradePointMap(
  scale: GradingScaleId,
  customScale?: readonly CustomScaleRow[],
): Record<LetterGrade, number> | null {
  if (scale === 'scale4') return { ...SCALE_4_MAP };
  if (scale === 'scale43') return { ...SCALE_43_MAP };
  if (scale === 'custom') {
    return customScale ? parseCustomScaleMap(customScale) : null;
  }
  return null;
}

export function getGradePoints(
  letter: string,
  scale: GradingScaleId,
  customScale?: readonly CustomScaleRow[],
): number | null {
  if (!isLetterGrade(letter)) return null;
  const map = getGradePointMap(scale, customScale);
  if (!map) return null;
  return map[letter];
}

export function parseCredits(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

export function calculateUnweightedGPA(
  gradePoints: readonly number[],
): number | null {
  if (gradePoints.length === 0) return null;
  const sum = gradePoints.reduce((a, b) => a + b, 0);
  if (!Number.isFinite(sum)) return null;
  const gpa = sum / gradePoints.length;
  return Number.isFinite(gpa) ? gpa : null;
}

export function calculateWeightedGPA(
  pairs: readonly { gradePoints: number; credits: number }[],
): number | null {
  let qp = 0;
  let credits = 0;
  for (const p of pairs) {
    qp += p.gradePoints * p.credits;
    credits += p.credits;
  }
  if (!(credits > 0) || !Number.isFinite(qp)) return null;
  const gpa = qp / credits;
  return Number.isFinite(gpa) ? gpa : null;
}

export function calculateTotalCredits(credits: readonly number[]): number {
  return credits.reduce((a, b) => a + b, 0);
}

export function calculateCumulativeGPA(
  previousGpa: number,
  previousCredits: number,
  currentGpa: number,
  currentCredits: number,
): number | null {
  if (
    !Number.isFinite(previousGpa) ||
    !Number.isFinite(previousCredits) ||
    previousCredits < 0 ||
    !Number.isFinite(currentGpa) ||
    !Number.isFinite(currentCredits) ||
    !(currentCredits > 0)
  ) {
    return null;
  }
  const total = previousCredits + currentCredits;
  if (!(total > 0)) return null;
  const gpa =
    (previousGpa * previousCredits + currentGpa * currentCredits) / total;
  return Number.isFinite(gpa) ? gpa : null;
}

export function formatGPAResult(gpa: number): string {
  if (!Number.isFinite(gpa)) return '';
  const rounded = Math.round((gpa + Number.EPSILON) * 100) / 100;
  return rounded.toFixed(2);
}

export function generateGPABreakdown(
  breakdown: readonly CourseBreakdown[],
  unweightedGpa: number,
  weightedGpa: number | null,
  showsWeighted: boolean,
): string {
  const lines = breakdown.map(
    (b) =>
      `Course ${b.index}: ${b.gradeLabel} = ${b.gradePoints}` +
      (showsWeighted ? ` × ${b.credits} = ${b.qualityPoints}` : ''),
  );
  if (showsWeighted && weightedGpa != null) {
    const totalQp = breakdown.reduce((s, b) => s + b.qualityPoints, 0);
    const totalCr = breakdown.reduce((s, b) => s + b.credits, 0);
    lines.push(`Weighted GPA = ${totalQp} ÷ ${totalCr} = ${formatGPAResult(weightedGpa)}`);
  } else {
    const sum = breakdown.reduce((s, b) => s + b.gradePoints, 0);
    lines.push(
      `Unweighted GPA = ${sum} ÷ ${breakdown.length} = ${formatGPAResult(unweightedGpa)}`,
    );
  }
  return lines.join('\n');
}

export function buildMsGpaResult(args: {
  scale: GradingScaleId;
  useWeighted: boolean;
  courses: readonly CourseRow[];
  customScale: readonly CustomScaleRow[];
  showCumulative: boolean;
  previousGpa: number | null;
  previousCredits: number;
}): MsGpaResult | null {
  if (args.scale === 'custom' && !parseCustomScaleMap(args.customScale)) {
    return null;
  }

  const breakdown: CourseBreakdown[] = [];
  let index = 0;
  for (const c of args.courses) {
    const gradePoints = getGradePoints(c.grade, args.scale, args.customScale);
    if (gradePoints == null) continue;
    const credits = args.useWeighted
      ? parseCredits(c.credits)
      : 1;
    if (credits == null) continue;
    index += 1;
    breakdown.push({
      id: c.id,
      index,
      gradeLabel: c.grade.trim(),
      gradePoints,
      credits,
      qualityPoints: gradePoints * credits,
    });
  }
  if (breakdown.length === 0) return null;

  const unweightedGpa = calculateUnweightedGPA(
    breakdown.map((b) => b.gradePoints),
  );
  if (unweightedGpa == null) return null;

  const weightedGpa = args.useWeighted
    ? calculateWeightedGPA(
        breakdown.map((b) => ({
          gradePoints: b.gradePoints,
          credits: b.credits,
        })),
      )
    : null;

  const primaryGpa =
    args.useWeighted && weightedGpa != null ? weightedGpa : unweightedGpa;
  const totalGradePoints = breakdown.reduce((s, b) => s + b.gradePoints, 0);
  const totalCredits = calculateTotalCredits(breakdown.map((b) => b.credits));
  const max = scaleMax(args.scale, args.customScale);

  let cumulativeGpa: number | null = null;
  if (
    args.showCumulative &&
    args.previousGpa != null &&
    args.previousCredits >= 0
  ) {
    cumulativeGpa = calculateCumulativeGPA(
      args.previousGpa,
      args.previousCredits,
      primaryGpa,
      args.useWeighted ? totalCredits : breakdown.length,
    );
  }

  const breakdownText = generateGPABreakdown(
    breakdown,
    unweightedGpa,
    weightedGpa,
    args.useWeighted,
  );

  return {
    scale: args.scale,
    scaleMax: max,
    coursesUsed: breakdown.length,
    totalGradePoints,
    totalCredits: args.useWeighted ? totalCredits : breakdown.length,
    unweightedGpa,
    weightedGpa,
    primaryGpa,
    showsWeighted: args.useWeighted,
    cumulativeGpa,
    previousGpa: args.previousGpa,
    previousCredits: args.previousCredits,
    breakdown,
    summaryText: args.useWeighted
      ? `Weighted GPA ${formatGPAResult(primaryGpa)} / ${formatGPAResult(max)}`
      : `Unweighted GPA ${formatGPAResult(primaryGpa)} / ${formatGPAResult(max)}`,
    explanation: args.useWeighted
      ? `Weighted GPA ${formatGPAResult(primaryGpa)} from ${breakdown.length} courses (${totalCredits} credits).`
      : `Unweighted GPA ${formatGPAResult(primaryGpa)} from ${breakdown.length} courses.`,
    breakdownText,
  };
}

export function formatResultSummary(
  result: MsGpaResult,
  pageUrl: string,
): string {
  return [
    result.summaryText,
    `Courses: ${result.coursesUsed}`,
    `Unweighted: ${formatGPAResult(result.unweightedGpa)}`,
    result.weightedGpa != null
      ? `Weighted: ${formatGPAResult(result.weightedGpa)}`
      : null,
    result.cumulativeGpa != null
      ? `Cumulative: ${formatGPAResult(result.cumulativeGpa)}`
      : null,
    ...result.breakdown.map(
      (b) => `${b.gradeLabel} (${b.gradePoints}) cr ${b.credits}`,
    ),
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}

export function generateGPAShareResult(
  result: MsGpaResult,
  pageUrl: string,
): string {
  return formatResultSummary(result, pageUrl);
}

export function validateCustomGradingScale(
  rows: readonly CustomScaleRow[],
): string | null {
  if (!parseCustomScaleMap(rows)) {
    return 'Custom scale needs every letter once with non-negative grade points.';
  }
  return null;
}

export { scaleMax };
