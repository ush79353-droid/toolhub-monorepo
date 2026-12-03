import type { ReadingTimeResult, SpeedUnit } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export function normalizeReadingSpeed(
  speed: number,
  unit: SpeedUnit
): number {
  if (!Number.isFinite(speed) || speed <= 0) {
    throw new Error('Reading speed must be greater than zero.');
  }
  return unit === 'pages-per-hour' ? speed / 60 : speed;
}

export function calculateReadingMinutes(
  pages: number,
  pagesPerMinute: number
): number {
  if (!Number.isFinite(pages) || !Number.isFinite(pagesPerMinute)) {
    throw new Error('Non-finite');
  }
  if (!(pages > 0) || !Number.isInteger(pages)) {
    throw new Error('Book length must be a positive whole number.');
  }
  if (!(pagesPerMinute > 0)) {
    throw new Error('Reading speed must be greater than zero.');
  }
  return pages / pagesPerMinute;
}

export function calculateReadingHours(minutes: number): number {
  return minutes / 60;
}

export function calculateDailyReadingMinutes(hours: number): number {
  if (!Number.isFinite(hours) || hours <= 0) {
    throw new Error('Daily reading time must be greater than zero.');
  }
  return hours * 60;
}

export function calculateReadingDays(
  totalMinutes: number,
  dailyMinutes: number
): {
  estimatedReadingDays: number;
  completeDays: number;
  finalDayRemainingMinutes: number;
} {
  if (!(dailyMinutes > 0)) {
    throw new Error('Daily reading time must be greater than zero.');
  }
  const estimatedReadingDays = totalMinutes / dailyMinutes;
  const completeDays = Math.floor(estimatedReadingDays + 1e-12);
  const used = completeDays * dailyMinutes;
  let finalDayRemainingMinutes = totalMinutes - used;
  // Float guard
  if (Math.abs(finalDayRemainingMinutes) < 1e-9) {
    finalDayRemainingMinutes = 0;
  }
  if (
    finalDayRemainingMinutes > dailyMinutes - 1e-9 &&
    finalDayRemainingMinutes < dailyMinutes + 1e-9
  ) {
    return {
      estimatedReadingDays: completeDays + 1,
      completeDays: completeDays + 1,
      finalDayRemainingMinutes: 0,
    };
  }
  return {
    estimatedReadingDays,
    completeDays,
    finalDayRemainingMinutes,
  };
}

/** Format absolute minutes as hours + minutes (nearest second for fractions). */
export function formatReadingDuration(minutes: number): string {
  if (!Number.isFinite(minutes) || minutes < 0) return '—';
  const totalSeconds = Math.round(minutes * 60);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;

  const parts: string[] = [];
  if (h > 0) parts.push(`${h} hour${h === 1 ? '' : 's'}`);
  if (m > 0) parts.push(`${m} minute${m === 1 ? '' : 's'}`);
  if (s > 0 && h === 0 && m === 0) {
    parts.push(`${s} second${s === 1 ? '' : 's'}`);
  } else if (s > 0 && h === 0) {
    parts.push(`${s} second${s === 1 ? '' : 's'}`);
  }
  if (parts.length === 0) return '0 minutes';
  return parts.join(' ');
}

export function formatPeriodSpentReading(
  completeDays: number,
  finalDayRemainingMinutes: number
): string {
  if (completeDays === 0 && finalDayRemainingMinutes <= 0) {
    return '0 days';
  }
  if (finalDayRemainingMinutes <= 1e-9) {
    return `${completeDays} day${completeDays === 1 ? '' : 's'}`;
  }
  const rem = formatReadingDuration(finalDayRemainingMinutes);
  if (completeDays === 0) {
    return rem;
  }
  return `${completeDays} day${completeDays === 1 ? '' : 's'} and ${rem} on the final day`;
}

export function convertSpeedValue(
  value: number,
  from: SpeedUnit,
  to: SpeedUnit
): number {
  if (from === to) return value;
  if (from === 'pages-per-minute' && to === 'pages-per-hour') {
    return value * 60;
  }
  return value / 60;
}

export function calculateReadingTime(input: {
  readingSpeed: number;
  readingSpeedUnit: SpeedUnit;
  bookLength: number;
  dailyReadingMinutes: number;
}): ReadingTimeResult {
  const ppm = normalizeReadingSpeed(
    input.readingSpeed,
    input.readingSpeedUnit
  );
  const totalReadingMinutes = calculateReadingMinutes(
    input.bookLength,
    ppm
  );
  const totalReadingHours = calculateReadingHours(totalReadingMinutes);
  const schedule = calculateReadingDays(
    totalReadingMinutes,
    input.dailyReadingMinutes
  );
  const formattedReadingTime = formatReadingDuration(totalReadingMinutes);
  const formattedReadingDuration = formatPeriodSpentReading(
    schedule.completeDays,
    schedule.finalDayRemainingMinutes
  );

  return {
    normalizedPagesPerMinute: ppm,
    totalReadingMinutes,
    totalReadingHours,
    formattedReadingTime,
    dailyReadingMinutes: input.dailyReadingMinutes,
    completeDays: schedule.completeDays,
    finalDayRemainingMinutes: schedule.finalDayRemainingMinutes,
    estimatedReadingDays: schedule.estimatedReadingDays,
    formattedReadingDuration,
    primaryLabel: formattedReadingTime,
    secondaryLines: [
      `Book length: ${input.bookLength} pages`,
      `Reading speed: ${ppm} pages/minute`,
      `Total reading time: ${formattedReadingTime} (${roundDisplay(totalReadingMinutes)} minutes)`,
      `Daily reading: ${roundDisplay(input.dailyReadingMinutes)} minutes`,
      `Period spent reading: ${formattedReadingDuration}`,
    ],
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

function roundDisplay(n: number): string {
  if (Number.isInteger(n)) return String(n);
  return String(Math.round(n * 1000) / 1000);
}

export function formatResultSummary(
  input: {
    readerType: string;
    readingSpeed: string;
    readingSpeedUnit: string;
    bookLength: string;
    dailyReadingMinutes: string;
  },
  result: ReadingTimeResult,
  pageUrl: string
): string {
  return [
    'Reading Time Calculator — Omega Calculators',
    '',
    `Reader type: ${input.readerType}`,
    `Reading speed: ${input.readingSpeed} (${input.readingSpeedUnit})`,
    `Book length: ${input.bookLength} pages`,
    ...result.secondaryLines,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
