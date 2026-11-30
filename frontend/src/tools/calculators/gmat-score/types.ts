/**
 * GMAT Score Calculator — current GMAT Exam (Focus) 205–805 scale.
 * Total estimates use an explicit unofficial linear approximation unless the
 * user enters a self-reported official total. Not GMAC's proprietary algorithm.
 */

export const SECTION_MIN = 60;
export const SECTION_MAX = 90;
export const TOTAL_MIN = 205;
export const TOTAL_MAX = 805;
export const TOTAL_STEP = 10;

export type ScoreMode = 'estimate' | 'official';

export type SectionKey = 'quant' | 'verbal' | 'dataInsights';

export const SECTION_LABELS: Record<SectionKey, string> = {
  quant: 'Quantitative Reasoning',
  verbal: 'Verbal Reasoning',
  dataInsights: 'Data Insights',
};

export const METHOD_LABEL =
  'Unofficial linear approximation (not GMAC official scoring)';

/**
 * GMAC GMAT Score Concordance Table — Focus Edition total → percentile.
 * Source: GMAC concordance PDF, Published Aug. 2026
 * (data period July 1, 2021 – June 30, 2026).
 * No interpolation; missing totals return null.
 */
export const PERCENTILE_DATASET = {
  source: 'GMAC GMAT Score Concordance Table (Total)',
  published: 'August 2026',
  dataPeriod: 'July 1, 2021 – June 30, 2026',
  examVersion: 'GMAT Exam (Focus Edition / current)',
  url: 'https://www.gmac.com/gmat-other-assessments/about-the-gmat-focus-edition/school-resources',
} as const;

export interface GmatScoreInput {
  mode: ScoreMode;
  quant: string;
  verbal: string;
  dataInsights: string;
  officialTotal: string;
  showTarget: boolean;
  targetTotal: string;
  showSimulator: boolean;
  simQuant: string;
  simVerbal: string;
  simDataInsights: string;
  showCombinations: boolean;
  comboTarget: string;
  comboMinQuant: string;
  comboMinVerbal: string;
  comboMinData: string;
  showCompare: boolean;
  attemptAQuant: string;
  attemptAVerbal: string;
  attemptAData: string;
  attemptBQuant: string;
  attemptBVerbal: string;
  attemptBData: string;
  showStudy: boolean;
  examDate: string;
  studyHoursPerWeek: string;
}

export interface SectionAnalysis {
  key: SectionKey;
  label: string;
  score: number;
  positionPercent: number;
}

export interface ScoreCombination {
  quant: number;
  verbal: number;
  dataInsights: number;
  estimatedTotal: number;
}

export interface AttemptCompare {
  a: { quant: number; verbal: number; data: number; estimated: number };
  b: { quant: number; verbal: number; data: number; estimated: number };
  deltaQuant: number;
  deltaVerbal: number;
  deltaData: number;
  deltaTotal: number;
  strongest: string;
  weakest: string;
}

export interface StudyPlan {
  weeksUntilExam: number;
  availableHours: number;
  allocation: { quant: number; verbal: number; dataInsights: number };
  priorities: string[];
}

export interface GmatScoreResult {
  mode: ScoreMode;
  quant: number;
  verbal: number;
  dataInsights: number;
  sectionSum: number;
  averageSection: number;
  estimatedTotal: number | null;
  displayedTotal: number | null;
  isOfficialReported: boolean;
  methodLabel: string;
  disclaimer: string;
  strongest: SectionKey;
  weakest: SectionKey;
  sectionSpread: number;
  sections: SectionAnalysis[];
  totalPercentile: number | null;
  percentileNote: string;
  sectionPercentileNote: string;
  targetTotal: number | null;
  scoreGap: number | null;
  simulatedTotal: number | null;
  simulatedDelta: number | null;
  combinations: ScoreCombination[];
  compare: AttemptCompare | null;
  study: StudyPlan | null;
}

export type GmatScoreFieldErrors = Partial<
  Record<keyof GmatScoreInput | 'form', string>
>;

export function createEmptyInput(now = new Date()): GmatScoreInput {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const exam = new Date(now);
  exam.setDate(exam.getDate() + 84);
  const ey = exam.getFullYear();
  const em = String(exam.getMonth() + 1).padStart(2, '0');
  const ed = String(exam.getDate()).padStart(2, '0');
  return {
    mode: 'estimate',
    quant: '82',
    verbal: '81',
    dataInsights: '80',
    officialTotal: '',
    showTarget: false,
    targetTotal: '685',
    showSimulator: false,
    simQuant: '85',
    simVerbal: '82',
    simDataInsights: '83',
    showCombinations: false,
    comboTarget: '685',
    comboMinQuant: '60',
    comboMinVerbal: '60',
    comboMinData: '60',
    showCompare: false,
    attemptAQuant: '80',
    attemptAVerbal: '80',
    attemptAData: '80',
    attemptBQuant: '82',
    attemptBVerbal: '81',
    attemptBData: '80',
    showStudy: false,
    examDate: `${ey}-${em}-${ed}`,
    studyHoursPerWeek: '10',
  };
}

export function createBlankInput(): GmatScoreInput {
  return {
    ...createEmptyInput(),
    quant: '',
    verbal: '',
    dataInsights: '',
    officialTotal: '',
    showTarget: false,
    showSimulator: false,
    showCombinations: false,
    showCompare: false,
    showStudy: false,
  };
}
