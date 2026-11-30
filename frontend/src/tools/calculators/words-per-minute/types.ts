/**
 * Words per Minute Calculator — speaking & reading duration / reverse WPM / words from time.
 * Preset speeds are Omega illustrative defaults, not universal human norms.
 */

export type SpeedPreset = 'slow' | 'average' | 'fast' | 'custom';
export type CalculationMode = 'duration' | 'speed' | 'wordCount';
export type TimeUnit = 'seconds' | 'minutes' | 'hours';
export type FocusChannel = 'speaking' | 'reading';

export const SPEAKING_PRESETS: Record<
  Exclude<SpeedPreset, 'custom'>,
  number
> = {
  slow: 100,
  average: 130,
  fast: 160,
};

export const READING_PRESETS: Record<
  Exclude<SpeedPreset, 'custom'>,
  number
> = {
  slow: 170,
  average: 200,
  fast: 230,
};

export const COMPARISON_WPMS = [100, 130, 160, 200, 230] as const;

export const MODEL_NOTE =
  'Speaking defaults: Slow 100 / Average 130 / Fast 160 WPM. Reading defaults: Slow 170 / Average 200 / Fast 230 WPM. These are Omega illustrative presets—not clinical or universal norms. Duration = words ÷ WPM; WPM = words ÷ minutes; words ≈ WPM × minutes.';

export interface WordsPerMinuteInput {
  mode: CalculationMode;
  wordCount: string;
  pasteText: string;
  usePasteCount: boolean;
  speakingOpen: boolean;
  readingOpen: boolean;
  speakingPreset: SpeedPreset;
  readingPreset: SpeedPreset;
  customSpeakingWpm: string;
  customReadingWpm: string;
  /** Used in reverse modes */
  focus: FocusChannel;
  durationValue: string;
  durationUnit: TimeUnit;
  showSpeechAdvanced: boolean;
  pauseSecondsPerMinute: string;
  fixedExtraSeconds: string;
}

export interface ComparisonRow {
  wpm: number;
  seconds: number;
  formatted: string;
}

export interface WordsPerMinuteResult {
  mode: CalculationMode;
  wordCount: number;
  speakingWpm: number;
  readingWpm: number;
  speakingSeconds: number | null;
  readingSeconds: number | null;
  speakingFormatted: string | null;
  readingFormatted: string | null;
  speakingMinutes: number | null;
  readingMinutes: number | null;
  /** Reverse: computed WPM for focus channel */
  computedWpm: number | null;
  /** Reverse: computed word count */
  computedWordCount: number | null;
  timeDifferenceSeconds: number | null;
  comparisonRows: ComparisonRow[];
  advancedSpeakingSeconds: number | null;
  advancedSpeakingFormatted: string | null;
  pasteWordCount: number | null;
  explanation: string;
  modelNote: string;
}

export type WordsPerMinuteFieldErrors = {
  form?: string;
  wordCount?: string;
  customSpeakingWpm?: string;
  customReadingWpm?: string;
  durationValue?: string;
  pauseSecondsPerMinute?: string;
  fixedExtraSeconds?: string;
};

export function resolvePresetWpm(
  preset: SpeedPreset,
  customRaw: string,
  table: Record<Exclude<SpeedPreset, 'custom'>, number>
): number | null {
  if (preset !== 'custom') return table[preset];
  const n = Number(customRaw.trim());
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

export function createEmptyInput(): WordsPerMinuteInput {
  return {
    mode: 'duration',
    wordCount: '1000',
    pasteText: '',
    usePasteCount: false,
    speakingOpen: true,
    readingOpen: true,
    speakingPreset: 'average',
    readingPreset: 'average',
    customSpeakingWpm: '145',
    customReadingWpm: '275',
    focus: 'speaking',
    durationValue: '5',
    durationUnit: 'minutes',
    showSpeechAdvanced: false,
    pauseSecondsPerMinute: '0',
    fixedExtraSeconds: '0',
  };
}

export function createBlankInput(): WordsPerMinuteInput {
  return {
    ...createEmptyInput(),
    wordCount: '',
    pasteText: '',
    usePasteCount: false,
    customSpeakingWpm: '',
    customReadingWpm: '',
    durationValue: '',
    pauseSecondsPerMinute: '',
    fixedExtraSeconds: '',
  };
}

export type ExamplePreset = {
  id: string;
  label: string;
  patch: Partial<WordsPerMinuteInput>;
};

export const EXAMPLE_PRESETS: readonly ExamplePreset[] = [
  {
    id: 'ex1',
    label: '1,000 words speak & read',
    patch: {
      mode: 'duration',
      wordCount: '1000',
      speakingPreset: 'average',
      readingPreset: 'average',
      usePasteCount: false,
    },
  },
  {
    id: 'ex2',
    label: '650 words @ 130 WPM',
    patch: {
      mode: 'duration',
      wordCount: '650',
      speakingPreset: 'average',
      readingPreset: 'average',
      usePasteCount: false,
    },
  },
  {
    id: 'ex3',
    label: '600 words / 4 min → WPM',
    patch: {
      mode: 'speed',
      wordCount: '600',
      durationValue: '4',
      durationUnit: 'minutes',
      focus: 'speaking',
      usePasteCount: false,
    },
  },
  {
    id: 'ex4',
    label: '140 WPM × 10 min → words',
    patch: {
      mode: 'wordCount',
      focus: 'speaking',
      speakingPreset: 'custom',
      customSpeakingWpm: '140',
      durationValue: '10',
      durationUnit: 'minutes',
      usePasteCount: false,
    },
  },
];
