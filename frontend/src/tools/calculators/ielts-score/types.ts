/**
 * IELTS Score Calculator — Academic / General Training overall band.
 */

export type IeltsTestType = 'academic' | 'general';

export type BandEntryMode = 'direct' | 'criteria';

export const TEST_TYPE_OPTIONS: readonly {
  id: IeltsTestType;
  label: string;
  description: string;
}[] = [
  {
    id: 'academic',
    label: 'IELTS Academic',
    description:
      'For university admission and professional registration. Uses Academic Reading conversion.',
  },
  {
    id: 'general',
    label: 'IELTS General Training',
    description:
      'For migration and work training pathways. Uses General Training Reading conversion.',
  },
] as const;

/** Half-band options 0–9. */
export const BAND_OPTIONS: readonly string[] = Array.from(
  { length: 19 },
  (_, i) => (i * 0.5).toFixed(1),
);

export const RAW_OPTIONS: readonly number[] = Array.from(
  { length: 41 },
  (_, i) => i,
);

export const MODEL_NOTE =
  'Overall band = average of Listening, Reading, Writing, and Speaking, then official .25/.75 rounding. Listening/Reading raw→band tables are illustrative approximates. Writing/Speaking estimates are not official examiner scores.';

export const DISCLAIMER =
  'Educational estimate only. Official IELTS scores are awarded by authorized test partners. Conversion thresholds can vary by test version.';

export const GUIDANCE_NOTE =
  'Select Academic or General Training, enter Listening and Reading correct answers (0–40), then estimated Writing and Speaking bands (or criteria). Overall band appears when all four modules are set.';

export const EMPTY_RESULT_MESSAGE =
  'Enter Listening, Reading, Writing, and Speaking scores to calculate your overall IELTS band.';

export interface IeltsScoreInput {
  testType: IeltsTestType;
  listeningCorrect: string;
  readingCorrect: string;
  writingMode: BandEntryMode;
  writingDirect: string;
  writingTa: string;
  writingCc: string;
  writingLr: string;
  writingGra: string;
  /** Optional Task 1 / Task 2 bands when using task weighting (criteria mode). */
  writingTask1: string;
  writingTask2: string;
  speakingMode: BandEntryMode;
  speakingDirect: string;
  speakingFc: string;
  speakingLr: string;
  speakingGra: string;
  speakingPron: string;
}

export interface IeltsScoreResult {
  testType: IeltsTestType;
  listeningCorrect: number;
  listeningBand: number;
  readingCorrect: number;
  readingBand: number;
  writingBand: number;
  speakingBand: number;
  averageExact: number;
  overallBand: number;
  descriptorLabel: string;
  descriptorText: string;
  summaryText: string;
  explanation: string;
  breakdownText: string;
}

export interface IeltsScoreFieldErrors {
  form?: string;
  listeningCorrect?: string;
  readingCorrect?: string;
  writingDirect?: string;
  writingTa?: string;
  writingCc?: string;
  writingLr?: string;
  writingGra?: string;
  writingTask1?: string;
  writingTask2?: string;
  speakingDirect?: string;
  speakingFc?: string;
  speakingLr?: string;
  speakingGra?: string;
  speakingPron?: string;
}

export function createDefaultInput(): IeltsScoreInput {
  return {
    testType: 'academic',
    listeningCorrect: '32',
    readingCorrect: '30',
    writingMode: 'direct',
    writingDirect: '6.5',
    writingTa: '',
    writingCc: '',
    writingLr: '',
    writingGra: '',
    writingTask1: '',
    writingTask2: '',
    speakingMode: 'direct',
    speakingDirect: '7.0',
    speakingFc: '',
    speakingLr: '',
    speakingGra: '',
    speakingPron: '',
  };
}

export function createEmptyInput(): IeltsScoreInput {
  return createDefaultInput();
}

export function createBlankInput(
  testType: IeltsTestType = 'academic',
): IeltsScoreInput {
  return {
    testType,
    listeningCorrect: '',
    readingCorrect: '',
    writingMode: 'direct',
    writingDirect: '',
    writingTa: '',
    writingCc: '',
    writingLr: '',
    writingGra: '',
    writingTask1: '',
    writingTask2: '',
    speakingMode: 'direct',
    speakingDirect: '',
    speakingFc: '',
    speakingLr: '',
    speakingGra: '',
    speakingPron: '',
  };
}
