/**
 * College GPA Calculator — pure credit-weighted engine.
 */

import {
  DISCLAIMER,
  LETTER_GRADES,
  MODEL_NOTE,
  scaleMax,
  type CollegeGpaResult,
  type CourseBreakdown,
  type CourseRow,
  type GradingScaleId,
  type LetterGrade,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

/** Illustrative 4.0 letter map (configurable table). */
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

/** Illustrative 4.3 map — A+ = 4.3. */
export const SCALE_43_MAP: Record<LetterGrade, number> = {
  ...SCALE_4_MAP,
  'A+': 4.3,
};

/** Illustrative 5.0 map — non-F letter points +1 from 4.0 map; A+/A = 5.0. */
export const SCALE_5_MAP: Record<LetterGrade, number> = {
  'A+': 5.0,
  A: 5.0,
  'A-': 4.7,
  'B+': 4.3,
  B: 4.0,
  'B-': 3.7,
  'C+': 3.3,
  C: 3.0,
  'C-': 2.7,
  'D+': 2.3,
  D: 2.0,
  'D-': 1.7,
  F: 0.0,
};

export function isLetterGrade(value: string): value is LetterGrade {
  return (LETTER_GRADES as readonly string[]).includes(value);
}

export function convertLetterGradeToPoints(
  letter: string,
  scale: GradingScaleId,
): number | null {
  if (!isLetterGrade(letter)) return null;
  if (scale === 'scale4') return SCALE_4_MAP[letter];
  if (scale === 'scale43') return SCALE_43_MAP[letter];
  if (scale === 'scale5') return SCALE_5_MAP[letter];
  return null;
}

/** Percentage → illustrative 4.0 points using article band midpoints. */
export function convertPercentToPoints(percent: number): number | null {
  if (!Number.isFinite(percent) || percent < 0 || percent > 100) return null;
  if (percent >= 97) return 4.0;
  if (percent >= 93) return 4.0;
  if (percent >= 90) return 3.7;
  if (percent >= 87) return 3.3;
  if (percent >= 83) return 3.0;
  if (percent >= 80) return 2.7;
  if (percent >= 77) return 2.3;
  if (percent >= 73) return 2.0;
  if (percent >= 70) return 1.7;
  if (percent >= 60) return 1.0;
  return 0.0;
}

export function convertGradeToPoints(
  gradeRaw: string,
  scale: GradingScaleId,
): number | null {
  const grade = gradeRaw.trim();
  if (!grade) return null;
  if (scale === 'percent') {
    const n = Number(grade);
    if (!Number.isFinite(n)) return null;
    return convertPercentToPoints(n);
  }
  return convertLetterGradeToPoints(grade, scale);
}

export function calculateCourseQualityPoints(
  gradePoints: number,
  credits: number,
): number {
  return gradePoints * credits;
}

export function calculateTotalQualityPoints(
  pairs: readonly { gradePoints: number; credits: number }[],
): number {
  let sum = 0;
  for (const p of pairs) {
    sum += calculateCourseQualityPoints(p.gradePoints, p.credits);
  }
  return sum;
}

export function calculateTotalCredits(
  credits: readonly number[],
): number {
  return credits.reduce((a, b) => a + b, 0);
}

export function calculateSemesterGPA(
  qualityPoints: number,
  credits: number,
): number | null {
  if (!(credits > 0) || !Number.isFinite(qualityPoints)) return null;
  return qualityPoints / credits;
}

export function calculateCumulativeGPA(
  previousGpa: number,
  previousCredits: number,
  semesterQualityPoints: number,
  semesterCredits: number,
): number | null {
  if (
    !Number.isFinite(previousGpa) ||
    !Number.isFinite(previousCredits) ||
    previousCredits < 0 ||
    !Number.isFinite(semesterQualityPoints) ||
    !Number.isFinite(semesterCredits) ||
    semesterCredits < 0
  ) {
    return null;
  }
  const totalCredits = previousCredits + semesterCredits;
  if (!(totalCredits > 0)) return null;
  const previousQ = previousGpa * previousCredits;
  return (previousQ + semesterQualityPoints) / totalCredits;
}

export function formatGPAResult(gpa: number): string {
  if (!Number.isFinite(gpa)) return '';
  // Half-up to 2 decimals (avoid binary toFixed banker's quirks on .xx5).
  const rounded = Math.round((gpa + Number.EPSILON) * 100) / 100;
  return rounded.toFixed(2);
}

export function parseCredits(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

export function buildCourseBreakdown(
  courses: readonly CourseRow[],
  scale: GradingScaleId,
): CourseBreakdown[] {
  const out: CourseBreakdown[] = [];
  for (const c of courses) {
    const credits = parseCredits(c.credits);
    const gradePoints = convertGradeToPoints(c.grade, scale);
    if (credits == null || gradePoints == null) continue;
    out.push({
      id: c.id,
      name: c.name.trim() || 'Course',
      gradeLabel: c.grade.trim(),
      gradePoints,
      credits,
      qualityPoints: calculateCourseQualityPoints(gradePoints, credits),
    });
  }
  return out;
}

export function buildCollegeGpaResult(args: {
  mode: 'semester' | 'cumulative';
  scale: GradingScaleId;
  courses: readonly CourseRow[];
  previousGpa: number | null;
  previousCredits: number;
}): CollegeGpaResult | null {
  const breakdown = buildCourseBreakdown(args.courses, args.scale);
  const semesterCredits = calculateTotalCredits(
    breakdown.map((b) => b.credits),
  );
  const semesterQualityPoints = calculateTotalQualityPoints(
    breakdown.map((b) => ({
      gradePoints: b.gradePoints,
      credits: b.credits,
    })),
  );
  const semesterGpa = calculateSemesterGPA(
    semesterQualityPoints,
    semesterCredits,
  );

  const previousCredits = Math.max(0, args.previousCredits);
  const previousGpa = args.previousGpa;
  const previousQualityPoints =
    previousGpa != null && previousCredits > 0
      ? previousGpa * previousCredits
      : 0;

  let gpa: number | null = null;

  if (args.mode === 'semester') {
    if (semesterGpa == null) return null;
    gpa = semesterGpa;
  } else {
    if (previousGpa == null && semesterGpa == null) return null;
    if (previousGpa != null && previousCredits >= 0) {
      gpa = calculateCumulativeGPA(
        previousGpa,
        previousCredits,
        semesterQualityPoints,
        semesterCredits,
      );
    } else if (semesterGpa != null) {
      gpa = semesterGpa;
    }
  }

  if (gpa == null || !Number.isFinite(gpa)) return null;

  const cumulativeCredits = previousCredits + semesterCredits;
  const cumulativeQualityPoints =
    previousQualityPoints + semesterQualityPoints;
  const max = scaleMax(args.scale);

  return {
    mode: args.mode,
    scale: args.scale,
    scaleMax: max,
    coursesUsed: breakdown.length,
    semesterCredits,
    semesterQualityPoints,
    semesterGpa,
    previousGpa,
    previousCredits,
    previousQualityPoints,
    cumulativeCredits,
    cumulativeQualityPoints,
    gpa,
    breakdown,
    summaryText: `GPA ${formatGPAResult(gpa)} / ${formatGPAResult(max)}`,
    explanation: `${MODEL_NOTE} Quality points ${semesterQualityPoints} over ${semesterCredits} credits.`,
  };
}

export function formatResultSummary(
  result: CollegeGpaResult,
  pageUrl: string,
): string {
  return [
    result.summaryText,
    `Mode ${result.mode}`,
    `Courses ${result.coursesUsed}`,
    `Credits ${result.semesterCredits}`,
    pageUrl,
  ].join('\n');
}
