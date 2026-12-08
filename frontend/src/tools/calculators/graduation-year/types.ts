/**
 * Graduation Year Calculator — US K–12 expected high school graduation year.
 */

export type StartingGradeId =
  | 'K'
  | '1'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | '10'
  | '11'
  | '12';

export const STARTING_GRADES: readonly {
  id: StartingGradeId;
  label: string;
  index: number;
}[] = [
  { id: 'K', label: 'Kindergarten', index: 0 },
  { id: '1', label: '1st Grade', index: 1 },
  { id: '2', label: '2nd Grade', index: 2 },
  { id: '3', label: '3rd Grade', index: 3 },
  { id: '4', label: '4th Grade', index: 4 },
  { id: '5', label: '5th Grade', index: 5 },
  { id: '6', label: '6th Grade', index: 6 },
  { id: '7', label: '7th Grade', index: 7 },
  { id: '8', label: '8th Grade', index: 8 },
  { id: '9', label: '9th Grade', index: 9 },
  { id: '10', label: '10th Grade', index: 10 },
  { id: '11', label: '11th Grade', index: 11 },
  { id: '12', label: '12th Grade', index: 12 },
] as const;

export const MODEL_NOTE =
  'Standard US K–12 pathway: GraduationYear = StartingYear + (13 − gradeIndex), with Kindergarten = 0 … 12th Grade = 12. Early entry, retention, acceleration, and local requirements can change the actual year.';

export const DISCLAIMER =
  'Educational estimate only for a standard US K–12 progression. Confirm graduation requirements with your school district.';

export const GUIDANCE_NOTE =
  'Select the grade the student is starting and the calendar year that school year begins (e.g. Fall 2026). The estimated high school graduation year updates automatically.';

export interface GraduationYearInput {
  startingGrade: StartingGradeId;
  schoolYearBegins: string;
}

export interface GraduationYearResult {
  startingGrade: StartingGradeId;
  startingGradeLabel: string;
  gradeIndex: number;
  schoolYearBegins: number;
  graduationYear: number;
  graduatingClass: string;
  yearsUntilGraduation: number | null;
  explanation: string;
  summaryText: string;
}

export interface GraduationYearFieldErrors {
  form?: string;
  startingGrade?: string;
  schoolYearBegins?: string;
}

export function createDefaultInput(): GraduationYearInput {
  return {
    startingGrade: 'K',
    schoolYearBegins: '2026',
  };
}

export function createEmptyInput(): GraduationYearInput {
  return createDefaultInput();
}

export function createBlankInput(): GraduationYearInput {
  return {
    startingGrade: 'K',
    schoolYearBegins: '',
  };
}

/** Inclusive school-year options around a reference calendar year. */
export function generateSchoolYearOptions(
  referenceYear = new Date().getFullYear(),
  past = 30,
  future = 40,
): number[] {
  const start = referenceYear - past;
  const end = referenceYear + future;
  const years: number[] = [];
  for (let y = start; y <= end; y++) years.push(y);
  return years;
}
