import type {
  PageSpeedUnit,
  ReadingMethod,
  ReadingSpeedResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export function calculateDailyMinutes(
  hours: number,
  minutes: number
): number {
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) {
    throw new Error('Non-finite duration');
  }
  if (hours < 0 || minutes < 0) {
    throw new Error('Duration cannot be negative.');
  }
  const total = hours * 60 + minutes;
  if (!(total > 0)) {
    throw new Error('Reading time must be greater than zero.');
  }
  return total;
}

export function calculatePageReadingSpeed(
  pagesRead: number,
  readingMinutes: number
): number {
  if (!(pagesRead > 0) || !(readingMinutes > 0)) {
    throw new Error('Invalid page-reading sample.');
  }
  return pagesRead / readingMinutes;
}

export function calculateWordReadingSpeed(
  wordsRead: number,
  readingMinutes: number
): number {
  if (!(wordsRead > 0) || !(readingMinutes > 0)) {
    throw new Error('Invalid word-reading sample.');
  }
  return wordsRead / readingMinutes;
}

export function calculatePagesPerDay(
  pagesPerMinute: number,
  dailyMinutes: number
): number {
  return pagesPerMinute * dailyMinutes;
}

export function calculateWordsPerDay(
  wordsPerMinute: number,
  dailyMinutes: number
): number {
  return wordsPerMinute * dailyMinutes;
}

export function calculateBooksPerYear(
  dailyAmount: number,
  averageBookLength: number
): number {
  if (!(averageBookLength > 0)) {
    throw new Error('Average book length must be greater than zero.');
  }
  return (dailyAmount * 365) / averageBookLength;
}

export function toDisplayPageSpeed(
  pagesPerMinute: number,
  unit: PageSpeedUnit
): number {
  return unit === 'pages-per-hour'
    ? pagesPerMinute * 60
    : pagesPerMinute;
}

function formatNumber(n: number, maxFrac = 2): string {
  if (!Number.isFinite(n)) return '—';
  const rounded =
    Math.abs(n) >= 100
      ? Math.round(n * 100) / 100
      : Math.round(n * 10_000) / 10_000;
  return rounded.toLocaleString('en-US', {
    maximumFractionDigits: maxFrac,
    minimumFractionDigits: 0,
  });
}

export function calculateReadingSpeed(input: {
  dailyHours: number;
  dailyMinutes: number;
  sessionHours: number;
  sessionMinutes: number;
  method: ReadingMethod;
  averageBookLength: number;
  amountRead: number;
  pageSpeedUnit: PageSpeedUnit;
}): ReadingSpeedResult {
  const dailyReadingMinutes = calculateDailyMinutes(
    input.dailyHours,
    input.dailyMinutes
  );
  const sessionMinutes = calculateDailyMinutes(
    input.sessionHours,
    input.sessionMinutes
  );

  if (input.method === 'page') {
    if (!Number.isInteger(input.amountRead)) {
      throw new Error('Please enter the number of pages read.');
    }
    if (!Number.isInteger(input.averageBookLength)) {
      throw new Error('Please enter a valid average book length.');
    }
    const ppm = calculatePageReadingSpeed(
      input.amountRead,
      sessionMinutes
    );
    const amountReadPerDay = calculatePagesPerDay(ppm, dailyReadingMinutes);
    const booksPerYear = calculateBooksPerYear(
      amountReadPerDay,
      input.averageBookLength
    );
    const display = toDisplayPageSpeed(ppm, input.pageSpeedUnit);
    const unitLabel =
      input.pageSpeedUnit === 'pages-per-hour' ? 'pages/hr' : 'pages/min';

    return {
      method: 'page',
      dailyReadingMinutes,
      sessionMinutes,
      readingSpeedPerMinute: ppm,
      readingSpeedDisplay: display,
      readingSpeedUnit: unitLabel,
      formattedReadingSpeed: `${formatNumber(display, 4)} ${unitLabel}`,
      amountReadPerDay,
      amountReadUnit: 'pages/day',
      formattedAmountPerDay: `${formatNumber(amountReadPerDay)} pages/day`,
      booksPerYear,
      formattedBooksPerYear: `${formatNumber(booksPerYear)} /yr`,
      primaryLabel: `${formatNumber(display, 4)} ${unitLabel}`,
      secondaryLines: [
        `Method: page-reading time`,
        `Timed sample: ${input.amountRead} pages in ${formatNumber(sessionMinutes, 2)} min`,
        `Reading speed: ${formatNumber(display, 4)} ${unitLabel}`,
        `Pages read: ${formatNumber(amountReadPerDay)} /day`,
        `Books read: ${formatNumber(booksPerYear)} /yr`,
      ],
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  if (!Number.isInteger(input.amountRead)) {
    throw new Error('Please enter the number of words read.');
  }
  if (!Number.isInteger(input.averageBookLength)) {
    throw new Error('Please enter a valid average book length.');
  }
  const wpm = calculateWordReadingSpeed(input.amountRead, sessionMinutes);
  const amountReadPerDay = calculateWordsPerDay(wpm, dailyReadingMinutes);
  const booksPerYear = calculateBooksPerYear(
    amountReadPerDay,
    input.averageBookLength
  );

  return {
    method: 'word',
    dailyReadingMinutes,
    sessionMinutes,
    readingSpeedPerMinute: wpm,
    readingSpeedDisplay: wpm,
    readingSpeedUnit: 'words/min',
    formattedReadingSpeed: `${formatNumber(wpm, 4)} words/min`,
    amountReadPerDay,
    amountReadUnit: 'words/day',
    formattedAmountPerDay: `${formatNumber(amountReadPerDay)} words/day`,
    booksPerYear,
    formattedBooksPerYear: `${formatNumber(booksPerYear)} /yr`,
    primaryLabel: `${formatNumber(wpm, 4)} words/min`,
    secondaryLines: [
      `Method: word-reading time`,
      `Timed sample: ${input.amountRead.toLocaleString('en-US')} words in ${formatNumber(sessionMinutes, 2)} min`,
      `Reading speed: ${formatNumber(wpm, 4)} words/min`,
      `Words read: ${formatNumber(amountReadPerDay)} /day`,
      `Books read: ${formatNumber(booksPerYear)} /yr`,
    ],
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  input: {
    method: string;
    dailyHours: string;
    dailyMinutes: string;
    averageBookLength: string;
  },
  result: ReadingSpeedResult,
  pageUrl: string
): string {
  return [
    'Reading Speed Calculator — Omega Calculators',
    '',
    `Method: ${input.method}`,
    `Daily reading: ${input.dailyHours} h ${input.dailyMinutes} min`,
    `Average book length: ${input.averageBookLength}`,
    ...result.secondaryLines,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
