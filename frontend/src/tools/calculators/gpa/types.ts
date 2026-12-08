/**
 * GPA Calculator — semester / cumulative / letter / percent / grade-point.
 */

export type GpaMode =
  | 'semester'
  | 'cumulative'
  | 'course'
  | 'percent'
  | 'points';

export type GradingScaleId =
  | 'scale4'
  | 'scale43'
  | 'scale5'
  | 'percent'
  | 'custom';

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

export const MODE_OPTIONS: readonly { id: GpaMode; label: string }[] = [
  { id: 'semester', label: 'Semester GPA (courses)' },
  { id: 'cumulative', label: 'Cumulative GPA' },
  { id: 'course', label: 'Course-based (letter grades)' },
  { id: 'percent', label: 'Percentage-based GPA' },
  { id: 'points', label: 'Grade-point GPA' },
] as const;

export const SCALE_OPTIONS: readonly {
  id: GradingScaleId;
  label: string;
  maxGpa: number;
}[] = [
  { id: 'scale4', label: '4.0 GPA scale', maxGpa: 4 },
  { id: 'scale43', label: '4.3 GPA scale', maxGpa: 4.3 },
  { id: 'scale5', label: '5.0 GPA scale', maxGpa: 5 },
  { id: 'percent', label: 'Percentage → 4.0 points', maxGpa: 4 },
  { id: 'custom', label: 'Custom letter → points', maxGpa: 4 },
] as const;

export const MIN_COURSES = 1;
export const MAX_COURSES = 20;
export const MAX_NAME_LEN = 80;

export const MODEL_NOTE =
  'GPA = Σ(grade points × credits) / Σ(credits). Cumulative folds prior GPA×credits with the new term — never a plain average of two GPAs. Letter/percent maps are illustrative; confirm your school’s official scale.';

export const DISCLAIMER =
  'Educational estimate only. Confirm grade-point policies with your institution.';

export const GUIDANCE_NOTE =
  'Choose a mode and scale, then enter courses (or cumulative term inputs). Results update as you edit.';

export interface CustomScaleRow {
  letter: LetterGrade;
  points: string;
}

export interface CourseRow {
  id: string;
  name: string;
  /** Letter, percentage, or grade-point string depending on mode/scale. */
  grade: string;
  credits: string;
}

export interface GpaInput {
  mode: GpaMode;
  scale: GradingScaleId;
  courses: CourseRow[];
  previousGpa: string;
  previousCredits: string;
  /** Cumulative mode: new term GPA when not building from courses. */
  semesterGpa: string;
  semesterCredits: string;
  customScale: CustomScaleRow[];
}

export interface CourseBreakdown {
  id: string;
  name: string;
  gradeLabel: string;
  gradePoints: number;
  credits: number;
  qualityPoints: number;
}

export interface GradeDistribution {
  letter: string;
  count: number;
}

export interface GpaResult {
  mode: GpaMode;
  scale: GradingScaleId;
  scaleMax: number;
  coursesUsed: number;
  totalCredits: number;
  totalQualityPoints: number;
  semesterGpa: number | null;
  previousGpa: number | null;
  previousCredits: number;
  gpa: number;
  breakdown: CourseBreakdown[];
  distribution: GradeDistribution[];
  summaryText: string;
  explanation: string;
}

export interface GpaFieldErrors {
  form?: string;
  previousGpa?: string;
  previousCredits?: string;
  semesterGpa?: string;
  semesterCredits?: string;
  customScale?: string;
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

export function createDefaultCustomScale(): CustomScaleRow[] {
  return [
    { letter: 'A+', points: '4.0' },
    { letter: 'A', points: '4.0' },
    { letter: 'A-', points: '3.7' },
    { letter: 'B+', points: '3.3' },
    { letter: 'B', points: '3.0' },
    { letter: 'B-', points: '2.7' },
    { letter: 'C+', points: '2.3' },
    { letter: 'C', points: '2.0' },
    { letter: 'C-', points: '1.7' },
    { letter: 'D+', points: '1.3' },
    { letter: 'D', points: '1.0' },
    { letter: 'D-', points: '0.7' },
    { letter: 'F', points: '0.0' },
  ];
}

export function createDefaultInput(): GpaInput {
  return {
    mode: 'semester',
    scale: 'scale4',
    courses: [
      createCourseRow('Mathematics', 'A', '3'),
      createCourseRow('Physics', 'B', '4'),
      createCourseRow('Chemistry', 'A-', '3'),
      createCourseRow('English', 'B+', '2'),
    ],
    previousGpa: '3.40',
    previousCredits: '60',
    semesterGpa: '3.80',
    semesterCredits: '15',
    customScale: createDefaultCustomScale(),
  };
}

export function createEmptyInput(): GpaInput {
  return createDefaultInput();
}

export function createBlankInput(): GpaInput {
  return {
    mode: 'semester',
    scale: 'scale4',
    courses: [createCourseRow('', '', '')],
    previousGpa: '',
    previousCredits: '',
    semesterGpa: '',
    semesterCredits: '',
    customScale: createDefaultCustomScale(),
  };
}

export function scaleMax(
  scale: GradingScaleId,
  customScale?: readonly CustomScaleRow[],
): number {
  if (scale === 'custom' && customScale) {
    let max = 0;
    for (const row of customScale) {
      const n = Number(row.points);
      if (Number.isFinite(n) && n > max) max = n;
    }
    return max > 0 ? max : 4;
  }
  return SCALE_OPTIONS.find((s) => s.id === scale)?.maxGpa ?? 4;
}

/** Modes that use course rows for the primary GPA. */
export function usesCourseRows(mode: GpaMode): boolean {
  return mode !== 'cumulative';
}

export function gradeEntryKind(
  mode: GpaMode,
  scale: GradingScaleId,
): 'letter' | 'percent' | 'points' {
  if (mode === 'points') return 'points';
  if (mode === 'percent' || scale === 'percent') return 'percent';
  return 'letter';
}
