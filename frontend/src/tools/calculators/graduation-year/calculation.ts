/**
 * Graduation Year Calculator — pure US K–12 progression engine.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  STARTING_GRADES,
  type GraduationYearResult,
  type StartingGradeId,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export function getStartingGradeIndex(
  grade: StartingGradeId,
): number | null {
  const row = STARTING_GRADES.find((g) => g.id === grade);
  return row ? row.index : null;
}

export function getStartingGradeLabel(grade: StartingGradeId): string {
  return STARTING_GRADES.find((g) => g.id === grade)?.label ?? grade;
}

export function validateSchoolYear(year: number): boolean {
  return Number.isInteger(year) && year >= 1900 && year <= 2200;
}

/**
 * GraduationYear = StartingYear + (13 − StartingGradeIndex)
 * K=0 … 12th=12.
 */
export function calculateGraduationYear(
  startingYear: number,
  gradeIndex: number,
): number | null {
  if (!validateSchoolYear(startingYear)) return null;
  if (!Number.isInteger(gradeIndex) || gradeIndex < 0 || gradeIndex > 12) {
    return null;
  }
  return startingYear + (13 - gradeIndex);
}

export function getGraduatingClass(graduationYear: number): string {
  return `Class of ${graduationYear}`;
}

export function calculateYearsUntilGraduation(
  graduationYear: number,
  referenceYear = new Date().getFullYear(),
): number | null {
  if (!validateSchoolYear(graduationYear) || !validateSchoolYear(referenceYear)) {
    return null;
  }
  return graduationYear - referenceYear;
}

export function generateGraduationExplanation(args: {
  gradeLabel: string;
  schoolYearBegins: number;
  graduationYear: number;
}): string {
  return `If you start ${args.gradeLabel} in Fall ${args.schoolYearBegins}, your estimated high school graduation year is ${args.graduationYear}.`;
}

export function generateShareableResult(
  result: GraduationYearResult,
  pageUrl: string,
): string {
  return [
    result.summaryText,
    result.explanation,
    `Starting grade: ${result.startingGradeLabel}`,
    `School year begins: ${result.schoolYearBegins}`,
    `Graduating class: ${result.graduatingClass}`,
    pageUrl,
  ].join('\n');
}

export function buildGraduationYearResult(args: {
  startingGrade: StartingGradeId;
  schoolYearBegins: number;
  referenceYear?: number;
}): GraduationYearResult | null {
  const gradeIndex = getStartingGradeIndex(args.startingGrade);
  if (gradeIndex == null) return null;
  if (!validateSchoolYear(args.schoolYearBegins)) return null;

  const graduationYear = calculateGraduationYear(
    args.schoolYearBegins,
    gradeIndex,
  );
  if (graduationYear == null) return null;

  const gradeLabel = getStartingGradeLabel(args.startingGrade);
  const explanation = generateGraduationExplanation({
    gradeLabel,
    schoolYearBegins: args.schoolYearBegins,
    graduationYear,
  });

  return {
    startingGrade: args.startingGrade,
    startingGradeLabel: gradeLabel,
    gradeIndex,
    schoolYearBegins: args.schoolYearBegins,
    graduationYear,
    graduatingClass: getGraduatingClass(graduationYear),
    yearsUntilGraduation: calculateYearsUntilGraduation(
      graduationYear,
      args.referenceYear,
    ),
    explanation,
    summaryText: `${getGraduatingClass(graduationYear)} · estimated graduation ${graduationYear}`,
  };
}

export function formatResultSummary(
  result: GraduationYearResult,
  pageUrl: string,
): string {
  return generateShareableResult(result, pageUrl);
}
