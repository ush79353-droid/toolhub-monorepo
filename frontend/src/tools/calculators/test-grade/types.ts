/**
 * Test Grade Calculator — points wrong → percentage + letter grade.
 */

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

export const DISPLAY_DECIMALS = 2;

export const MODEL_NOTE =
  'Percentage = (correct ÷ total) × 100, where correct = total − wrong. Letter grades use the selected scale (illustrative defaults — confirm your syllabus).';

export const DISCLAIMER =
  'Educational estimate only. Schools use different letter cutoffs. Confirm official grading policies with your instructor or institution.';

export const GUIDANCE_NOTE =
  'Enter total points/questions and how many were wrong. Correct answers and percentage update automatically. Expand Grade scale to review or customize thresholds.';

export const EMPTY_RESULT_MESSAGE =
  'Enter total points greater than zero and a valid number wrong to calculate your test score.';

export interface LetterBandRow {
  letter: LetterGrade;
  minPercent: string;
}

export interface TestGradeInput {
  total: string;
  wrong: string;
  letterBands: LetterBandRow[];
}

export interface TestGradeResult {
  total: number;
  wrong: number;
  correct: number;
  percentage: number;
  percentageDisplay: string;
  letterGrade: LetterGrade;
  scaleNote: string;
  breakdownText: string;
  summaryText: string;
  explanation: string;
}

export interface TestGradeFieldErrors {
  form?: string;
  total?: string;
  wrong?: string;
  letterBands?: string;
}

/** Default scale from the brief / Omni-style table (inclusive lower bounds). */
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

export function createDefaultInput(): TestGradeInput {
  return {
    total: '40',
    wrong: '7',
    letterBands: createDefaultLetterBands(),
  };
}

export function createEmptyInput(): TestGradeInput {
  return createDefaultInput();
}

export function createBlankInput(): TestGradeInput {
  return {
    total: '',
    wrong: '',
    letterBands: createDefaultLetterBands(),
  };
}
