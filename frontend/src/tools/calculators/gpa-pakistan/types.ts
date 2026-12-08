/**
 * GPA Calculator Pakistan — 4.0 / 5.0 / university-specific semester & CGPA.
 */

export type PkGpaMode = 'semester' | 'cumulative';

export type PkScaleId = 'scale4' | 'scale5' | 'university';

export type PkLetterGrade =
  | 'A+'
  | 'A'
  | 'A-'
  | 'B+'
  | 'B'
  | 'B-'
  | 'C+'
  | 'C'
  | 'C-'
  | 'D'
  | 'F';

export const PK_LETTER_GRADES: readonly PkLetterGrade[] = [
  'A+',
  'A',
  'A-',
  'B+',
  'B',
  'B-',
  'C+',
  'C',
  'C-',
  'D',
  'F',
] as const;

export const MODE_OPTIONS: readonly { id: PkGpaMode; label: string }[] = [
  { id: 'semester', label: 'Semester GPA' },
  { id: 'cumulative', label: 'Cumulative GPA (CGPA)' },
] as const;

export const SCALE_OPTIONS: readonly {
  id: PkScaleId;
  label: string;
  maxGpa: number;
}[] = [
  { id: 'scale4', label: 'Four-point GPA scale (4.0)', maxGpa: 4 },
  { id: 'scale5', label: 'Five-point GPA scale (5.0)', maxGpa: 5 },
  {
    id: 'university',
    label: 'University-specific grading scale',
    maxGpa: 4,
  },
] as const;

export const MIN_COURSES = 1;
export const MAX_COURSES = 20;

export const MODEL_NOTE =
  'GPA = Σ(GP × CH) / Σ(CH). CGPA weights prior CGPA×credits with the new semester — never a plain average. Grade maps are illustrative Pakistani university examples, not official HEC standards. Confirm your university prospectus.';

export const DISCLAIMER =
  'Educational estimate only. Pakistani universities differ; confirm official grade-point and percentage policies with your institution.';

export const GUIDANCE_NOTE =
  'Select a grading scale and mode, enter course grades and credit hours (or CGPA inputs). Empty rows are ignored.';

export interface UniversityScaleRow {
  letter: PkLetterGrade;
  points: string;
}

export interface CourseRow {
  id: string;
  grade: string;
  credits: string;
}

export interface PkGpaInput {
  mode: PkGpaMode;
  scale: PkScaleId;
  courses: CourseRow[];
  previousCgpa: string;
  previousCredits: string;
  semesterGpa: string;
  semesterCredits: string;
  universityScale: UniversityScaleRow[];
}

export interface CourseBreakdown {
  id: string;
  gradeLabel: string;
  gradePoints: number;
  credits: number;
  qualityPoints: number;
}

export interface PkGpaResult {
  mode: PkGpaMode;
  scale: PkScaleId;
  scaleMax: number;
  coursesUsed: number;
  totalCredits: number;
  totalQualityPoints: number;
  gpa: number;
  percentageEstimate: number;
  previousCgpa: number | null;
  previousCredits: number;
  semesterGpa: number | null;
  breakdown: CourseBreakdown[];
  summaryText: string;
  explanation: string;
}

export interface PkGpaFieldErrors {
  form?: string;
  previousCgpa?: string;
  previousCredits?: string;
  semesterGpa?: string;
  semesterCredits?: string;
  universityScale?: string;
  courses?: Record<string, { grade?: string; credits?: string }>;
}

let courseSeq = 0;

export function createCourseRow(grade = '', credits = ''): CourseRow {
  courseSeq += 1;
  return {
    id: `pk-course-${Date.now()}-${courseSeq}`,
    grade,
    credits,
  };
}

export function createDefaultUniversityScale(): UniversityScaleRow[] {
  return [
    { letter: 'A+', points: '4.00' },
    { letter: 'A', points: '4.00' },
    { letter: 'A-', points: '3.70' },
    { letter: 'B+', points: '3.30' },
    { letter: 'B', points: '3.00' },
    { letter: 'B-', points: '2.70' },
    { letter: 'C+', points: '2.30' },
    { letter: 'C', points: '2.00' },
    { letter: 'C-', points: '1.70' },
    { letter: 'D', points: '1.00' },
    { letter: 'F', points: '0.00' },
  ];
}

export function createDefaultInput(): PkGpaInput {
  return {
    mode: 'semester',
    scale: 'scale4',
    courses: [
      createCourseRow('A', '3'),
      createCourseRow('B+', '3'),
      createCourseRow('A-', '4'),
      createCourseRow('B', '2'),
    ],
    previousCgpa: '3.20',
    previousCredits: '60',
    semesterGpa: '3.80',
    semesterCredits: '15',
    universityScale: createDefaultUniversityScale(),
  };
}

export function createEmptyInput(): PkGpaInput {
  return createDefaultInput();
}

export function createBlankInput(): PkGpaInput {
  return {
    mode: 'semester',
    scale: 'scale4',
    courses: [
      createCourseRow('', ''),
      createCourseRow('', ''),
      createCourseRow('', ''),
      createCourseRow('', ''),
    ],
    previousCgpa: '',
    previousCredits: '',
    semesterGpa: '',
    semesterCredits: '',
    universityScale: createDefaultUniversityScale(),
  };
}

export function scaleMax(
  scale: PkScaleId,
  universityScale?: readonly UniversityScaleRow[],
): number {
  if (scale === 'university' && universityScale) {
    let max = 0;
    for (const row of universityScale) {
      const n = Number(row.points);
      if (Number.isFinite(n) && n > max) max = n;
    }
    return max > 0 ? max : 4;
  }
  return SCALE_OPTIONS.find((s) => s.id === scale)?.maxGpa ?? 4;
}
