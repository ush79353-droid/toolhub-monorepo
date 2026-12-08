/**
 * GPA Calculator — pure credit-weighted engine.
 */

import {
  DISCLAIMER,
  LETTER_GRADES,
  MODEL_NOTE,
  scaleMax,
  type CourseBreakdown,
  type CourseRow,
  type CustomScaleRow,
  type GradeDistribution,
  type GpaMode,
  type GpaResult,
  type GradingScaleId,
  type LetterGrade,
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

export const SCALE_43_MAP: Record<LetterGrade, number> = {
  ...SCALE_4_MAP,
  'A+': 4.3,
};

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

export function validateCreditHours(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

export function validateCourseGradePoints(
  points: number,
  max: number,
): boolean {
  return Number.isFinite(points) && points >= 0 && points <= max + 1e-9;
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

export function validateCustomGradingScale(
  rows: readonly CustomScaleRow[],
): string | null {
  const map = parseCustomScaleMap(rows);
  if (!map) {
    return 'Custom scale needs every letter once with non-negative grade points.';
  }
  return null;
}

export function convertLetterGradeToPoints(
  letter: string,
  scale: GradingScaleId,
  customScale?: readonly CustomScaleRow[],
): number | null {
  if (!isLetterGrade(letter)) return null;
  if (scale === 'scale4') return SCALE_4_MAP[letter];
  if (scale === 'scale43') return SCALE_43_MAP[letter];
  if (scale === 'scale5') return SCALE_5_MAP[letter];
  if (scale === 'custom') {
    const map = customScale ? parseCustomScaleMap(customScale) : null;
    return map ? map[letter] : null;
  }
  return null;
}

/** Illustrative percent → 4.0 points (documented bands). */
export function convertPercentageToGradePoints(
  percent: number,
): number | null {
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
  entry: 'letter' | 'percent' | 'points',
  customScale?: readonly CustomScaleRow[],
): number | null {
  const grade = gradeRaw.trim();
  if (!grade) return null;
  const max = scaleMax(scale, customScale);

  if (entry === 'points') {
    const n = Number(grade);
    if (!validateCourseGradePoints(n, max)) return null;
    return n;
  }
  if (entry === 'percent') {
    const n = Number(grade);
    return convertPercentageToGradePoints(n);
  }
  return convertLetterGradeToPoints(grade, scale, customScale);
}

export function calculateCourseGradePoints(
  gradePoints: number,
  credits: number,
): number {
  return gradePoints * credits;
}

export function calculateWeightedGradePoints(
  pairs: readonly { gradePoints: number; credits: number }[],
): number {
  let sum = 0;
  for (const p of pairs) {
    sum += calculateCourseGradePoints(p.gradePoints, p.credits);
  }
  return sum;
}

export function calculateTotalCreditHours(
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
  newGpa: number,
  newCredits: number,
): number | null {
  if (
    !Number.isFinite(previousGpa) ||
    !Number.isFinite(previousCredits) ||
    previousCredits < 0 ||
    !Number.isFinite(newGpa) ||
    !Number.isFinite(newCredits) ||
    newCredits < 0
  ) {
    return null;
  }
  const total = previousCredits + newCredits;
  if (!(total > 0)) return null;
  return (previousGpa * previousCredits + newGpa * newCredits) / total;
}

export function formatGPAResult(gpa: number): string {
  if (!Number.isFinite(gpa)) return '';
  const rounded = Math.round((gpa + Number.EPSILON) * 100) / 100;
  return rounded.toFixed(2);
}

export function parseCredits(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!validateCreditHours(n)) return null;
  return n;
}

export function calculateGradeDistribution(
  breakdown: readonly CourseBreakdown[],
): GradeDistribution[] {
  const counts = new Map<string, number>();
  for (const row of breakdown) {
    const key = row.gradeLabel || '?';
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([letter, count]) => ({ letter, count }))
    .sort((a, b) => a.letter.localeCompare(b.letter));
}

export function buildCourseBreakdown(
  courses: readonly CourseRow[],
  scale: GradingScaleId,
  entry: 'letter' | 'percent' | 'points',
  customScale?: readonly CustomScaleRow[],
): CourseBreakdown[] {
  const out: CourseBreakdown[] = [];
  for (const c of courses) {
    const credits = parseCredits(c.credits);
    const gradePoints = convertGradeToPoints(
      c.grade,
      scale,
      entry,
      customScale,
    );
    if (credits == null || gradePoints == null) continue;
    out.push({
      id: c.id,
      name: c.name.trim() || 'Course',
      gradeLabel: c.grade.trim(),
      gradePoints,
      credits,
      qualityPoints: calculateCourseGradePoints(gradePoints, credits),
    });
  }
  return out;
}

export function buildGpaResult(args: {
  mode: GpaMode;
  scale: GradingScaleId;
  courses: readonly CourseRow[];
  entry: 'letter' | 'percent' | 'points';
  customScale: readonly CustomScaleRow[];
  previousGpa: number | null;
  previousCredits: number;
  semesterGpa: number | null;
  semesterCredits: number;
}): GpaResult | null {
  const max = scaleMax(args.scale, args.customScale);

  if (args.mode === 'cumulative') {
    if (
      args.previousGpa == null ||
      args.semesterGpa == null ||
      !(args.semesterCredits > 0)
    ) {
      return null;
    }
    if (args.previousCredits < 0) return null;
    const gpa = calculateCumulativeGPA(
      args.previousGpa,
      args.previousCredits,
      args.semesterGpa,
      args.semesterCredits,
    );
    if (gpa == null || !Number.isFinite(gpa)) return null;
    return {
      mode: args.mode,
      scale: args.scale,
      scaleMax: max,
      coursesUsed: 0,
      totalCredits: args.previousCredits + args.semesterCredits,
      totalQualityPoints:
        args.previousGpa * args.previousCredits +
        args.semesterGpa * args.semesterCredits,
      semesterGpa: args.semesterGpa,
      previousGpa: args.previousGpa,
      previousCredits: args.previousCredits,
      gpa,
      breakdown: [],
      distribution: [],
      summaryText: `Cumulative GPA ${formatGPAResult(gpa)} / ${formatGPAResult(max)}`,
      explanation: `CGPA = (${args.previousGpa}×${args.previousCredits} + ${args.semesterGpa}×${args.semesterCredits}) / ${args.previousCredits + args.semesterCredits}.`,
    };
  }

  const breakdown = buildCourseBreakdown(
    args.courses,
    args.scale,
    args.entry,
    args.customScale,
  );
  if (breakdown.length === 0) return null;

  const totalCredits = calculateTotalCreditHours(
    breakdown.map((b) => b.credits),
  );
  const totalQualityPoints = calculateWeightedGradePoints(
    breakdown.map((b) => ({
      gradePoints: b.gradePoints,
      credits: b.credits,
    })),
  );
  const semesterGpa = calculateSemesterGPA(totalQualityPoints, totalCredits);
  if (semesterGpa == null || !Number.isFinite(semesterGpa)) return null;

  return {
    mode: args.mode,
    scale: args.scale,
    scaleMax: max,
    coursesUsed: breakdown.length,
    totalCredits,
    totalQualityPoints,
    semesterGpa,
    previousGpa: null,
    previousCredits: 0,
    gpa: semesterGpa,
    breakdown,
    distribution: calculateGradeDistribution(breakdown),
    summaryText: `GPA ${formatGPAResult(semesterGpa)} / ${formatGPAResult(max)}`,
    explanation: `${MODEL_NOTE} Quality points ${totalQualityPoints} over ${totalCredits} credits.`,
  };
}

export function formatResultSummary(
  result: GpaResult,
  pageUrl: string,
): string {
  return [
    result.summaryText,
    `Mode ${result.mode}`,
    `Scale max ${formatGPAResult(result.scaleMax)}`,
    pageUrl,
  ].join('\n');
}
