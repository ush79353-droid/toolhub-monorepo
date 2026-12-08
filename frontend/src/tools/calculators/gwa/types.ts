/**
 * GWA Calculator — General Weighted Average (Philippine-style systems).
 */

export type GradingSystemId =
  | 'gradePoint5'
  | 'percentage'
  | 'letterSimple'
  | 'letterPlusMinus';

export type SimpleLetter = 'A' | 'B' | 'C' | 'D' | 'F';

export type PlusMinusLetter =
  | 'A+'
  | 'A'
  | 'A-'
  | 'B+'
  | 'B'
  | 'B-'
  | 'C+'
  | 'C'
  | 'C-'
  | 'D+'
  | 'D'
  | 'D-'
  | 'F';

export const SIMPLE_LETTERS: readonly SimpleLetter[] = [
  'A',
  'B',
  'C',
  'D',
  'F',
] as const;

export const PLUS_MINUS_LETTERS: readonly PlusMinusLetter[] = [
  'A+',
  'A',
  'A-',
  'B+',
  'B',
  'B-',
  'C+',
  'C',
  'C-',
  'D+',
  'D',
  'D-',
  'F',
] as const;

/** Common Philippine 1.00–5.00 increments (plus Conditional 4.00 / Fail 5.00). */
export const GRADE_POINT_5_OPTIONS: readonly string[] = [
  '1.00',
  '1.25',
  '1.50',
  '1.75',
  '2.00',
  '2.25',
  '2.50',
  '2.75',
  '3.00',
  '4.00',
  '5.00',
] as const;

export const GRADING_SYSTEM_OPTIONS: readonly {
  id: GradingSystemId;
  label: string;
  description: string;
}[] = [
  {
    id: 'gradePoint5',
    label: 'Grade Point Scale (0.00–5.00)',
    description:
      'Numerical grade-point system used by many Philippine colleges (1.00 best).',
  },
  {
    id: 'percentage',
    label: 'Grade Point Scale (0.00–100.00)',
    description: 'Percentage-based numerical grading (0–100).',
  },
  {
    id: 'letterSimple',
    label: 'Letter Grade (A, B, C, D, F)',
    description: 'Traditional letter grades with an illustrative conversion map.',
  },
  {
    id: 'letterPlusMinus',
    label: 'Letter Grade (A+, A, A-, …)',
    description:
      'Plus/minus letters with an illustrative conversion map — confirm your school.',
  },
] as const;

export const MIN_COURSES = 2;
export const MAX_COURSES = 30;
export const MAX_NAME_LEN = 80;

export const MODEL_NOTE =
  'GWA = Σ(grade × units) / Σ(units). Letter maps are illustrative only — Philippine universities set their own conversion tables.';

export const DISCLAIMER =
  'Educational estimate only. Confirm grading policies, passing marks, and honors cutoffs with your institution.';

export const GUIDANCE_NOTE =
  'Select a grading system, then enter each course grade and academic units. GWA updates as you edit.';

export const EMPTY_RESULT_MESSAGE =
  'Please enter your course grades and academic units to see your corresponding GWA here.';

export interface CourseRow {
  id: string;
  name: string;
  grade: string;
  units: string;
}

export interface GwaInput {
  system: GradingSystemId;
  courses: CourseRow[];
}

export interface CourseBreakdown {
  id: string;
  name: string;
  gradeLabel: string;
  numericGrade: number;
  units: number;
  weightedGrade: number;
}

export interface GwaResult {
  system: GradingSystemId;
  systemLabel: string;
  coursesUsed: number;
  totalUnits: number;
  totalWeighted: number;
  gwa: number;
  breakdown: CourseBreakdown[];
  summaryText: string;
  explanation: string;
}

export interface GwaFieldErrors {
  form?: string;
  courses?: Record<string, { grade?: string; units?: string; name?: string }>;
}

let courseSeq = 0;

export function createCourseRow(
  name = '',
  grade = '',
  units = '',
): CourseRow {
  courseSeq += 1;
  return {
    id: `course-${Date.now()}-${courseSeq}`,
    name,
    grade,
    units,
  };
}

export function createDefaultInput(): GwaInput {
  return {
    system: 'gradePoint5',
    courses: [
      createCourseRow('Mathematics', '1.50', '3'),
      createCourseRow('Physics', '2.00', '3'),
      createCourseRow('Biology', '1.75', '2'),
      createCourseRow('Chemistry', '2.25', '3'),
    ],
  };
}

export function createEmptyInput(): GwaInput {
  return createDefaultInput();
}

export function createBlankInput(system: GradingSystemId = 'gradePoint5'): GwaInput {
  return {
    system,
    courses: [createCourseRow('', '', ''), createCourseRow('', '', '')],
  };
}

export function systemLabel(id: GradingSystemId): string {
  return (
    GRADING_SYSTEM_OPTIONS.find((s) => s.id === id)?.label ?? id
  );
}
