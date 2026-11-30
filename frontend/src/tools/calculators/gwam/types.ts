/**
 * GWAM Calculator — Gross Words Per Minute (typing speed).
 * Actual word count (default) or standardized five-character words.
 */

export type TimeUnit = 'seconds' | 'minutes' | 'hours';
export type WordMode = 'actual' | 'standard5';

export const TIME_UNIT_LABELS: Record<TimeUnit, string> = {
  seconds: 'Seconds (sec)',
  minutes: 'Minutes (min)',
  hours: 'Hours (hr)',
};

export const WORD_MODE_LABELS: Record<WordMode, string> = {
  actual: 'Actual word count',
  standard5: 'Standard five-character words',
};

export interface ProgressSession {
  id: string;
  label: string;
  words: string;
  timeValue: string;
  timeUnit: TimeUnit;
  errors: string;
}

export interface GwamInput {
  wordMode: WordMode;
  /** Actual words typed (actual mode). */
  totalWords: string;
  /** Characters typed (standard5 mode). */
  totalCharacters: string;
  timeValue: string;
  timeUnit: TimeUnit;
  showAccuracy: boolean;
  /** Uncorrected word errors (actual) or char errors / 5 → word errors (standard). */
  errors: string;
  showTarget: boolean;
  targetGwam: string;
  showEstimator: boolean;
  estimateWords: string;
  estimateGwam: string;
  showCompare: boolean;
  sessionAWords: string;
  sessionATime: string;
  sessionAUnit: TimeUnit;
  sessionAErrors: string;
  sessionBWords: string;
  sessionBTime: string;
  sessionBUnit: TimeUnit;
  sessionBErrors: string;
  showProgress: boolean;
  progressSessions: ProgressSession[];
}

export interface GwamResult {
  wordMode: WordMode;
  wordsForCalc: number;
  totalWordsEntered: number | null;
  totalCharactersEntered: number | null;
  timeValue: number;
  timeUnit: TimeUnit;
  minutes: number;
  seconds: number;
  gwam: number;
  wordsPerSecond: number;
  showAccuracy: boolean;
  errors: number;
  netWpm: number | null;
  accuracyPercent: number | null;
  gwamMinusNet: number | null;
  targetGwam: number | null;
  speedDifference: number | null;
  improvementPercent: number | null;
  estimateMinutes: number | null;
  estimateHours: number | null;
  estimateSeconds: number | null;
  compare: {
    aGwam: number;
    bGwam: number;
    delta: number;
    improvementPercent: number | null;
    faster: 'A' | 'B' | 'tie';
    aAccuracy: number | null;
    bAccuracy: number | null;
  } | null;
  progress: {
    label: string;
    gwam: number;
    accuracy: number | null;
  }[];
}

export type GwamFieldErrors = Partial<Record<keyof GwamInput | 'form', string>>;

export function createEmptyProgressSession(n: number): ProgressSession {
  return {
    id: `s${n}`,
    label: `Session ${n}`,
    words: '',
    timeValue: '',
    timeUnit: 'minutes',
    errors: '0',
  };
}

export function createEmptyInput(): GwamInput {
  return {
    wordMode: 'actual',
    totalWords: '200',
    totalCharacters: '1000',
    timeValue: '90',
    timeUnit: 'seconds',
    showAccuracy: false,
    errors: '0',
    showTarget: false,
    targetGwam: '60',
    showEstimator: false,
    estimateWords: '1200',
    estimateGwam: '60',
    showCompare: false,
    sessionAWords: '80',
    sessionATime: '2',
    sessionAUnit: 'minutes',
    sessionAErrors: '0',
    sessionBWords: '100',
    sessionBTime: '2',
    sessionBUnit: 'minutes',
    sessionBErrors: '0',
    showProgress: false,
    progressSessions: [
      createEmptyProgressSession(1),
      createEmptyProgressSession(2),
    ],
  };
}

export function createBlankInput(): GwamInput {
  return {
    ...createEmptyInput(),
    totalWords: '',
    totalCharacters: '',
    timeValue: '',
    showAccuracy: false,
    errors: '0',
    showTarget: false,
    showEstimator: false,
    showCompare: false,
    showProgress: false,
    progressSessions: [
      createEmptyProgressSession(1),
      createEmptyProgressSession(2),
    ],
  };
}
