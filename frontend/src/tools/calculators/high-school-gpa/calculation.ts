/**
 * High School GPA Calculator — pure unweighted / weighted engine.
 */

import {
  DISCLAIMER,
  LETTER_GRADES,
  MODEL_NOTE,
  scaleLabel,
  scaleMax,
  usesCourseBonuses,
  type CourseBreakdown,
  type CourseRow,
  type CourseType,
  type CustomScaleRow,
  type GpaMethod,
  type GradingScaleId,
  type HsGpaResult,
  type LetterGrade,
  type WeightBonuses,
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

export function getGPACalculationMethods() {
  return ['unweighted', 'weighted', 'custom'] as const satisfies readonly GpaMethod[];
}

export function getGradingScaleOptions() {
  return ['scale4', 'scale43', 'percent', 'custom'] as const satisfies readonly GradingScaleId[];
}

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
  if (scale === 'scale4' || scale === 'percent') return { ...SCALE_4_MAP };
  if (scale === 'scale43') return { ...SCALE_43_MAP };
  if (scale === 'custom') {
    return customScale ? parseCustomScaleMap(customScale) : null;
  }
  return null;
}

export function convertLetterGradeToPoints(
  letter: string,
  scale: GradingScaleId,
  customScale?: readonly CustomScaleRow[],
): number | null {
  if (!isLetterGrade(letter)) return null;
  const map = getGradePointMap(scale === 'percent' ? 'scale4' : scale, customScale);
  if (!map) return null;
  return map[letter];
}

/** Illustrative percent → letter then 4.0 points (90 A / 80 B / 70 C / 60 D). */
export function convertPercentageToGrade(percent: number): LetterGrade | null {
  if (!Number.isFinite(percent) || percent < 0 || percent > 100) return null;
  if (percent >= 97) return 'A+';
  if (percent >= 93) return 'A';
  if (percent >= 90) return 'A-';
  if (percent >= 87) return 'B+';
  if (percent >= 83) return 'B';
  if (percent >= 80) return 'B-';
  if (percent >= 77) return 'C+';
  if (percent >= 73) return 'C';
  if (percent >= 70) return 'C-';
  if (percent >= 67) return 'D+';
  if (percent >= 63) return 'D';
  if (percent >= 60) return 'D-';
  return 'F';
}

export function convertPercentageToPoints(percent: number): number | null {
  const letter = convertPercentageToGrade(percent);
  if (!letter) return null;
  return SCALE_4_MAP[letter];
}

export function convertGradeToPoints(
  gradeRaw: string,
  scale: GradingScaleId,
  customScale?: readonly CustomScaleRow[],
): number | null {
  const grade = gradeRaw.trim();
  if (!grade) return null;
  if (scale === 'percent') {
    const n = Number(grade);
    if (!Number.isFinite(n)) return null;
    return convertPercentageToPoints(n);
  }
  return convertLetterGradeToPoints(grade, scale, customScale);
}

export function parseBonusMap(
  bonuses: WeightBonuses,
): Record<CourseType, number> | null {
  const keys: CourseType[] = ['regular', 'honors', 'ap', 'ib', 'custom'];
  const out = {} as Record<CourseType, number>;
  for (const key of keys) {
    const n = Number(bonuses[key].trim());
    if (!Number.isFinite(n) || n < 0) return null;
    out[key] = n;
  }
  return out;
}

export function calculateCourseWeighting(
  type: CourseType,
  bonuses: Record<CourseType, number>,
): number {
  return bonuses[type] ?? 0;
}

