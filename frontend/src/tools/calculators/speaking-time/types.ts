/**
 * Speaking Time Calculator — words ↔ duration at WPM, optional pauses, text analysis.
 * Presets are planning aids, not universal scientific standards.
 */

export type CalculatorMode = 'wordsToTime' | 'timeToWords' | 'text';

export type TimeUnit = 'seconds' | 'minutes' | 'hours';

export type SpeedPresetId =
  | 'verySlow'
  | 'slow'
  | 'clear'
  | 'standard'
  | 'conversation'
  | 'fastConversation'
  | 'fast'
  | 'veryFast'
  | 'custom';

export interface SpeedPreset {
  id: SpeedPresetId;
  label: string;
  wpm: number | null;
}

export const SPEED_PRESETS: readonly SpeedPreset[] = [
  { id: 'verySlow', label: 'Very Slow (90 WPM)', wpm: 90 },
  { id: 'slow', label: 'Slow (110 WPM)', wpm: 110 },
  { id: 'clear', label: 'Clear Presentation (130 WPM)', wpm: 130 },
  { id: 'standard', label: 'Standard Presentation (140 WPM)', wpm: 140 },
  { id: 'conversation', label: 'Normal Conversation (150 WPM)', wpm: 150 },
  {
    id: 'fastConversation',
    label: 'Fast Conversation (170 WPM)',
    wpm: 170,
  },
  { id: 'fast', label: 'Fast Speech (190 WPM)', wpm: 190 },
  { id: 'veryFast', label: 'Very Fast Speech (210 WPM)', wpm: 210 },
  { id: 'custom', label: 'Custom', wpm: null },
] as const;

export const DEFAULT_WPM = 140;
export const MAX_WPM = 600;
export const COMPARISON_WPMS = [100, 120, 140, 160, 180, 200] as const;
export const WORDS_TABLE = [
  100, 250, 500, 750, 1000, 1500, 2000, 3000, 5000,
] as const;
export const MINUTES_TABLE = [1, 2, 3, 5, 10, 15, 20, 30, 45, 60] as const;
export const TARGET_PRESETS = [1, 3, 5, 10, 15, 20, 30] as const;

export interface SpeakingTimeInput {
  mode: CalculatorMode;
  wordCount: string;
  speedPreset: SpeedPresetId;
  customWpm: string;
  durationValue: string;
  durationUnit: TimeUnit;
  speechText: string;
  showAdjustments: boolean;
  pauseSecondsPerMinute: string;
  fixedPauseSeconds: string;
  introClosingSeconds: string;
  showPlanner: boolean;
  targetMinutes: string;
  useCustomTarget: boolean;
  customTargetMinutes: string;
}

export interface TextStats {
  wordCount: number;
  characterCount: number;
  characterCountWithoutSpaces: number;
  paragraphCount: number;
  avgWordsPerParagraph: number;
}

export interface ComparisonRow {
  wpm: number;
  durationSeconds: number;
  formatted: string;
}

export interface TableRow {
  words: number;
  formatted: string;
  durationSeconds: number;
}

export interface MinutesTableRow {
  minutes: number;
  words: number;
}

export interface SpeakingTimeResult {
  mode: CalculatorMode;
  wpm: number;
  wordCount: number;
  baseDurationSeconds: number;
  adjustedDurationSeconds: number;
  durationMinutes: number;
  durationHours: number;
  formattedBase: string;
  formattedAdjusted: string;
  estimatedWords: number | null;
  estimatedWordsFloored: number | null;
  textStats: TextStats | null;
  interpretation: string;
  comparisons: ComparisonRow[];
  wordsToTimeTable: TableRow[];
  minutesToWordsTable: MinutesTableRow[];
  planner: {
    targetMinutes: number;
    recommendedWords: number;
    wordsDelta: number;
    remainingSeconds: number | null;
    requiredWpm: number | null;
    warning: string | null;
  } | null;
}

export type SpeakingTimeFieldErrors = Partial<
  Record<string, string> & { form?: string }
>;

export function createEmptyInput(): SpeakingTimeInput {
  return {
    mode: 'wordsToTime',
    wordCount: '1400',
    speedPreset: 'standard',
    customWpm: '140',
    durationValue: '10',
    durationUnit: 'minutes',
    speechText: '',
    showAdjustments: false,
    pauseSecondsPerMinute: '0',
    fixedPauseSeconds: '0',
    introClosingSeconds: '0',
    showPlanner: false,
    targetMinutes: '10',
    useCustomTarget: false,
    customTargetMinutes: '10',
  };
}

export function createBlankInput(): SpeakingTimeInput {
  return {
    ...createEmptyInput(),
    wordCount: '',
    durationValue: '',
    speechText: '',
    customWpm: '',
  };
}

export const EXAMPLE_PRESETS = [
  {
    id: 'ex1',
    label: '1,400 @ 140',
    mode: 'wordsToTime' as const,
    wordCount: '1400',
    durationValue: '',
    speechText: '',
  },
  {
    id: 'ex2',
    label: '350 words',
    mode: 'wordsToTime' as const,
    wordCount: '350',
    durationValue: '',
    speechText: '',
  },
  {
    id: 'ex3',
    label: '15 min → words',
    mode: 'timeToWords' as const,
    wordCount: '',
    durationValue: '15',
    speechText: '',
  },
  {
    id: 'ex4',
    label: 'Paste sample',
    mode: 'text' as const,
    wordCount: '',
    durationValue: '',
    speechText:
      'Welcome everyone. Today we will cover the essentials of clear public speaking, pacing, and timing your message so the audience can follow.',
  },
] as const;
