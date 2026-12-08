/**
 * GPA Calculator Pakistan — pure credit-weighted engine.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  PK_LETTER_GRADES,
  scaleMax,
  type CourseBreakdown,
  type CourseRow,
  type PkGpaMode,
  type PkGpaResult,
  type PkLetterGrade,
  type PkScaleId,
  type UniversityScaleRow,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

/** Illustrative 4.0 map (not a universal HEC / university standard). */
export const SCALE_4_MAP: Record<PkLetterGrade, number> = {
  'A+': 4.0,
  A: 4.0,
  'A-': 3.7,
  'B+': 3.3,
  B: 3.0,
  'B-': 2.7,
  'C+': 2.3,
  C: 2.0,
  'C-': 1.7,
  D: 1.0,
  F: 0.0,
};

/** Illustrative 5.0 map from product brief — configurable, not official. */
export const SCALE_5_MAP: Record<PkLetterGrade, number> = {
  'A+': 5.0,
  A: 4.7,
  'A-': 4.3,
  'B+': 4.0,
  B: 3.7,
  'B-': 3.3,
  'C+': 3.0,
  C: 2.7,
  'C-': 2.3,
  D: 1.0,
  F: 0.0,
};

export function isPkLetterGrade(value: string): value is PkLetterGrade {
  return (PK_LETTER_GRADES as readonly string[]).includes(value);
}

