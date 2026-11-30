/**
 * Keystrokes per Hour Calculator — bidirectional WPM ↔ KPM ↔ KPH.
 * Default: 5 keystrokes per standardized word.
 */

export type SourceUnit = 'wpm' | 'kpm' | 'kph';
export type DurationUnit = 'seconds' | 'minutes' | 'hours';
export type CompareUnit = SourceUnit;

export const SOURCE_LABELS: Record<SourceUnit, string> = {
  wpm: 'Words per minute',
  kpm: 'Keystrokes per minute',
  kph: 'Keystrokes per hour',
};

export const DURATION_LABELS: Record<DurationUnit, string> = {
  seconds: 'Seconds',
  minutes: 'Minutes',
  hours: 'Hours',
};

export interface KeystrokesPerHourInput {
  source: SourceUnit;
  wpm: string;
  kpm: string;
  kph: string;
  keystrokesPerWord: string;
  showEstimator: boolean;
  estimateSpeedKph: string;
  estimateDuration: string;
  estimateDurationUnit: DurationUnit;
  showTimeCalc: boolean;
  totalKeystrokes: string;
  timeCalcSpeedKph: string;
  showCompare: boolean;
  sessionAValue: string;
  sessionAUnit: CompareUnit;
  sessionBValue: string;
  sessionBUnit: CompareUnit;
  showTarget: boolean;
  targetKph: string;
}

export interface TypingSpeed {
  wpm: number;
  kpm: number;
  kph: number;
}

export interface KeystrokesPerHourResult {
  source: SourceUnit;
  speed: TypingSpeed;
  keystrokesPerWord: number;
  explanation: string;
  kps: number;
  wordsPerHour: number;
  estimateKeystrokes: number | null;
  estimateWords: number | null;
  timeHours: number | null;
  timeMinutes: number | null;
  timeSeconds: number | null;
  compare: {
    aKph: number;
    bKph: number;
    delta: number;
    improvementPercent: number | null;
    faster: 'A' | 'B' | 'tie';
  } | null;
  targetKph: number | null;
  targetGap: number | null;
  conversionTable: { wpm: number; kpm: number; kph: number }[];
}

export type KeystrokesPerHourFieldErrors = Partial<
  Record<keyof KeystrokesPerHourInput | 'form', string>
>;

export function createEmptyInput(): KeystrokesPerHourInput {
  return {
    source: 'wpm',
    wpm: '18',
    kpm: '90',
    kph: '5400',
    keystrokesPerWord: '5',
    showEstimator: false,
    estimateSpeedKph: '9000',
    estimateDuration: '2',
    estimateDurationUnit: 'hours',
    showTimeCalc: false,
    totalKeystrokes: '15000',
    timeCalcSpeedKph: '7500',
    showCompare: false,
    sessionAValue: '6000',
    sessionAUnit: 'kph',
    sessionBValue: '7500',
    sessionBUnit: 'kph',
    showTarget: false,
    targetKph: '10000',
  };
}

export function createBlankInput(): KeystrokesPerHourInput {
  return {
    ...createEmptyInput(),
    wpm: '',
    kpm: '',
    kph: '',
    showEstimator: false,
    showTimeCalc: false,
    showCompare: false,
    showTarget: false,
  };
}
