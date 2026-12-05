export type ReaderType = 'slow' | 'average' | 'quick' | 'custom';
export type SpeedUnit = 'pages-per-minute' | 'pages-per-hour';

export const READER_PPM: Record<Exclude<ReaderType, 'custom'>, number> = {
  slow: 0.25,
  average: 0.5,
  quick: 0.75,
};

export const MODEL_NOTE =
  'Total reading minutes = book pages ÷ pages per minute. Pages/hour convert as PPM = PPH ÷ 60. Estimated days = total minutes ÷ daily reading minutes; whole days plus leftover minutes on the final day (not a forced round-up). Presets are planning defaults, not universal reading-speed standards.';

export const DISCLAIMER =
  'Educational estimate only—actual pace varies with text difficulty, language, edition layout, and concentration. Page counts differ by edition.';

export interface ReadingTimeInput {
  readerType: ReaderType;
  readingSpeed: string;
  readingSpeedUnit: SpeedUnit;
  bookLength: string;
  dailyReadingHours: string;
  dailyReadingMinutes: string;
  /** When true, preset radios rewrite speed; custom/manual edits clear this. */
  syncSpeedFromPreset: boolean;
}

export interface ReadingTimeResult {
  normalizedPagesPerMinute: number;
  totalReadingMinutes: number;
  totalReadingHours: number;
  formattedReadingTime: string;
  dailyReadingMinutes: number;
  completeDays: number;
  finalDayRemainingMinutes: number;
  estimatedReadingDays: number;
  formattedReadingDuration: string;
  primaryLabel: string;
  secondaryLines: string[];
  modelNote: string;
  disclaimer: string;
}

export type ReadingTimeFieldErrors = {
  form?: string;
  readingSpeed?: string;
  bookLength?: string;
  dailyReadingHours?: string;
  dailyReadingMinutes?: string;
};

export function createEmptyInput(): ReadingTimeInput {
  return {
    readerType: 'average',
    readingSpeed: '0.5',
    readingSpeedUnit: 'pages-per-minute',
    bookLength: '',
    dailyReadingHours: '1',
    dailyReadingMinutes: '60',
    syncSpeedFromPreset: true,
  };
}

export function createBlankInput(): ReadingTimeInput {
  return {
    readerType: 'average',
    readingSpeed: '',
    readingSpeedUnit: 'pages-per-minute',
    bookLength: '',
    dailyReadingHours: '',
    dailyReadingMinutes: '',
    syncSpeedFromPreset: true,
  };
}
