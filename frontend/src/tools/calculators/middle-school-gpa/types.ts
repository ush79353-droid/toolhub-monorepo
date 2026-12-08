/**
 * Middle School GPA Calculator — unweighted / credit-weighted / cumulative.
 */

export type GradingScaleId = 'scale43' | 'scale4' | 'custom';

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

export const SCALE_OPTIONS: readonly {
  id: GradingScaleId;
  label: string;
  maxGpa: number;
}[] = [
  { id: 'scale43', label: 'Default middle school (A+ = 4.3)', maxGpa: 4.3 },
  { id: 'scale4', label: '4.0 scale (A+/A = 4.0)', maxGpa: 4 },
  { id: 'custom', label: 'Custom letter → points', maxGpa: 4.3 },
] as const;

export const MIN_COURSES = 2;
export const MAX_COURSES = 20;

export const MODEL_NOTE =
  'Unweighted GPA = Σ(grade points) / courses. Weighted GPA = Σ(points × credits) / Σ(credits). Default A+=4.3 map is illustrative — confirm your school’s scale.';

export const DISCLAIMER =
  'Educational estimate only. Confirm grading policies with your middle school. Middle school GPA is not always carried into high school transcripts.';

export const GUIDANCE_NOTE =
  'Enter up to 20 course grades. The next row appears when you grade the last course. Open Advanced options for scale, weighted credits, and cumulative GPA.';

export const EMPTY_RESULT_MESSAGE =
  "You've entered 0 courses. Expect your calculated GPA here. Fill course grades to see your GPA.";

export interface CustomScaleRow {
  letter: LetterGrade;
  points: string;
}

export interface CourseRow {
  id: string;
  grade: string;
  credits: string;
}

export interface MsGpaInput {
  scale: GradingScaleId;
  useWeighted: boolean;
  showCumulative: boolean;
  courses: CourseRow[];
  customScale: CustomScaleRow[];
  previousGpa: string;
  previousCredits: string;
}

export interface CourseBreakdown {
  id: string;
  index: number;
  gradeLabel: string;
  gradePoints: number;
  credits: number;
  qualityPoints: number;
}

export interface MsGpaResult {
  scale: GradingScaleId;
  scaleMax: number;
  coursesUsed: number;
  totalGradePoints: number;
  totalCredits: number;
  unweightedGpa: number;
  weightedGpa: number | null;
  primaryGpa: number;
  showsWeighted: boolean;
  cumulativeGpa: number | null;
  previousGpa: number | null;
  previousCredits: number;
  breakdown: CourseBreakdown[];
  summaryText: string;
  explanation: string;
  breakdownText: string;
}

export interface MsGpaFieldErrors {
  form?: string;
  customScale?: string;
  previousGpa?: string;
  previousCredits?: string;
  courses?: Record<string, { grade?: string; credits?: string }>;
}

let courseSeq = 0;

export function createCourseRow(grade = '', credits = '1'): CourseRow {
  courseSeq += 1;
  return {
    id: `ms-course-${Date.now()}-${courseSeq}`,
    grade,
    credits,
  };
}

export function createDefaultCustomScale(): CustomScaleRow[] {
  return [
    { letter: 'A+', points: '4.3' },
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

export function createDefaultInput(): MsGpaInput {
  return {
    scale: 'scale43',
    useWeighted: false,
    showCumulative: false,
    courses: [
      createCourseRow('A', '1'),
      createCourseRow('B+', '1'),
      createCourseRow('B', '1'),
      createCourseRow('A-', '1'),
      createCourseRow('B', '1'),
    ],
    customScale: createDefaultCustomScale(),
    previousGpa: '',
    previousCredits: '',
  };
}

export function createEmptyInput(): MsGpaInput {
  return createDefaultInput();
}

export function createBlankInput(
  scale: GradingScaleId = 'scale43',
  useWeighted = false,
  customScale: CustomScaleRow[] = createDefaultCustomScale(),
): MsGpaInput {
  return {
    scale,
    useWeighted,
    showCumulative: false,
    courses: [createCourseRow('', '1'), createCourseRow('', '1')],
    customScale,
    previousGpa: '',
    previousCredits: '',
  };
}

export function scaleLabel(id: GradingScaleId): string {
  return SCALE_OPTIONS.find((s) => s.id === id)?.label ?? id;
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
    return max > 0 ? max : 4.3;
  }
  return SCALE_OPTIONS.find((s) => s.id === scale)?.maxGpa ?? 4.3;
}
