/**
 * Semester Grade Calculator — weighted Q1 + Q2 + final exam.
 */

export type SemesterGradeMode = 'semester' | 'required-final';

export type TargetStatus =
  | 'achievable'
  | 'unachievable'
  | 'already-secured'
  | 'n/a';

export const MODE_OPTIONS: readonly {
  id: SemesterGradeMode;
  label: string;
}[] = [
  { id: 'semester', label: 'Calculate semester grade' },
  { id: 'required-final', label: 'Required final exam grade' },
] as const;

export const GRADE_MIN = 0;
export const GRADE_MAX = 100;
export const WEIGHT_TARGET = 100;
/** Absolute tolerance when checking weights sum to 100%. */
export const WEIGHT_TOLERANCE = 1e-6;

export const DISPLAY_DECIMALS = 2;

export const MODEL_NOTE =
  'Semester = (Q1 × W1) + (Q2 × W2) + (Final × W3) with weights as decimals (e.g. 40% → 0.40). Weights must total 100%. Required final = (Target − Q1×W1 − Q2×W2) / W3. Letter bands are illustrative — confirm your syllabus.';

export const DISCLAIMER =
  'Educational estimate only. Schools use different semester weights, curves, and letter cutoffs. Confirm your official grading policy.';

export const GUIDANCE_NOTE =
  'Enter first quarter, second quarter, and final exam grades with their weights. Weights must add to 100%. Switch to required-final mode to solve for the exam you need.';

export const EMPTY_RESULT_MESSAGE =
  'Enter valid grades and weights totaling 100% to calculate your semester grade.';

export const EMPTY_REQUIRED_MESSAGE =
  'Enter Q1/Q2 grades, all three weights (totaling 100%), and a desired semester grade to estimate the required final.';

export const BUILDER_CALLOUT =
  'Want to add more grades or use a different grading system?';

export interface SemesterGradeInput {
  mode: SemesterGradeMode;
  q1Grade: string;
  q1Weight: string;
  q2Grade: string;
  q2Weight: string;
  finalGrade: string;
  finalWeight: string;
  /** Desired semester grade (required-final mode). */
  desiredSemester: string;
}

export interface SemesterGradeResult {
  mode: SemesterGradeMode;
  q1Grade: number;
  q1Weight: number;
  q1Contribution: number;
  q2Grade: number;
  q2Weight: number;
  q2Contribution: number;
  finalGrade: number | null;
  finalWeight: number;
  finalContribution: number | null;
  semesterGrade: number | null;
  requiredFinal: number | null;
  desiredSemester: number | null;
  targetStatus: TargetStatus;
  letterGrade: string | null;
  interpretation: string;
  breakdownText: string;
  summaryText: string;
  explanation: string;
}

export interface SemesterGradeFieldErrors {
  form?: string;
  q1Grade?: string;
  q1Weight?: string;
  q2Grade?: string;
  q2Weight?: string;
  finalGrade?: string;
  finalWeight?: string;
  desiredSemester?: string;
}

export function createDefaultInput(): SemesterGradeInput {
  return {
    mode: 'semester',
    q1Grade: '85',
    q1Weight: '40',
    q2Grade: '90',
    q2Weight: '40',
    finalGrade: '80',
    finalWeight: '20',
    desiredSemester: '90',
  };
}

export function createEmptyInput(): SemesterGradeInput {
  return createDefaultInput();
}

export function createBlankInput(
  mode: SemesterGradeMode = 'semester',
): SemesterGradeInput {
  return {
    mode,
    q1Grade: '',
    q1Weight: '40',
    q2Grade: '',
    q2Weight: '40',
    finalGrade: '',
    finalWeight: '20',
    desiredSemester: '',
  };
}
