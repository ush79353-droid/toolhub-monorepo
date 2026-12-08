/**
 * Final Grade Calculator — projected course grade, required exam, weighted & points.
 */

export type FinalGradeMode =
  | 'final-course'
  | 'required-exam'
  | 'weighted'
  | 'points';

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
  | 'D'
  | 'F';

export const MODE_OPTIONS: readonly {
  id: FinalGradeMode;
  label: string;
}[] = [
  { id: 'final-course', label: 'Calculate final course grade' },
  { id: 'required-exam', label: 'Required final exam score' },
  { id: 'weighted', label: 'Weighted assignments' },
  { id: 'points', label: 'Points-based grade' },
] as const;

export const MIN_ASSIGNMENTS = 1;
export const MAX_ASSIGNMENTS = 20;
export const MAX_NAME_LEN = 80;

export const MODEL_NOTE =
  'F = C×(1−W) + E×W (W as a decimal). Required exam E = (T − C×(1−W)) / W. Weighted rows use Σ((score/max)×weight%). Letter bands are illustrative — confirm your syllabus.';

export const DISCLAIMER =
  'Educational estimate only. Confirm official weights, curves, and letter cutoffs with your instructor or institution.';

export const GUIDANCE_NOTE =
  'Pick a mode, enter percentages or assignment rows, then review the projected grade or required exam score. Switching modes keeps shared fields when possible.';

export interface AssignmentRow {
  id: string;
  name: string;
  score: string;
  maximum: string;
  weight: string;
}

export interface FinalGradeInput {
  mode: FinalGradeMode;
  currentGrade: string;
  examWeight: string;
  examScore: string;
  targetGrade: string;
  pointsEarned: string;
  pointsPossible: string;
  /** Optional extra final-exam points added to earned/possible in points mode. */
  finalExamPointsEarned: string;
  finalExamPointsPossible: string;
  includeFinalExamPoints: boolean;
  showLetterGrade: boolean;
  assignments: AssignmentRow[];
}

export type TargetStatus =
  | 'achievable'
  | 'unachievable'
  | 'already-secured'
  | 'n/a';

export interface AssignmentBreakdown {
  id: string;
  name: string;
  percent: number;
  weight: number;
  contribution: number;
}

export interface FinalGradeResult {
  mode: FinalGradeMode;
  primaryLabel: string;
  primaryValue: number;
  letterGrade: LetterGrade | null;
  currentGrade: number | null;
  examWeight: number | null;
  examScore: number | null;
  targetGrade: number | null;
  requiredExamScore: number | null;
  maximumPossibleGrade: number | null;
  targetStatus: TargetStatus;
  pointsEarned: number | null;
  pointsPossible: number | null;
  assignmentCount: number;
  totalWeight: number;
  remainingWeight: number;
  weightedGrade: number | null;
  weightNote: string | null;
  breakdown: AssignmentBreakdown[];
  summaryText: string;
  explanation: string;
}

export interface FinalGradeFieldErrors {
  form?: string;
  currentGrade?: string;
  examWeight?: string;
  examScore?: string;
  targetGrade?: string;
  pointsEarned?: string;
  pointsPossible?: string;
  finalExamPointsEarned?: string;
  finalExamPointsPossible?: string;
  assignments?: Record<
    string,
    { name?: string; score?: string; maximum?: string; weight?: string }
  >;
}

let assignmentSeq = 0;

export function createAssignmentRow(
  name = '',
  score = '',
  maximum = '',
  weight = '',
): AssignmentRow {
  assignmentSeq += 1;
  return {
    id: `asg-${Date.now()}-${assignmentSeq}`,
    name,
    score,
    maximum,
    weight,
  };
}

export function createDefaultInput(): FinalGradeInput {
  return {
    mode: 'final-course',
    currentGrade: '85',
    examWeight: '30',
    examScore: '90',
    targetGrade: '90',
    pointsEarned: '450',
    pointsPossible: '500',
    finalExamPointsEarned: '',
    finalExamPointsPossible: '',
    includeFinalExamPoints: false,
    showLetterGrade: true,
    assignments: [
      createAssignmentRow('Homework', '92', '100', '20'),
      createAssignmentRow('Quizzes', '88', '100', '20'),
      createAssignmentRow('Midterm', '85', '100', '30'),
      createAssignmentRow('Final Exam', '90', '100', '30'),
    ],
  };
}

export function createEmptyInput(): FinalGradeInput {
  return createDefaultInput();
}

export function createBlankInput(): FinalGradeInput {
  return {
    mode: 'final-course',
    currentGrade: '',
    examWeight: '',
    examScore: '',
    targetGrade: '',
    pointsEarned: '',
    pointsPossible: '',
    finalExamPointsEarned: '',
    finalExamPointsPossible: '',
    includeFinalExamPoints: false,
    showLetterGrade: true,
    assignments: [createAssignmentRow('', '', '', '')],
  };
}
