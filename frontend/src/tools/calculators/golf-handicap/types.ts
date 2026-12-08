/**
 * Golf Handicap Calculator — Course Handicap + educational WHS Index.
 * Soft/hard caps and exceptional-score reductions are not applied.
 */

export const MAX_ROUNDS = 20;
export const MAX_HANDICAP_INDEX = 54.0;
export const STANDARD_SLOPE = 113;

export const DISCLAIMER =
  'Educational estimator based on published World Handicap System formulas for score differentials and the lowest-differential table. Soft/hard caps, exceptional score reductions, and net-double-bogey hole adjustments are not applied. Not an official handicap authority posting.';

export const MODEL_NOTE =
  'Course Handicap = HI × (Slope/113) + (CR − Par), rounded. 18-hole Score Differential = (113/Slope) × (Score − CR − PCC), 1 decimal. Index uses WHS lowest-N table (3–20 scores). Unpaired 9-hole scores are held until paired with another 9-hole entry.';

export const GUIDANCE_NOTE =
  'Enter course details or recent rounds, then Calculate. Empty optional rows are ignored.';

export interface CourseHandicapInput {
  handicapIndex: string;
  courseRating: string;
  slopeRating: string;
  par: string;
}

export interface CourseHandicapResult {
  handicapIndex: number;
  courseRating: number;
  slopeRating: number;
  par: number;
  courseHandicap: number;
  formula: string;
  summaryText: string;
}

export interface GolfRoundInput {
  id: string;
  courseRating: string;
  slopeRating: string;
  score18: string;
  score9: string;
  pcc: string;
}

export interface HandicapIndexInput {
  rounds: GolfRoundInput[];
}

export interface ScoreDifferentialRow {
  roundLabel: string;
  differential: number | null;
  status: 'eligible' | 'used' | 'held-9' | 'invalid' | 'ignored';
  detail: string;
}

export interface HandicapIndexResult {
  handicapIndex: number;
  eligibleCount: number;
  usedCount: number;
  adjustment: number;
  differentials: ScoreDifferentialRow[];
  usedDifferentials: number[];
  warnings: string[];
  summaryText: string;
}

export interface CourseFieldErrors {
  form?: string;
  handicapIndex?: string;
  courseRating?: string;
  slopeRating?: string;
  par?: string;
}

export interface IndexFieldErrors {
  form?: string;
  rounds?: string;
}

export function createDefaultCourseInput(): CourseHandicapInput {
  return {
    handicapIndex: '10',
    courseRating: '70',
    slopeRating: '121',
    par: '72',
  };
}

export function createBlankCourseInput(): CourseHandicapInput {
  return {
    handicapIndex: '',
    courseRating: '',
    slopeRating: '',
    par: '',
  };
}

export function createEmptyRound(id?: string): GolfRoundInput {
  return {
    id: id ?? `r-${Math.random().toString(36).slice(2, 9)}`,
    courseRating: '',
    slopeRating: '',
    score18: '',
    score9: '',
    pcc: '0',
  };
}

export function createDefaultIndexInput(): HandicapIndexInput {
  return {
    rounds: [
      {
        id: 'r1',
        courseRating: '70.3',
        slopeRating: '126',
        score18: '85',
        score9: '',
        pcc: '0',
      },
      {
        id: 'r2',
        courseRating: '35.3',
        slopeRating: '122',
        score18: '',
        score9: '41',
        pcc: '0',
      },
      {
        id: 'r3',
        courseRating: '66.8',
        slopeRating: '120',
        score18: '82',
        score9: '',
        pcc: '0',
      },
      {
        id: 'r4',
        courseRating: '65.9',
        slopeRating: '118',
        score18: '85',
        score9: '',
        pcc: '0',
      },
      createEmptyRound('r5'),
    ],
  };
}

export function createBlankIndexInput(): HandicapIndexInput {
  return { rounds: [createEmptyRound('r1')] };
}
