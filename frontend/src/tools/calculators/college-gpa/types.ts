/**
 * College GPA Calculator — credit-weighted semester / cumulative GPA.
 */

export type GpaMode = 'semester' | 'cumulative';
export type GradingScaleId = 'scale4' | 'scale43' | 'scale5' | 'percent';

export type LetterGrade =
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

export const LETTER_GRADES: readonly LetterGrade[] = [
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

export const MIN_COURSES = 1;
export const MAX_COURSES = 20;
export const DEFAULT_COURSES = 4;
export const MAX_NAME_LEN = 80;

export const SCALE_OPTIONS: readonly {
  id: GradingScaleId;
  label: string;
  maxGpa: number;
}[] = [
  { id: 'scale4', label: '4.0 GPA scale', maxGpa: 4 },
  { id: 'scale43', label: '4.3 GPA scale', maxGpa: 4.3 },
  { id: 'scale5', label: '5.0 GPA scale', maxGpa: 5 },
  { id: 'percent', label: 'Percentage → 4.0 points', maxGpa: 4 },
];

export const MODEL_NOTE =
  'Credit-weighted GPA = Σ(grade points × credits) / Σ(credits). Letter→point maps are illustrative institutional defaults — colleges may differ. Intermediate quality points are not rounded; the displayed GPA uses two decimals.';

export const DISCLAIMER =
  'Educational estimate only. Confirm grade-point policies with your college or university.';

export const GUIDANCE_NOTE =
  'Add courses with grades and credit hours. Choose semester or cumulative mode. Scale changes update grade-point conversions.';

export interface CourseRow {
  id: string;
  name: string;
  /** Letter grade, or percentage string when scale is percent. */
  grade: string;
  credits: string;
}

export interface CollegeGpaInput {
  mode: GpaMode;
  scale: GradingScaleId;
  courses: CourseRow[];
  previousGpa: string;
  previousCredits: string;
}

export interface CourseBreakdown {
  id: string;
  name: string;
  gradeLabel: string;
  gradePoints: number;
  credits: number;
  qualityPoints: number;
}

export interface CollegeGpaResult {
  mode: GpaMode;
  scale: GradingScaleId;
  scaleMax: number;
  coursesUsed: number;
  semesterCredits: number;
  semesterQualityPoints: number;
  semesterGpa: number | null;
  previousGpa: number | null;
  previousCredits: number;
  previousQualityPoints: number;
  cumulativeCredits: number;
  cumulativeQualityPoints: number;
  gpa: number;
  breakdown: CourseBreakdown[];
  summaryText: string;
  explanation: string;
}

export interface CollegeGpaFieldErrors {
  form?: string;
  previousGpa?: string;
  previousCredits?: string;
  courses?: Record<string, { grade?: string; credits?: string; name?: string }>;
}

let courseSeq = 0;

export function createCourseRow(
  name = '',
  grade = '',
  credits = '',
): CourseRow {
  courseSeq += 1;
  return {
    id: `course-${Date.now()}-${courseSeq}`,
    name,
    grade,
    credits,
  };
}

export function createDefaultInput(): CollegeGpaInput {
  return {
    mode: 'semester',
    scale: 'scale4',
    courses: [
      createCourseRow('Mathematics', '', '3'),
      createCourseRow('Physics', '', '4'),
      createCourseRow('Biology', '', '3'),
      createCourseRow('Chemistry', '', '2'),
    ],
    previousGpa: '',
    previousCredits: '',
  };
}

export function createEmptyInput(): CollegeGpaInput {
  return createDefaultInput();
}

export function createBlankInput(): CollegeGpaInput {
  return {
    mode: 'semester',
    scale: 'scale4',
    courses: [createCourseRow('', '', '')],
    previousGpa: '',
    previousCredits: '',
  };
}

export function scaleMax(scale: GradingScaleId): number {
  return SCALE_OPTIONS.find((s) => s.id === scale)?.maxGpa ?? 4;
}