export function validateCreditHours(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

export function parseUniversityScaleMap(
  rows: readonly UniversityScaleRow[],
): Record<PkLetterGrade, number> | null {
  const map = {} as Record<PkLetterGrade, number>;
  const seen = new Set<string>();
  for (const row of rows) {
    if (!isPkLetterGrade(row.letter)) return null;
    if (seen.has(row.letter)) return null;
    seen.add(row.letter);
    const n = Number(row.points.trim());
    if (!Number.isFinite(n) || n < 0) return null;
    map[row.letter] = n;
  }
  for (const letter of PK_LETTER_GRADES) {
    if (!(letter in map)) return null;
  }
  return map;
}

export function validateCustomGradingScale(
  rows: readonly UniversityScaleRow[],
): string | null {
  if (!parseUniversityScaleMap(rows)) {
    return 'University scale needs every letter once with non-negative grade points.';
  }
  return null;
}

export function getSelectedGradingScale(
  scale: PkScaleId,
  universityScale?: readonly UniversityScaleRow[],
): Record<PkLetterGrade, number> | null {
  if (scale === 'scale4') return SCALE_4_MAP;
  if (scale === 'scale5') return SCALE_5_MAP;
  if (scale === 'university') {
    return universityScale ? parseUniversityScaleMap(universityScale) : null;
  }
  return null;
}

export function convertLetterGradeToPoints(
  letter: string,
  scale: PkScaleId,
  universityScale?: readonly UniversityScaleRow[],
): number | null {
  if (!isPkLetterGrade(letter)) return null;
  const map = getSelectedGradingScale(scale, universityScale);
  return map ? map[letter] : null;
}

export function calculateWeightedGradePoints(
  pairs: readonly { gradePoints: number; credits: number }[],
): number {
  let sum = 0;
  for (const p of pairs) sum += p.gradePoints * p.credits;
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
  previousCgpa: number,
  previousCredits: number,
  newGpa: number,
  newCredits: number,
): number | null {
  if (
    !Number.isFinite(previousCgpa) ||
    !Number.isFinite(previousCredits) ||
    previousCredits < 0 ||
    !Number.isFinite(newGpa) ||
    !Number.isFinite(newCredits) ||
    !(newCredits > 0)
  ) {
    return null;
  }
  const total = previousCredits + newCredits;
  if (!(total > 0)) return null;
  return (previousCgpa * previousCredits + newGpa * newCredits) / total;
}

/** Proportional estimate only — not an official HEC/university formula. */
export function calculatePercentageFromGPA(
  gpa: number,
  maximumGpa: number,
): number | null {
  if (
    !Number.isFinite(gpa) ||
    !Number.isFinite(maximumGpa) ||
    !(maximumGpa > 0) ||
    gpa < 0
  ) {
    return null;
  }
  return (gpa / maximumGpa) * 100;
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

export function buildCourseBreakdown(
  courses: readonly CourseRow[],
  scale: PkScaleId,
  universityScale?: readonly UniversityScaleRow[],
): CourseBreakdown[] {
  const out: CourseBreakdown[] = [];
  for (const c of courses) {
    if (!c.grade.trim() && !c.credits.trim()) continue;
    const credits = parseCredits(c.credits);
    const gradePoints = convertLetterGradeToPoints(
      c.grade,
      scale,
      universityScale,
    );
    if (credits == null || gradePoints == null) continue;
    out.push({
      id: c.id,
      gradeLabel: c.grade.trim(),
      gradePoints,
      credits,
      qualityPoints: gradePoints * credits,
    });
  }
  return out;
}

export function buildPkGpaResult(args: {
  mode: PkGpaMode;
  scale: PkScaleId;
  courses: readonly CourseRow[];
  universityScale: readonly UniversityScaleRow[];
  previousCgpa: number | null;
  previousCredits: number;
  semesterGpa: number | null;
  semesterCredits: number;
}): PkGpaResult | null {
  const max = scaleMax(args.scale, args.universityScale);

  if (args.mode === 'cumulative') {
    if (
      args.previousCgpa == null ||
      args.semesterGpa == null ||
      !(args.semesterCredits > 0)
    ) {
      return null;
    }
    const gpa = calculateCumulativeGPA(
      args.previousCgpa,
      args.previousCredits,
      args.semesterGpa,
      args.semesterCredits,
    );
    if (gpa == null || !Number.isFinite(gpa)) return null;
    const pct = calculatePercentageFromGPA(gpa, max);
    return {
      mode: args.mode,
      scale: args.scale,
      scaleMax: max,
      coursesUsed: 0,
      totalCredits: args.previousCredits + args.semesterCredits,
      totalQualityPoints:
        args.previousCgpa * args.previousCredits +
        args.semesterGpa * args.semesterCredits,
      gpa,
      percentageEstimate: pct ?? 0,
      previousCgpa: args.previousCgpa,
      previousCredits: args.previousCredits,
      semesterGpa: args.semesterGpa,
      breakdown: [],
      summaryText: `CGPA ${formatGPAResult(gpa)} / ${formatGPAResult(max)}`,
      explanation: `CGPA = (${args.previousCgpa}×${args.previousCredits} + ${args.semesterGpa}×${args.semesterCredits}) / ${args.previousCredits + args.semesterCredits}. Percentage estimate ${formatGPAResult(pct ?? 0)}% is proportional only.`,
    };
  }

  const breakdown = buildCourseBreakdown(
    args.courses,
    args.scale,
    args.universityScale,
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
  const gpa = calculateSemesterGPA(totalQualityPoints, totalCredits);
  if (gpa == null || !Number.isFinite(gpa)) return null;
  const pct = calculatePercentageFromGPA(gpa, max);

  return {
    mode: args.mode,
    scale: args.scale,
    scaleMax: max,
    coursesUsed: breakdown.length,
    totalCredits,
    totalQualityPoints,
    gpa,
    percentageEstimate: pct ?? 0,
    previousCgpa: null,
    previousCredits: 0,
    semesterGpa: gpa,
    breakdown,
    summaryText: `Semester GPA ${formatGPAResult(gpa)} / ${formatGPAResult(max)}`,
    explanation: `${MODEL_NOTE} Quality points ${totalQualityPoints} over ${totalCredits} credits.`,
  };
}

export function formatResultSummary(
  result: PkGpaResult,
  pageUrl: string,
): string {
  return [
    result.summaryText,
    `Mode ${result.mode}`,
    `Proportional % ≈ ${formatGPAResult(result.percentageEstimate)}`,
    pageUrl,
  ].join('\n');
}
