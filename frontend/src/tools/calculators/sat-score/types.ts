/**
 * SAT® Score Calculator — Digital SAT practice raw stats + official section totals.
 * Unofficial scaled estimates are intentionally unavailable without a verified
 * College Board practice-test conversion table (see calculation.ts).
 * SAT® is a trademark of College Board; Omega Calculators is not affiliated.
 */

export const RW_MODULE_MAX = 27;
export const MATH_MODULE_MAX = 22;
export const RW_TOTAL_QUESTIONS = 54;
export const MATH_TOTAL_QUESTIONS = 44;
export const OVERALL_QUESTIONS = 98;

export const SECTION_MIN = 200;
export const SECTION_MAX = 800;
export const SECTION_STEP = 10;
export const TOTAL_MIN = 400;
export const TOTAL_MAX = 1600;

export type CalculatorMode = 'practice' | 'official';

export type AdaptiveRoute = 'higher' | 'lower' | 'unknown';

export const ROUTE_LABELS: Record<AdaptiveRoute, string> = {
  higher: 'Higher-difficulty Module 2',
  lower: 'Lower-difficulty Module 2',
  unknown: 'Unknown Module 2 route',
};

export interface SatScoreInput {
  mode: CalculatorMode;
  rwModule1: string;
  rwModule2: string;
  mathModule1: string;
  mathModule2: string;
  rwRoute: AdaptiveRoute;
  mathRoute: AdaptiveRoute;
  officialRw: string;
  officialMath: string;
}

export interface ScoreRange {
  minimum: number;
  maximum: number;
}

export interface SatPracticeResult {
  readingWritingCorrect: number;
  mathCorrect: number;
  totalCorrect: number;
  readingWritingAccuracy: number;
  mathAccuracy: number;
  overallAccuracy: number;
  readingWritingEstimate: ScoreRange | null;
  mathEstimate: ScoreRange | null;
  totalEstimate: ScoreRange | null;
  estimationMethod: string | null;
  estimateAvailable: boolean;
  disclaimer: string;
  rwRoute: AdaptiveRoute;
  mathRoute: AdaptiveRoute;
}

export interface SatOfficialResult {
  readingWriting: number;
  math: number;
  total: number;
}

export interface SatScoreResult {
  mode: CalculatorMode;
  practice: SatPracticeResult | null;
  official: SatOfficialResult | null;
}

export type SatScoreFieldErrors = Partial<
  Record<
    | 'rwModule1'
    | 'rwModule2'
    | 'mathModule1'
    | 'mathModule2'
    | 'officialRw'
    | 'officialMath'
    | 'form',
    string
  >
>;

export function createEmptyInput(): SatScoreInput {
  return {
    mode: 'practice',
    rwModule1: '',
    rwModule2: '',
    mathModule1: '',
    mathModule2: '',
    rwRoute: 'unknown',
    mathRoute: 'unknown',
    officialRw: '',
    officialMath: '',
  };
}

export function createBlankInput(): SatScoreInput {
  return createEmptyInput();
}

export const EXAMPLE_PRESETS = [
  {
    id: 'exA',
    label: 'Practice 84/98',
    mode: 'practice' as const,
    rwModule1: '24',
    rwModule2: '22',
    mathModule1: '20',
    mathModule2: '18',
    officialRw: '',
    officialMath: '',
  },
  {
    id: 'exB',
    label: 'Official 1350',
    mode: 'official' as const,
    rwModule1: '',
    rwModule2: '',
    mathModule1: '',
    mathModule2: '',
    officialRw: '650',
    officialMath: '700',
  },
  {
    id: 'exC',
    label: 'Perfect 1600',
    mode: 'official' as const,
    rwModule1: '',
    rwModule2: '',
    mathModule1: '',
    mathModule2: '',
    officialRw: '800',
    officialMath: '800',
  },
  {
    id: 'exD',
    label: 'Minimum 400',
    mode: 'official' as const,
    rwModule1: '',
    rwModule2: '',
    mathModule1: '',
    mathModule2: '',
    officialRw: '200',
    officialMath: '200',
  },
  {
    id: 'exE',
    label: 'Perfect raw',
    mode: 'practice' as const,
    rwModule1: '27',
    rwModule2: '27',
    mathModule1: '22',
    mathModule2: '22',
    officialRw: '',
    officialMath: '',
  },
] as const;

export const DISCLAIMER =
  'Your estimated score is based on practice performance and an approximate scoring model. Actual Digital SAT scores are determined by College Board\'s adaptive scoring system and may differ.';

export const NO_ESTIMATE_METHOD =
  'No verified College Board Digital SAT raw-to-scaled conversion table is bundled. Raw module counts and accuracies are shown only; scaled section/total estimates are withheld to avoid inventing official scoring.';
