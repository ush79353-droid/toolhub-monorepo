/**
 * High School GPA Calculator — unweighted / weighted / custom.
 */

export type GpaMethod = 'unweighted' | 'weighted' | 'custom';

export type GradingScaleId = 'scale4' | 'scale43' | 'percent' | 'custom';

export type CourseType = 'regular' | 'honors' | 'ap' | 'ib' | 'custom';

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

export const COURSE_TYPES: readonly {
  id: CourseType;
  label: string;
}[] = [
  { id: 'regular', label: 'Regular' },
  { id: 'honors', label: 'Honors' },
  { id: 'ap', label: 'AP' },
  { id: 'ib', label: 'IB' },
  { id: 'custom', label: 'Custom' },
] as const;

export const METHOD_OPTIONS: readonly {
  id: GpaMethod;
  label: string;
  description: string;
}[] = [
  {
    id: 'unweighted',
    label: 'Unweighted GPA',
    description:
      'Standard 4.0-style scale without Honors/AP/IB course bonuses.',
  },
  {
    id: 'weighted',
    label: 'Weighted GPA',
    description:
      'Adds configurable bonuses for Honors, AP, IB, and custom course types.',
  },
  {
    id: 'custom',
    label: 'Custom GPA',
    description:
      'Configure letter→point values and course-type bonuses yourself.',
  },
] as const;

export const SCALE_OPTIONS: readonly {
  id: GradingScaleId;
  label: string;
  maxGpa: number;
}[] = [
  { id: 'scale4', label: '4.0 grading scale', maxGpa: 4 },
  { id: 'scale43', label: '4.3 grading scale (A+ = 4.3)', maxGpa: 4.3 },
  { id: 'percent', label: 'Percentage grades', maxGpa: 4 },
  { id: 'custom', label: 'Custom letter → points', maxGpa: 4 },
] as const;

export const MIN_COURSES = 2;
export const MAX_COURSES = 30;
export const MAX_NAME_LEN = 80;

export const MODEL_NOTE =
  'GPA = Σ(points × credits) / Σ(credits). Weighted mode adds course-type bonuses to grade points before multiplying by credits — never applied in unweighted mode. Maps and bonuses are illustrative; confirm your school’s policy.';

export const DISCLAIMER =
  'Educational estimate only. Confirm grade-point and weighting policies with your high school.';

export const GUIDANCE_NOTE =
  'Choose a method and scale, then enter courses with grades, credits, and type. Results update as you edit.';

export const EMPTY_RESULT_MESSAGE =
  'Enter your course grades and credits to calculate your high school GPA.';

export interface WeightBonuses {
  regular: string;
  honors: string;
  ap: string;
  ib: string;
  custom: string;
}

export interface CustomScaleRow {
  letter: LetterGrade;
  points: string;
}

export interface CourseRow {
  id: string;
  name: string;
  grade: string;
  credits: string;
  type: CourseType;
}

export interface HsGpaInput {
  method: GpaMethod;
  scale: GradingScaleId;
  courses: CourseRow[];
  bonuses: WeightBonuses;
  customScale: CustomScaleRow[];
}

export interface CourseBreakdown {
  id: string;
  name: string;
  gradeLabel: string;
  type: CourseType;
  basePoints: number;
  bonus: number;
  weightedPoints: number;
  credits: number;
  unweightedQuality: number;
  weightedQuality: number;
}

export interface HsGpaResult {
  method: GpaMethod;
  scale: GradingScaleId;
  scaleLabel: string;
  coursesUsed: number;
  totalCredits: number;
  totalUnweightedQuality: number;
  totalWeightedQuality: number;
  unweightedGpa: number;
  weightedGpa: number;
  primaryGpa: number;
  showsWeighted: boolean;
  breakdown: CourseBreakdown[];
  summaryText: string;
  explanation: string;
}

export interface HsGpaFieldErrors {
  form?: string;
  bonuses?: string;
  customScale?: string;
  courses?: Record<
    string,
    { grade?: string; credits?: string; name?: string; type?: string }
  >;
}

let courseSeq = 0;

export function createCourseRow(
  name = '',
  grade = '',
  credits = '1',
  type: CourseType = 'regular',
): CourseRow {
  courseSeq += 1;
  return {
    id: `course-${Date.now()}-${courseSeq}`,
    name,
    grade,
    credits,
    type,
  };
}

export function createDefaultBonuses(): WeightBonuses {
  return {
    regular: '0',
    honors: '0.5',
    ap: '1',
    ib: '1',
    custom: '0.5',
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

export function createDefaultInput(): HsGpaInput {
  return {
    method: 'unweighted',
    scale: 'scale4',
    courses: [
      createCourseRow('Mathematics', 'A', '1', 'regular'),
      createCourseRow('English', 'B+', '1', 'regular'),
      createCourseRow('Chemistry', 'A-', '1', 'honors'),
      createCourseRow('Biology', 'A', '1', 'ap'),
    ],
    bonuses: createDefaultBonuses(),
    customScale: createDefaultCustomScale(),
  };
}

export function createEmptyInput(): HsGpaInput {
  return createDefaultInput();
}

export function createBlankInput(
  method: GpaMethod = 'unweighted',
  scale: GradingScaleId = 'scale4',
  bonuses: WeightBonuses = createDefaultBonuses(),
  customScale: CustomScaleRow[] = createDefaultCustomScale(),
): HsGpaInput {
  return {
    method,
    scale,
    courses: [
      createCourseRow('', '', '', 'regular'),
      createCourseRow('', '', '', 'regular'),
    ],
    bonuses,
    customScale,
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
    return max > 0 ? max : 4;
  }
  return SCALE_OPTIONS.find((s) => s.id === scale)?.maxGpa ?? 4;
}

export function usesCourseBonuses(method: GpaMethod): boolean {
  return method === 'weighted' || method === 'custom';
}