export function parseCredits(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

export function calculateTotalCredits(credits: readonly number[]): number {
  return credits.reduce((a, b) => a + b, 0);
}

export function calculateUnweightedGPA(
  qualityPoints: number,
  credits: number,
): number | null {
  if (!(credits > 0) || !Number.isFinite(qualityPoints)) return null;
  const gpa = qualityPoints / credits;
  return Number.isFinite(gpa) ? gpa : null;
}

export function calculateWeightedGPA(
  qualityPoints: number,
  credits: number,
): number | null {
  return calculateUnweightedGPA(qualityPoints, credits);
}

export function formatGPAResult(gpa: number): string {
  if (!Number.isFinite(gpa)) return '';
  const rounded = Math.round((gpa + Number.EPSILON) * 100) / 100;
  return rounded.toFixed(2);
}

export function buildCourseBreakdown(
  courses: readonly CourseRow[],
  scale: GradingScaleId,
  applyBonus: boolean,
  bonuses: Record<CourseType, number>,
  customScale?: readonly CustomScaleRow[],
): CourseBreakdown[] {
  const out: CourseBreakdown[] = [];
  for (const c of courses) {
    const credits = parseCredits(c.credits);
    const basePoints = convertGradeToPoints(c.grade, scale, customScale);
    if (credits == null || basePoints == null) continue;
    const bonus = applyBonus ? calculateCourseWeighting(c.type, bonuses) : 0;
    const weightedPoints = basePoints + bonus;
    out.push({
      id: c.id,
      name: c.name.trim() || 'Course',
      gradeLabel: c.grade.trim(),
      type: c.type,
      basePoints,
      bonus,
      weightedPoints,
      credits,
      unweightedQuality: basePoints * credits,
      weightedQuality: weightedPoints * credits,
    });
  }
  return out;
}

export function generateGPABreakdown(
  breakdown: readonly CourseBreakdown[],
  showsWeighted: boolean,
): string {
  const lines = breakdown.map((row, i) => {
    const pts = showsWeighted ? row.weightedPoints : row.basePoints;
    return `Course ${i + 1} (${row.name}): ${pts} × ${row.credits} = ${pts * row.credits}`;
  });
  return lines.join('\n');
}

export function buildHsGpaResult(args: {
  method: GpaMethod;
  scale: GradingScaleId;
  courses: readonly CourseRow[];
  bonuses: WeightBonuses;
  customScale: readonly CustomScaleRow[];
}): HsGpaResult | null {
  const bonusMap = parseBonusMap(args.bonuses);
  if (!bonusMap) return null;
  if (args.scale === 'custom' && !parseCustomScaleMap(args.customScale)) {
    return null;
  }

  const applyBonus = usesCourseBonuses(args.method);
  const breakdown = buildCourseBreakdown(
    args.courses,
    args.scale,
    applyBonus,
    bonusMap,
    args.customScale,
  );
  if (breakdown.length === 0) return null;

  const totalCredits = calculateTotalCredits(breakdown.map((b) => b.credits));
  const totalUnweightedQuality = breakdown.reduce(
    (s, b) => s + b.unweightedQuality,
    0,
  );
  const totalWeightedQuality = breakdown.reduce(
    (s, b) => s + b.weightedQuality,
    0,
  );

  const unweightedGpa = calculateUnweightedGPA(
    totalUnweightedQuality,
    totalCredits,
  );
  const weightedGpa = calculateWeightedGPA(
    totalWeightedQuality,
    totalCredits,
  );
  if (unweightedGpa == null || weightedGpa == null) return null;

  const showsWeighted = applyBonus;
  const primaryGpa = showsWeighted ? weightedGpa : unweightedGpa;
  const formattedPrimary = formatGPAResult(primaryGpa);

  return {
    method: args.method,
    scale: args.scale,
    scaleLabel: scaleLabel(args.scale),
    coursesUsed: breakdown.length,
    totalCredits,
    totalUnweightedQuality,
    totalWeightedQuality,
    unweightedGpa,
    weightedGpa,
    primaryGpa,
    showsWeighted,
    breakdown,
    summaryText: showsWeighted
      ? `Unweighted ${formatGPAResult(unweightedGpa)} · Weighted ${formatGPAResult(weightedGpa)}`
      : `Unweighted GPA ${formattedPrimary}`,
    explanation: showsWeighted
      ? `Unweighted GPA ${formatGPAResult(unweightedGpa)} and weighted GPA ${formatGPAResult(weightedGpa)} from ${breakdown.length} courses (${totalCredits} credits).`
      : `Unweighted GPA ${formattedPrimary} from ${breakdown.length} courses and ${totalCredits} credits (no course-type bonuses).`,
  };
}

export function formatResultSummary(
  result: HsGpaResult,
  pageUrl: string,
): string {
  return [
    result.summaryText,
    `Method: ${result.method}`,
    `Scale: ${result.scaleLabel}`,
    `Courses: ${result.coursesUsed}`,
    `Credits: ${result.totalCredits}`,
    ...result.breakdown.map(
      (b) =>
        `${b.name}: ${b.gradeLabel} (${b.type}) cr ${b.credits} → base ${b.basePoints}` +
        (result.showsWeighted ? ` +${b.bonus}` : ''),
    ),
    pageUrl,
  ].join('\n');
}

export function generateShareableResult(
  result: HsGpaResult,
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
