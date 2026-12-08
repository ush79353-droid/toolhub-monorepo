/**
 * GWA Calculator — pure weighted-average engine.
 */

import {
  DISCLAIMER,
  GRADE_POINT_5_OPTIONS,
  MODEL_NOTE,
  PLUS_MINUS_LETTERS,
  SIMPLE_LETTERS,
  systemLabel,
  type CourseBreakdown,
  type CourseRow,
  type GradingSystemId,
  type GwaResult,
  type PlusMinusLetter,
  type SimpleLetter,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

/** Illustrative simple letter → Philippine-style 1.00–5.00 points. */
export const SIMPLE_LETTER_MAP: Record<SimpleLetter, number> = {
  A: 1.0,
  B: 2.0,
  C: 3.0,
  D: 4.0,
  F: 5.0,
};

/** Illustrative plus/minus letter → Philippine-style points. */
export const PLUS_MINUS_LETTER_MAP: Record<PlusMinusLetter, number> = {
  'A+': 1.0,
  A: 1.25,
  'A-': 1.5,
  'B+': 1.75,
  B: 2.0,
  'B-': 2.25,
  'C+': 2.5,
  C: 2.75,
  'C-': 3.0,
  'D+': 3.5,
  D: 4.0,
  'D-': 4.5,
  F: 5.0,
};

export function getGradingSystemOptions() {
  return [
    'gradePoint5',
    'percentage',
    'letterSimple',
    'letterPlusMinus',
  ] as const satisfies readonly GradingSystemId[];
}

export function getGradeConversionMap(
  system: GradingSystemId,
): Record<string, number> | null {
  if (system === 'letterSimple') return { ...SIMPLE_LETTER_MAP };
  if (system === 'letterPlusMinus') return { ...PLUS_MINUS_LETTER_MAP };
  return null;
}

export function isSimpleLetter(value: string): value is SimpleLetter {
  return (SIMPLE_LETTERS as readonly string[]).includes(value);
}

export function isPlusMinusLetter(value: string): value is PlusMinusLetter {
  return (PLUS_MINUS_LETTERS as readonly string[]).includes(value);
}

export function validateCourseUnits(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

export function validateGradePoint5(raw: string): boolean {
  const t = raw.trim();
  if (!t) return false;
  if ((GRADE_POINT_5_OPTIONS as readonly string[]).includes(t)) return true;
  const n = Number(t);
  return Number.isFinite(n) && n >= 0 && n <= 5;
}

export function validateCourseGrade(
  gradeRaw: string,
  system: GradingSystemId,
): boolean {
  return convertGradeToNumeric(gradeRaw, system) != null;
}

export function convertGradeToNumeric(
  gradeRaw: string,
  system: GradingSystemId,
): number | null {
  const grade = gradeRaw.trim();
  if (!grade) return null;

  if (system === 'gradePoint5') {
    const n = Number(grade);
    if (!Number.isFinite(n) || n < 0 || n > 5) return null;
    return n;
  }

  if (system === 'percentage') {
    const n = Number(grade);
    if (!Number.isFinite(n) || n < 0 || n > 100) return null;
    return n;
  }

  if (system === 'letterSimple') {
    if (!isSimpleLetter(grade)) return null;
    return SIMPLE_LETTER_MAP[grade];
  }

  if (system === 'letterPlusMinus') {
    if (!isPlusMinusLetter(grade)) return null;
    return PLUS_MINUS_LETTER_MAP[grade];
  }

  return null;
}

export function calculateWeightedGrade(
  grade: number,
  units: number,
): number {
  return grade * units;
}

export function calculateTotalUnits(units: readonly number[]): number {
  return units.reduce((a, b) => a + b, 0);
}

export function calculateTotalWeighted(
  pairs: readonly { grade: number; units: number }[],
): number {
  let sum = 0;
  for (const p of pairs) {
    sum += calculateWeightedGrade(p.grade, p.units);
  }
  return sum;
}

export function calculateGWA(
  totalWeighted: number,
  totalUnits: number,
): number | null {
  if (!(totalUnits > 0) || !Number.isFinite(totalWeighted)) return null;
  const gwa = totalWeighted / totalUnits;
  if (!Number.isFinite(gwa)) return null;
  return gwa;
}

export function formatGWAResult(gwa: number, _system?: GradingSystemId): string {
  if (!Number.isFinite(gwa)) return '';
  const rounded = Math.round((gwa + Number.EPSILON) * 100) / 100;
  return rounded.toFixed(2);
}

export function parseUnits(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!validateCourseUnits(n)) return null;
  return n;
}

export function buildCourseBreakdown(
  courses: readonly CourseRow[],
  system: GradingSystemId,
): CourseBreakdown[] {
  const out: CourseBreakdown[] = [];
  for (const c of courses) {
    const units = parseUnits(c.units);
    const numericGrade = convertGradeToNumeric(c.grade, system);
    if (units == null || numericGrade == null) continue;
    out.push({
      id: c.id,
      name: c.name.trim() || 'Course',
      gradeLabel: c.grade.trim(),
      numericGrade,
      units,
      weightedGrade: calculateWeightedGrade(numericGrade, units),
    });
  }
  return out;
}

export function generateCalculationBreakdown(
  breakdown: readonly CourseBreakdown[],
  totalWeighted: number,
  totalUnits: number,
  gwa: number,
  system: GradingSystemId,
): string {
  const lines = breakdown.map(
    (row, i) =>
      `Course ${i + 1}: ${row.numericGrade} × ${row.units} = ${row.weightedGrade}`,
  );
  lines.push(`Total weighted grades: ${totalWeighted}`);
  lines.push(`Total academic units: ${totalUnits}`);
  lines.push(
    `Final GWA: ${totalWeighted} ÷ ${totalUnits} = ${formatGWAResult(gwa, system)}`,
  );
  return lines.join('\n');
}

export function buildGwaResult(args: {
  system: GradingSystemId;
  courses: readonly CourseRow[];
}): GwaResult | null {
  const breakdown = buildCourseBreakdown(args.courses, args.system);
  if (breakdown.length === 0) return null;

  const totalUnits = calculateTotalUnits(breakdown.map((b) => b.units));
  const totalWeighted = calculateTotalWeighted(
    breakdown.map((b) => ({ grade: b.numericGrade, units: b.units })),
  );
  const gwa = calculateGWA(totalWeighted, totalUnits);
  if (gwa == null) return null;

  const label = systemLabel(args.system);
  const formatted = formatGWAResult(gwa, args.system);

  return {
    system: args.system,
    systemLabel: label,
    coursesUsed: breakdown.length,
    totalUnits,
    totalWeighted,
    gwa,
    breakdown,
    summaryText: `GWA ${formatted}`,
    explanation: `Your General Weighted Average is ${formatted} based on ${breakdown.length} courses and ${totalUnits} academic units.`,
  };
}

export function formatResultSummary(
  result: GwaResult,
  pageUrl: string,
): string {
  const lines = [
    result.summaryText,
    `System: ${result.systemLabel}`,
    `Courses: ${result.coursesUsed}`,
    `Units: ${result.totalUnits}`,
    `Weighted total: ${result.totalWeighted}`,
    ...result.breakdown.map(
      (b) =>
        `${b.name}: ${b.gradeLabel} × ${b.units} = ${b.weightedGrade}`,
    ),
    pageUrl,
  ];
  return lines.join('\n');
}

export function generateShareableResult(
  result: GwaResult,
  pageUrl: string,
): string {
  return formatResultSummary(result, pageUrl);
}
