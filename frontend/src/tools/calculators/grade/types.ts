/**
 * Grade Calculator — percentage, weighted, points, letter, grade points, target.
 */

export type GradeMode =
  | 'percentage'
  | 'weighted'
  | 'points'
  | 'letter'
  | 'grade-points'
  | 'target';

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

export const MODE_OPTIONS: readonly { id: GradeMode; label: string }[] = [
  { id: 'percentage', label: 'Percentage-based grading' },
  { id: 'weighted', label: 'Weighted grading' },
  { id: 'points', label: 'Points-based grading' },
  { id: 'letter', label: 'Letter-grade conversion' },
  { id: 'grade-points', label: 'Grade point calculation' },
  { id: 'target', label: 'Target grade (required score)' },
] as const;

export const MIN_ASSESSMENTS = 1;
export const MAX_ASSESSMENTS = 20;
export const MAX_NAME_LEN = 80;

export const MODEL_NOTE =
  'Percentage = obtained ÷ possible × 100. Weighted = Σ((score/max)×weight%). Letter and grade-point maps are illustrative — confirm your syllabus. Weights are not silently renormalized.';

export const DISCLAIMER =
  'Educational estimate only. Confirm official cutoffs, curves, and grade-point policies with your instructor or institution.';

export const GUIDANCE_NOTE =
  'Select a grading method, enter scores or assessments, and review percentage, letter, and grade points. Empty weighted rows are ignored.';

export interface AssessmentRow {
  id: string;
  name: string;
  obtained: string;
  possible: string;
  weight: string;
}

export interface LetterBandRow {
  letter: LetterGrade;
  minPercent: string;
}

export interface GradePointRow {
  letter: LetterGrade;
  points: string;
}

export interface GradeInput {
  mode: GradeMode;
  obtained: string;
  possible: string;
  /** Letter mode / grade-points mode input percentage. */
  percentInput: string;
  /** Grade-points mode: optional letter instead of percent. */
  letterInput: string;
  useLetterForPoints: boolean;
  allowBonus: boolean;
  assessments: AssessmentRow[];
  letterBands: LetterBandRow[];
  gradePoints: GradePointRow[];
  /** Target mode */
  currentGrade: string;
  completedWeight: string;
  targetGrade: string;
  remainingWeight: string;
}

export type WeightStatus = 'complete' | 'provisional' | 'over' | 'n/a';
export type TargetStatus =
  | 'achievable'
  | 'unachievable'
  | 'already-secured'
  | 'n/a';

export interface AssessmentBreakdown {
  id: string;
  name: string;
  percent: number;
  weight: number;
  contribution: number;
}

export interface GradeResult {
  mode: GradeMode;
  primaryLabel: string;
  percentage: number | null;
  letterGrade: LetterGrade | null;
  gradePoints: number | null;
  scaleMax: number;
  totalObtained: number | null;
  totalPossible: number | null;
  assessmentCount: number;
  totalWeight: number;
  weightStatus: WeightStatus;
  weightNote: string | null;
  requiredScore: number | null;
  targetStatus: TargetStatus;
  breakdown: AssessmentBreakdown[];
  summaryText: string;
  explanation: string;
}

export interface GradeFieldErrors {
  form?: string;
  obtained?: string;
  possible?: string;
  percentInput?: string;
  letterInput?: string;
  letterBands?: string;
  gradePoints?: string;
  currentGrade?: string;
  completedWeight?: string;
  targetGrade?: string;
  remainingWeight?: string;
  assessments?: Record<
    string,
    { name?: string; obtained?: string; possible?: string; weight?: string }
  >;
}

let assessmentSeq = 0;

export function createAssessmentRow(
  name = '',
  obtained = '',
  possible = '',
  weight = '',
): AssessmentRow {
  assessmentSeq += 1;
  return {
    id: `asmt-${Date.now()}-${assessmentSeq}`,
    name,
    obtained,
    possible,
    weight,
  };
}

export function createDefaultLetterBands(): LetterBandRow[] {
  return [
    { letter: 'A+', minPercent: '97' },
    { letter: 'A', minPercent: '93' },
    { letter: 'A-', minPercent: '90' },
    { letter: 'B+', minPercent: '87' },
    { letter: 'B', minPercent: '83' },
    { letter: 'B-', minPercent: '80' },
    { letter: 'C+', minPercent: '77' },
    { letter: 'C', minPercent: '73' },
    { letter: 'C-', minPercent: '70' },
    { letter: 'D+', minPercent: '67' },
    { letter: 'D', minPercent: '63' },
    { letter: 'D-', minPercent: '60' },
    { letter: 'F', minPercent: '0' },
  ];
}

export function createDefaultGradePoints(): GradePointRow[] {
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
    { letter: 'D+', points: '1.30' },
    { letter: 'D', points: '1.00' },
    { letter: 'D-', points: '0.70' },
    { letter: 'F', points: '0.00' },
  ];
}

export function createDefaultInput(): GradeInput {
  return {
    mode: 'weighted',
    obtained: '85',
    possible: '100',
    percentInput: '87.5',
    letterInput: 'B+',
    useLetterForPoints: false,
    allowBonus: false,
    assessments: [
      createAssessmentRow('Assignments', '90', '100', '20'),
      createAssessmentRow('Quizzes', '80', '100', '10'),
      createAssessmentRow('Midterm', '85', '100', '25'),
      createAssessmentRow('Final exam', '90', '100', '35'),
      createAssessmentRow('Projects', '95', '100', '10'),
    ],
    letterBands: createDefaultLetterBands(),
    gradePoints: createDefaultGradePoints(),
    currentGrade: '80',
    completedWeight: '60',
    targetGrade: '90',
    remainingWeight: '40',
  };
}

export function createEmptyInput(): GradeInput {
  return createDefaultInput();
}

export function createBlankInput(): GradeInput {
  return {
    mode: 'percentage',
    obtained: '',
    possible: '',
    percentInput: '',
    letterInput: '',
    useLetterForPoints: false,
    allowBonus: false,
    assessments: [createAssessmentRow('', '', '', '')],
    letterBands: createDefaultLetterBands(),
    gradePoints: createDefaultGradePoints(),
    currentGrade: '',
    completedWeight: '',
    targetGrade: '',
    remainingWeight: '',
  };
}
